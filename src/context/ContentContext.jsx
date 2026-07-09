import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  loadLocalContent,
  saveLocalContent,
  clearLocalContent,
  fetchRemoteContent,
  publishRemoteContent,
  resetRemoteContent,
} from '../lib/contentStorage';
import { getCredentials } from '../lib/auth';
import { defaultContent } from '../data/defaultContent';

const ContentContext = createContext(null);

export function ContentProvider({ children }) {
  const [content, setContent] = useState(() => loadLocalContent());
  const [isLoading, setIsLoading] = useState(true);
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishError, setPublishError] = useState('');
  const [lastPublishedAt, setLastPublishedAt] = useState(null);
  const [hasUnpublishedChanges, setHasUnpublishedChanges] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function hydrate() {
      setIsLoading(true);
      const remote = await fetchRemoteContent();
      if (cancelled) return;

      if (remote) {
        setContent(remote);
        saveLocalContent(remote);
        setHasUnpublishedChanges(false);
      } else {
        setContent(loadLocalContent());
      }
      setIsLoading(false);
    }

    hydrate();
    return () => {
      cancelled = true;
    };
  }, []);

  const updateContent = useCallback((updater) => {
    setContent((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      saveLocalContent(next);
      return next;
    });
    setHasUnpublishedChanges(true);
    setPublishError('');
  }, []);

  const updateSection = useCallback((section, data) => {
    updateContent((prev) => ({
      ...prev,
      [section]: { ...prev[section], ...data },
    }));
  }, [updateContent]);

  const publishContent = useCallback(async () => {
    const credentials = getCredentials();
    if (!credentials) {
      throw new Error('Sesión expirada. Vuelve a iniciar sesión.');
    }

    setIsPublishing(true);
    setPublishError('');
    try {
      await publishRemoteContent(content, credentials);
      setHasUnpublishedChanges(false);
      setLastPublishedAt(new Date().toISOString());
      return true;
    } catch (error) {
      setPublishError(error.message || 'No se pudo publicar');
      throw error;
    } finally {
      setIsPublishing(false);
    }
  }, [content]);

  const resetToDefault = useCallback(async () => {
    const credentials = getCredentials();
    const fresh = structuredClone(defaultContent);
    clearLocalContent();
    setContent(fresh);

    if (credentials) {
      try {
        await resetRemoteContent(credentials);
        setHasUnpublishedChanges(false);
        setLastPublishedAt(new Date().toISOString());
      } catch {
        setHasUnpublishedChanges(true);
      }
    } else {
      setHasUnpublishedChanges(true);
    }

    return fresh;
  }, []);

  useEffect(() => {
    document.title = content.site.pageTitle;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', content.site.metaDescription);
  }, [content.site.pageTitle, content.site.metaDescription]);

  return (
    <ContentContext.Provider
      value={{
        content,
        isLoading,
        isPublishing,
        publishError,
        lastPublishedAt,
        hasUnpublishedChanges,
        updateContent,
        updateSection,
        publishContent,
        resetToDefault,
      }}
    >
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error('useContent debe usarse dentro de ContentProvider');
  return ctx;
}
