import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { loadContent, saveContent, resetContent } from '../lib/contentStorage';

const ContentContext = createContext(null);

export function ContentProvider({ children }) {
  const [content, setContent] = useState(() => loadContent());

  const updateContent = useCallback((updater) => {
    setContent((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      saveContent(next);
      return next;
    });
  }, []);

  const updateSection = useCallback((section, data) => {
    updateContent((prev) => ({
      ...prev,
      [section]: { ...prev[section], ...data },
    }));
  }, [updateContent]);

  const resetToDefault = useCallback(() => {
    const fresh = resetContent();
    setContent(fresh);
    return fresh;
  }, []);

  useEffect(() => {
    document.title = content.site.pageTitle;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', content.site.metaDescription);
  }, [content.site.pageTitle, content.site.metaDescription]);

  return (
    <ContentContext.Provider value={{ content, updateContent, updateSection, resetToDefault }}>
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error('useContent debe usarse dentro de ContentProvider');
  return ctx;
}
