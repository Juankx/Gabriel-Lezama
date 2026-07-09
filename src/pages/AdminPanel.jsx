import React, { useState } from 'react';
import { useContent } from '../context/ContentContext';
import { login, logout, isAuthenticated } from '../lib/auth';
import { exportContent, importContent, compressImage } from '../lib/contentStorage';
import { serviceIconOptions } from '../lib/iconMap';
import { Button } from '../components/ui/button';
import {
  LogOut,
  Save,
  Home,
  Download,
  Upload,
  RotateCcw,
  Plus,
  Trash2,
} from 'lucide-react';

const TABS = [
  { id: 'general', label: 'General' },
  { id: 'hero', label: 'Hero' },
  { id: 'sobreMi', label: 'Sobre Mí' },
  { id: 'portafolio', label: 'Portafolio' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'testimonios', label: 'Testimonios' },
  { id: 'contacto', label: 'Contacto' },
  { id: 'footer', label: 'Footer' },
  { id: 'respaldo', label: 'Respaldo' },
];

function Field({ label, children, hint }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>
      {children}
      {hint && <p className="text-xs text-gray-500">{hint}</p>}
    </div>
  );
}

const inputClass =
  'w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-azul focus:border-transparent';

function AdminLogin({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const ok = await login(username, password);
    setLoading(false);
    if (ok) onLogin();
    else setError('Usuario o contraseña incorrectos');
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 space-y-5">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Panel de Administración</h1>
          <p className="text-gray-500 text-sm mt-1">Gabriel Lezama — Portafolio</p>
        </div>
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        <Field label="Usuario">
          <input className={inputClass} value={username} onChange={(e) => setUsername(e.target.value)} required />
        </Field>
        <Field label="Contraseña">
          <input type="password" className={inputClass} value={password} onChange={(e) => setPassword(e.target.value)} required />
        </Field>
        <Button type="submit" disabled={loading} className="w-full bg-azul hover:bg-azul/90">
          {loading ? 'Entrando...' : 'Iniciar sesión'}
        </Button>
        <a href="#/" className="block text-center text-sm text-gray-500 hover:text-azul">
          ← Volver al sitio
        </a>
      </form>
    </div>
  );
}

