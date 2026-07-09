import { defaultContent } from '../data/defaultContent';

const STORAGE_KEY = 'portfolio_site_content';
const API_URL = '/api/content';

export function mergeWithDefaults(saved) {
  const base = structuredClone(defaultContent);
  if (!saved || typeof saved !== 'object') return base;

  return {
    ...base,
    ...saved,
    site: { ...base.site, ...(saved.site || {}) },
    hero: { ...base.hero, ...(saved.hero || {}) },
    sobreMi: { ...base.sobreMi, ...(saved.sobreMi || {}) },
    portafolio: { ...base.portafolio, ...(saved.portafolio || {}) },
    servicios: { ...base.servicios, ...(saved.servicios || {}) },
    testimonios: { ...base.testimonios, ...(saved.testimonios || {}) },
    contacto: { ...base.contacto, ...(saved.contacto || {}) },
    footer: { ...base.footer, ...(saved.footer || {}) },
  };
}

export function loadLocalContent() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return structuredClone(defaultContent);
    return mergeWithDefaults(JSON.parse(saved));
  } catch {
    return structuredClone(defaultContent);
  }
}

export function saveLocalContent(content) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
}

export function clearLocalContent() {
  localStorage.removeItem(STORAGE_KEY);
  return structuredClone(defaultContent);
}

export async function fetchRemoteContent() {
  try {
    const res = await fetch(API_URL, { method: 'GET' });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.content ? mergeWithDefaults(data.content) : null;
  } catch {
    return null;
  }
}

export async function publishRemoteContent(content, credentials) {
  const token = btoa(`${credentials.username}:${credentials.password}`);
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Basic ${token}`,
    },
    body: JSON.stringify({ content }),
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || `Error al publicar (${res.status})`);
  }

  return true;
}

export async function resetRemoteContent(credentials) {
  const token = btoa(`${credentials.username}:${credentials.password}`);
  const res = await fetch(API_URL, {
    method: 'DELETE',
    headers: {
      Authorization: `Basic ${token}`,
    },
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || `Error al restaurar (${res.status})`);
  }

  return true;
}

export function exportContent(content) {
  const blob = new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `portafolio-gabriel-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  URL.revokeObjectURL(url);
}

export function importContent(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        resolve(mergeWithDefaults(parsed));
      } catch {
        reject(new Error('Archivo JSON inválido'));
      }
    };
    reader.onerror = () => reject(new Error('No se pudo leer el archivo'));
    reader.readAsText(file);
  });
}

export async function compressImage(file, maxWidth = 1200) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      const canvas = document.createElement('canvas');
      let { width, height } = img;
      if (width > maxWidth) {
        height = Math.round((height * maxWidth) / width);
        width = maxWidth;
      }
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, width, height);
      const isPng = file.type === 'image/png';
      resolve(canvas.toDataURL(isPng ? 'image/png' : 'image/jpeg', isPng ? undefined : 0.85));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('No se pudo procesar la imagen'));
    };
    img.src = url;
  });
}
