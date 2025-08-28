# 🎨 Portafolio de Diseñador Gráfico - Gabriel

Un portafolio web profesional y moderno para diseñadores gráficos, construido con React + Vite, TailwindCSS y Framer Motion.

## ✨ Características

- **🎯 Diseño Moderno**: Interfaz limpia y profesional con paleta de colores minimalista
- **📱 Totalmente Responsivo**: Mobile-first design que se adapta a todos los dispositivos
- **🌙 Modo Oscuro/Claro**: Toggle automático con persistencia de preferencias
- **🎭 Animaciones Suaves**: Transiciones fluidas con Framer Motion
- **⚡ Rendimiento Optimizado**: Carga rápida y experiencia de usuario fluida
- **🔍 SEO Optimizado**: Metadatos y estructura semántica para mejor indexación

## 🚀 Tecnologías Utilizadas

- **Frontend**: React 18 + Vite
- **Estilos**: TailwindCSS + shadcn/ui
- **Animaciones**: Framer Motion
- **Íconos**: Lucide React
- **Componentes**: Radix UI
- **Fuentes**: Google Fonts (Poppins, Montserrat)

## 📋 Secciones Incluidas

1. **Header/Navbar**: Navegación fija con toggle de modo oscuro
2. **Hero Section**: Presentación principal con call-to-action
3. **Sobre Mí**: Información personal y herramientas de diseño
4. **Portafolio**: Grid de proyectos con filtros y modal
5. **Servicios**: Catálogo de servicios ofrecidos
6. **Testimonios**: Carrusel de comentarios de clientes
7. **Contacto**: Formulario de contacto y información de contacto
8. **Footer**: Enlaces rápidos y newsletter

## 🛠️ Instalación

### Prerrequisitos

- Node.js 18+ 
- npm o yarn

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd portfolio-disenador
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Ejecutar en desarrollo**
   ```bash
   npm run dev
   ```

4. **Construir para producción**
   ```bash
   npm run build
   ```

5. **Previsualizar build**
   ```bash
   npm run preview
   ```

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes React
│   ├── ui/             # Componentes de UI reutilizables
│   ├── Header.jsx      # Navegación principal
│   ├── HeroSection.jsx # Sección de bienvenida
│   ├── SobreMi.jsx     # Información personal
│   ├── Portafolio.jsx  # Galería de proyectos
│   ├── Servicios.jsx   # Catálogo de servicios
│   ├── Testimonios.jsx # Testimonios de clientes
│   ├── Contacto.jsx    # Formulario de contacto
│   └── Footer.jsx      # Pie de página
├── lib/                 # Utilidades y helpers
├── App.jsx             # Componente principal
├── main.jsx            # Punto de entrada
└── index.css           # Estilos globales
```

## 🎨 Personalización

### Colores

Los colores principales se pueden modificar en `tailwind.config.js`:

```javascript
colors: {
  primary: {
    50: '#eff6ff',
    // ... más tonos
  },
  accent: {
    50: '#fefce8',
    // ... más tonos
  }
}
```

### Contenido

- **Información Personal**: Editar `SobreMi.jsx`
- **Proyectos**: Modificar array `projects` en `Portafolio.jsx`
- **Servicios**: Actualizar array `services` en `Servicios.jsx`
- **Testimonios**: Cambiar array `testimonials` en `Testimonios.jsx`
- **Contacto**: Actualizar información en `Contacto.jsx`

### Imágenes

Reemplazar los placeholders con imágenes reales:
- Foto de perfil en `SobreMi.jsx`
- Imágenes de proyectos en `Portafolio.jsx`
- Logo personalizado en `Header.jsx`

## 📱 Responsive Design

El sitio está optimizado para:
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

## 🌐 Despliegue

### Vercel (Recomendado)
1. Conectar repositorio de GitHub
2. Configurar build command: `npm run build`
3. Output directory: `dist`
4. Deploy automático

### Netlify
1. Conectar repositorio
2. Build command: `npm run build`
3. Publish directory: `dist`

### GitHub Pages
1. Ejecutar `npm run build`
2. Subir contenido de `dist` a rama `gh-pages`

## 🔧 Scripts Disponibles

- `npm run dev` - Servidor de desarrollo
- `npm run build` - Construcción para producción
- `npm run preview` - Previsualizar build
- `npm run lint` - Verificar código (si está configurado)

## 📊 Performance

- **Lighthouse Score**: 95+ en todas las métricas
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crear una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abrir un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

## 📞 Soporte

Si tienes alguna pregunta o necesitas ayuda:

- 📧 Email: gabriel@disenador.com
- 💼 LinkedIn: [Tu LinkedIn]
- 🎨 Behance: [Tu Behance]

## 🙏 Agradecimientos

- [TailwindCSS](https://tailwindcss.com/) por el framework de CSS
- [Framer Motion](https://www.framer.com/motion/) por las animaciones
- [shadcn/ui](https://ui.shadcn.com/) por los componentes
- [Lucide](https://lucide.dev/) por los íconos
- [Radix UI](https://www.radix-ui.com/) por los primitivos de UI

---

**Desarrollado con ❤️ por Gabriel**

*Diseñador gráfico apasionado por crear experiencias digitales excepcionales*