function AdminPanel() {
  const {
    content,
    updateContent,
    updateSection,
    resetToDefault,
    publishContent,
    isPublishing,
    publishError,
    hasUnpublishedChanges,
    lastPublishedAt,
  } = useContent();
  const [authed, setAuthed] = useState(isAuthenticated());
  const [tab, setTab] = useState('general');
  const [draftSaved, setDraftSaved] = useState(false);
  const [publishedOk, setPublishedOk] = useState(false);
  const [importError, setImportError] = useState('');

  const flashDraft = () => {
    setDraftSaved(true);
    setPublishedOk(false);
    setTimeout(() => setDraftSaved(false), 2000);
  };

  const handlePublish = async () => {
    try {
      await publishContent();
      setPublishedOk(true);
      setTimeout(() => setPublishedOk(false), 4000);
    } catch {
      // publishError ya viene del contexto
    }
  };

  const handleLogout = () => {
    logout();
    setAuthed(false);
  };

  const handleImageUpload = async (file, onDone) => {
    try {
      const dataUrl = await compressImage(file);
      onDone(dataUrl);
      flashDraft();
    } catch {
      alert('Error al procesar la imagen. Intenta con un archivo más pequeño.');
    }
  };

  if (!authed) return <AdminLogin onLogin={() => setAuthed(true)} />;

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div>
            <h1 className="font-bold text-gray-900 dark:text-white">Panel de Administración</h1>
            {publishedOk && <span className="text-xs text-green-600">✓ Publicado en el sitio en vivo</span>}
            {!publishedOk && draftSaved && <span className="text-xs text-amber-600">Borrador local listo — pulsa Publicar</span>}
            {!publishedOk && !draftSaved && hasUnpublishedChanges && (
              <span className="text-xs text-amber-600">Hay cambios sin publicar</span>
            )}
            {!hasUnpublishedChanges && lastPublishedAt && !publishedOk && (
              <span className="text-xs text-gray-500">Sitio actualizado</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePublish}
              disabled={isPublishing || !hasUnpublishedChanges}
              className="flex items-center gap-1 text-sm bg-azul text-white px-3 py-2 rounded-lg hover:bg-azul/90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save className="h-4 w-4" />
              {isPublishing ? 'Publicando...' : 'Publicar en el sitio'}
            </button>
            <a href="#/" className="flex items-center gap-1 text-sm text-gray-600 hover:text-azul px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
              <Home className="h-4 w-4" /> Ver sitio
            </a>
            <button onClick={handleLogout} className="flex items-center gap-1 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 px-3 py-2 rounded-lg">
              <LogOut className="h-4 w-4" /> Salir
            </button>
          </div>
        </div>
        {publishError && (
          <div className="max-w-6xl mx-auto px-4 pb-2">
            <p className="text-sm text-red-600">{publishError}</p>
          </div>
        )}
        <div className="max-w-6xl mx-auto px-4 pb-2 flex gap-1 overflow-x-auto">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-3 py-1.5 rounded-lg text-sm whitespace-nowrap transition-colors ${
                tab === t.id ? 'bg-azul text-white' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 space-y-4">
        {tab === 'general' && (
          <Section title="Información general">
            <Field label="Nombre de marca">
              <input className={inputClass} value={content.site.brandName} onChange={(e) => { updateSection('site', { brandName: e.target.value }); flashDraft(); }} />
            </Field>
            <Field label="Subtítulo de marca">
              <input className={inputClass} value={content.site.brandSubtitle} onChange={(e) => { updateSection('site', { brandSubtitle: e.target.value }); flashDraft(); }} />
            </Field>
            <Field label="Título de la página">
              <input className={inputClass} value={content.site.pageTitle} onChange={(e) => { updateSection('site', { pageTitle: e.target.value }); flashDraft(); }} />
            </Field>
            <Field label="Descripción SEO">
              <textarea className={inputClass} rows={3} value={content.site.metaDescription} onChange={(e) => { updateSection('site', { metaDescription: e.target.value }); flashDraft(); }} />
            </Field>
          </Section>
        )}

        {tab === 'hero' && (
          <Section title="Sección Hero">
            <Field label="Destacado 1 (azul)">
              <input className={inputClass} value={content.hero.highlight1} onChange={(e) => { updateSection('hero', { highlight1: e.target.value }); flashDraft(); }} />
            </Field>
            <Field label="Destacado 2 (verde)">
              <input className={inputClass} value={content.hero.highlight2} onChange={(e) => { updateSection('hero', { highlight2: e.target.value }); flashDraft(); }} />
            </Field>
            <Field label="Destacado 3 (naranja)">
              <input className={inputClass} value={content.hero.highlight3} onChange={(e) => { updateSection('hero', { highlight3: e.target.value }); flashDraft(); }} />
            </Field>
            <Field label="Texto del botón">
              <input className={inputClass} value={content.hero.ctaText} onChange={(e) => { updateSection('hero', { ctaText: e.target.value }); flashDraft(); }} />
            </Field>
            <Field label="Video de fondo (ruta)" hint="Ej: /videos/FondoPalmerasVideo.mp4">
              <input className={inputClass} value={content.hero.videoSrc} onChange={(e) => { updateSection('hero', { videoSrc: e.target.value }); flashDraft(); }} />
            </Field>
          </Section>
        )}

        {tab === 'sobreMi' && (
          <Section title="Sobre Mí">
            <Field label="Inicial del perfil (si no hay foto)">
              <input className={inputClass} maxLength={2} value={content.sobreMi.profileInitial} onChange={(e) => { updateSection('sobreMi', { profileInitial: e.target.value }); flashDraft(); }} />
            </Field>
            <Field label="Foto de perfil">
              {content.sobreMi.profileImage && (
                <img src={content.sobreMi.profileImage} alt="Perfil" className="w-24 h-24 rounded-full object-cover mb-2" />
              )}
              <input type="file" accept="image/*" className="text-sm" onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleImageUpload(file, (img) => { updateSection('sobreMi', { profileImage: img }); });
              }} />
              {content.sobreMi.profileImage && (
                <button className="text-xs text-red-500 mt-1" onClick={() => { updateSection('sobreMi', { profileImage: '' }); flashDraft(); }}>Quitar foto</button>
              )}
            </Field>
            <Field label="Párrafo 1">
              <textarea className={inputClass} rows={4} value={content.sobreMi.paragraph1} onChange={(e) => { updateSection('sobreMi', { paragraph1: e.target.value }); flashDraft(); }} />
            </Field>
            <Field label="Párrafo 2">
              <textarea className={inputClass} rows={4} value={content.sobreMi.paragraph2} onChange={(e) => { updateSection('sobreMi', { paragraph2: e.target.value }); flashDraft(); }} />
            </Field>
            <Field label="Herramientas (una por línea)">
              <textarea className={inputClass} rows={5} value={content.sobreMi.tools.join('\n')} onChange={(e) => { updateSection('sobreMi', { tools: e.target.value.split('\n').filter(Boolean) }); flashDraft(); }} />
            </Field>
            <Field label="Habilidades (una por línea)">
              <textarea className={inputClass} rows={5} value={content.sobreMi.skills.join('\n')} onChange={(e) => { updateSection('sobreMi', { skills: e.target.value.split('\n').filter(Boolean) }); flashDraft(); }} />
            </Field>
          </Section>
        )}

        {tab === 'portafolio' && (
          <Section title="Portafolio">
            <Field label="Subtítulo de la sección">
              <textarea className={inputClass} rows={2} value={content.portafolio.subtitle} onChange={(e) => { updateSection('portafolio', { subtitle: e.target.value }); flashDraft(); }} />
            </Field>
            <Field label="Categorías (una por línea, la primera debe ser 'Todos')">
              <textarea className={inputClass} rows={4} value={content.portafolio.categories.join('\n')} onChange={(e) => { updateSection('portafolio', { categories: e.target.value.split('\n').filter(Boolean) }); flashDraft(); }} />
            </Field>
            <div className="flex justify-between items-center pt-4">
              <h3 className="font-semibold text-gray-900 dark:text-white">Proyectos ({content.portafolio.projects.length})</h3>
              <button
                className="flex items-center gap-1 text-sm bg-azul text-white px-3 py-1.5 rounded-lg"
                onClick={() => {
                  const newId = Math.max(0, ...content.portafolio.projects.map((p) => p.id)) + 1;
                  updateSection('portafolio', {
                    projects: [...content.portafolio.projects, { id: newId, title: 'Nuevo proyecto', category: 'Folletos', description: '', image: '', tags: [] }],
                  });
                  flashDraft();
                }}
              >
                <Plus className="h-4 w-4" /> Agregar
              </button>
            </div>
            {content.portafolio.projects.map((project, idx) => (
              <div key={project.id} className="border border-gray-200 dark:border-gray-700 rounded-xl p-4 space-y-3 bg-gray-50 dark:bg-gray-800/50">
                <div className="flex justify-between items-start">
                  <span className="text-sm font-medium text-gray-500">Proyecto #{project.id}</span>
                  <button
                    className="text-red-500 hover:bg-red-50 p-1 rounded"
                    onClick={() => {
                      if (confirm('¿Eliminar este proyecto?')) {
                        updateSection('portafolio', { projects: content.portafolio.projects.filter((_, i) => i !== idx) });
                        flashDraft();
                      }
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                {project.image && <img src={project.image} alt={project.title} className="h-32 object-cover rounded-lg" />}
                <Field label="Título">
                  <input className={inputClass} value={project.title} onChange={(e) => {
                    const projects = [...content.portafolio.projects];
                    projects[idx] = { ...project, title: e.target.value };
                    updateSection('portafolio', { projects });
                    flashDraft();
                  }} />
                </Field>
                <Field label="Categoría">
                  <input className={inputClass} value={project.category} onChange={(e) => {
                    const projects = [...content.portafolio.projects];
                    projects[idx] = { ...project, category: e.target.value };
                    updateSection('portafolio', { projects });
                    flashDraft();
                  }} />
                </Field>
                <Field label="Descripción">
                  <textarea className={inputClass} rows={2} value={project.description} onChange={(e) => {
                    const projects = [...content.portafolio.projects];
                    projects[idx] = { ...project, description: e.target.value };
                    updateSection('portafolio', { projects });
                    flashDraft();
                  }} />
                </Field>
                <Field label="Etiquetas (separadas por coma)">
                  <input className={inputClass} value={project.tags.join(', ')} onChange={(e) => {
                    const projects = [...content.portafolio.projects];
                    projects[idx] = { ...project, tags: e.target.value.split(',').map((t) => t.trim()).filter(Boolean) };
                    updateSection('portafolio', { projects });
                    flashDraft();
                  }} />
                </Field>
                <Field label="Imagen">
                  <input type="file" accept="image/*" className="text-sm" onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleImageUpload(file, (img) => {
                      const projects = [...content.portafolio.projects];
                      projects[idx] = { ...project, image: img };
                      updateSection('portafolio', { projects });
                    });
                  }} />
                  <input className={`${inputClass} mt-1`} placeholder="O ruta: /projects/mi-imagen.png" value={project.image?.startsWith('data:') ? '' : (project.image || '')} onChange={(e) => {
                    const projects = [...content.portafolio.projects];
                    projects[idx] = { ...project, image: e.target.value };
                    updateSection('portafolio', { projects });
                    flashDraft();
                  }} />
                </Field>
              </div>
            ))}
          </Section>
        )}

        {tab === 'servicios' && (
          <Section title="Servicios">
            <Field label="Subtítulo">
              <textarea className={inputClass} rows={2} value={content.servicios.subtitle} onChange={(e) => { updateSection('servicios', { subtitle: e.target.value }); flashDraft(); }} />
            </Field>
            <Field label="Título CTA">
              <input className={inputClass} value={content.servicios.ctaTitle} onChange={(e) => { updateSection('servicios', { ctaTitle: e.target.value }); flashDraft(); }} />
            </Field>
            <Field label="Texto CTA">
              <textarea className={inputClass} rows={2} value={content.servicios.ctaText} onChange={(e) => { updateSection('servicios', { ctaText: e.target.value }); flashDraft(); }} />
            </Field>
            <Field label="Botón CTA">
              <input className={inputClass} value={content.servicios.ctaButton} onChange={(e) => { updateSection('servicios', { ctaButton: e.target.value }); flashDraft(); }} />
            </Field>
            {content.servicios.services.map((service, idx) => (
              <div key={service.id} className="border border-gray-200 dark:border-gray-700 rounded-xl p-4 space-y-3 bg-gray-50 dark:bg-gray-800/50">
                <Field label={`Servicio ${idx + 1} — Título`}>
                  <input className={inputClass} value={service.title} onChange={(e) => {
                    const services = [...content.servicios.services];
                    services[idx] = { ...service, title: e.target.value };
                    updateSection('servicios', { services });
                    flashDraft();
                  }} />
                </Field>
                <Field label="Descripción">
                  <textarea className={inputClass} rows={2} value={service.description} onChange={(e) => {
                    const services = [...content.servicios.services];
                    services[idx] = { ...service, description: e.target.value };
                    updateSection('servicios', { services });
                    flashDraft();
                  }} />
                </Field>
                <Field label="Ícono">
                  <select className={inputClass} value={service.icon} onChange={(e) => {
                    const services = [...content.servicios.services];
                    services[idx] = { ...service, icon: e.target.value };
                    updateSection('servicios', { services });
                    flashDraft();
                  }}>
                    {serviceIconOptions.map((icon) => <option key={icon} value={icon}>{icon}</option>)}
                  </select>
                </Field>
                <Field label="Características (separadas por coma)">
                  <input className={inputClass} value={service.features.join(', ')} onChange={(e) => {
                    const services = [...content.servicios.services];
                    services[idx] = { ...service, features: e.target.value.split(',').map((f) => f.trim()).filter(Boolean) };
                    updateSection('servicios', { services });
                    flashDraft();
                  }} />
                </Field>
              </div>
            ))}
          </Section>
        )}

        {tab === 'testimonios' && (
          <Section title="Testimonios">
            <Field label="Subtítulo">
              <textarea className={inputClass} rows={2} value={content.testimonios.subtitle} onChange={(e) => { updateSection('testimonios', { subtitle: e.target.value }); flashDraft(); }} />
            </Field>
            {content.testimonios.items.map((item, idx) => (
              <div key={item.id} className="border border-gray-200 dark:border-gray-700 rounded-xl p-4 space-y-3 bg-gray-50 dark:bg-gray-800/50">
                <div className="flex justify-between">
                  <span className="text-sm font-medium">Testimonio {idx + 1}</span>
                  <button className="text-red-500" onClick={() => {
                    if (confirm('¿Eliminar testimonio?')) {
                      updateSection('testimonios', { items: content.testimonios.items.filter((_, i) => i !== idx) });
                      flashDraft();
                    }
                  }}><Trash2 className="h-4 w-4" /></button>
                </div>
                <Field label="Nombre"><input className={inputClass} value={item.name} onChange={(e) => {
                  const items = [...content.testimonios.items]; items[idx] = { ...item, name: e.target.value };
                  updateSection('testimonios', { items }); flashDraft();
                }} /></Field>
                <Field label="Empresa / Cargo"><input className={inputClass} value={item.company} onChange={(e) => {
                  const items = [...content.testimonios.items]; items[idx] = { ...item, company: e.target.value };
                  updateSection('testimonios', { items }); flashDraft();
                }} /></Field>
                <Field label="Iniciales avatar"><input className={inputClass} maxLength={3} value={item.avatar} onChange={(e) => {
                  const items = [...content.testimonios.items]; items[idx] = { ...item, avatar: e.target.value };
                  updateSection('testimonios', { items }); flashDraft();
                }} /></Field>
                <Field label="Texto"><textarea className={inputClass} rows={3} value={item.text} onChange={(e) => {
                  const items = [...content.testimonios.items]; items[idx] = { ...item, text: e.target.value };
                  updateSection('testimonios', { items }); flashDraft();
                }} /></Field>
              </div>
            ))}
            <button className="flex items-center gap-1 text-sm bg-azul text-white px-3 py-1.5 rounded-lg" onClick={() => {
              const newId = Math.max(0, ...content.testimonios.items.map((t) => t.id)) + 1;
              updateSection('testimonios', {
                items: [...content.testimonios.items, { id: newId, name: '', company: '', avatar: 'XX', rating: 5, text: '', color: 'from-blue-500 to-blue-600' }],
              });
              flashDraft();
            }}><Plus className="h-4 w-4" /> Agregar testimonio</button>
            <h3 className="font-semibold pt-4">Estadísticas</h3>
            {content.testimonios.stats.map((stat, idx) => (
              <div key={idx} className="grid grid-cols-2 gap-3">
                <Field label="Número"><input className={inputClass} value={stat.number} onChange={(e) => {
                  const stats = [...content.testimonios.stats]; stats[idx] = { ...stat, number: e.target.value };
                  updateSection('testimonios', { stats }); flashDraft();
                }} /></Field>
                <Field label="Etiqueta"><input className={inputClass} value={stat.label} onChange={(e) => {
                  const stats = [...content.testimonios.stats]; stats[idx] = { ...stat, label: e.target.value };
                  updateSection('testimonios', { stats }); flashDraft();
                }} /></Field>
              </div>
            ))}
          </Section>
        )}

        {tab === 'contacto' && (
          <Section title="Contacto">
            <Field label="Subtítulo"><textarea className={inputClass} rows={2} value={content.contacto.subtitle} onChange={(e) => { updateSection('contacto', { subtitle: e.target.value }); flashDraft(); }} /></Field>
            <Field label="Texto informativo"><textarea className={inputClass} rows={3} value={content.contacto.infoText} onChange={(e) => { updateSection('contacto', { infoText: e.target.value }); flashDraft(); }} /></Field>
            <Field label="Email"><input className={inputClass} value={content.contacto.email} onChange={(e) => { updateSection('contacto', { email: e.target.value }); flashDraft(); }} /></Field>
            <Field label="Teléfono"><input className={inputClass} value={content.contacto.phone} onChange={(e) => { updateSection('contacto', { phone: e.target.value }); flashDraft(); }} /></Field>
            <Field label="Ubicación"><input className={inputClass} value={content.contacto.location} onChange={(e) => { updateSection('contacto', { location: e.target.value }); flashDraft(); }} /></Field>
            <Field label="Placeholder del formulario"><input className={inputClass} value={content.contacto.formPlaceholder} onChange={(e) => { updateSection('contacto', { formPlaceholder: e.target.value }); flashDraft(); }} /></Field>
            <h3 className="font-semibold pt-2">Redes sociales</h3>
            {content.contacto.socialLinks.map((social, idx) => (
              <div key={idx} className="grid grid-cols-2 gap-3">
                <Field label="Nombre"><input className={inputClass} value={social.name} onChange={(e) => {
                  const socialLinks = [...content.contacto.socialLinks]; socialLinks[idx] = { ...social, name: e.target.value };
                  updateSection('contacto', { socialLinks }); flashDraft();
                }} /></Field>
                <Field label="URL"><input className={inputClass} value={social.url} onChange={(e) => {
                  const socialLinks = [...content.contacto.socialLinks]; socialLinks[idx] = { ...social, url: e.target.value };
                  updateSection('contacto', { socialLinks }); flashDraft();
                }} /></Field>
              </div>
            ))}
          </Section>
        )}

        {tab === 'footer' && (
          <Section title="Footer">
            <Field label="Descripción"><textarea className={inputClass} rows={3} value={content.footer.description} onChange={(e) => { updateSection('footer', { description: e.target.value }); flashDraft(); }} /></Field>
            <Field label="Título newsletter"><input className={inputClass} value={content.footer.newsletterTitle} onChange={(e) => { updateSection('footer', { newsletterTitle: e.target.value }); flashDraft(); }} /></Field>
            <Field label="Texto newsletter"><textarea className={inputClass} rows={2} value={content.footer.newsletterText} onChange={(e) => { updateSection('footer', { newsletterText: e.target.value }); flashDraft(); }} /></Field>
            <Field label="Email"><input className={inputClass} value={content.footer.email} onChange={(e) => { updateSection('footer', { email: e.target.value }); flashDraft(); }} /></Field>
            <Field label="Teléfono"><input className={inputClass} value={content.footer.phone} onChange={(e) => { updateSection('footer', { phone: e.target.value }); flashDraft(); }} /></Field>
            <Field label="Ubicación"><input className={inputClass} value={content.footer.location} onChange={(e) => { updateSection('footer', { location: e.target.value }); flashDraft(); }} /></Field>
          </Section>
        )}

        {tab === 'respaldo' && (
          <Section title="Respaldo y restauración">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Editar crea un borrador. Para que todos los visitantes lo vean, pulsa <strong>Publicar en el sitio</strong>. También puedes exportar/importar un JSON de respaldo.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button onClick={() => { exportContent(content); }} className="flex items-center gap-2 bg-azul text-white px-4 py-2 rounded-xl text-sm">
                <Download className="h-4 w-4" /> Exportar JSON
              </button>
              <label className="flex items-center gap-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white px-4 py-2 rounded-xl text-sm cursor-pointer">
                <Upload className="h-4 w-4" /> Importar JSON
                <input type="file" accept=".json" className="hidden" onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  try {
                    const imported = await importContent(file);
                    updateContent(imported);
                    setImportError('');
                    flashDraft();
                  } catch (err) {
                    setImportError(err.message);
                  }
                }} />
              </label>
              <button onClick={async () => {
                if (confirm('¿Restaurar todo al contenido original en el sitio en vivo?')) {
                  await resetToDefault();
                  setPublishedOk(true);
                }
              }} className="flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-xl text-sm">
                <RotateCcw className="h-4 w-4" /> Restaurar original
              </button>
            </div>
            {importError && <p className="text-red-500 text-sm">{importError}</p>}
            <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-sm text-blue-800 dark:text-blue-200">
              <strong>Cómo funciona:</strong> al editar se guarda un borrador. Al pulsar <strong>Publicar en el sitio</strong>, el contenido se guarda en Netlify y todos los visitantes lo verán al recargar.
            </div>
          </Section>
        )}
      </main>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-6 space-y-4">
      <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
        <Save className="h-5 w-5 text-azul" /> {title}
      </h2>
      {children}
    </div>
  );
}

export default AdminPanel;
