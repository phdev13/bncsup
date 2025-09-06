import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { SiteContent } from '../types';
import { mockSiteContent } from '../data/mockSiteContent';

interface SiteContentContextType {
  content: SiteContent | null;
  loading: boolean;
  updateSiteContent: (newContent: SiteContent) => void;
}

const SiteContentContext = createContext<SiteContentContextType | undefined>(undefined);

export const useSiteContent = () => {
  const context = useContext(SiteContentContext);
  if (!context) {
    throw new Error('useSiteContent must be used within a SiteContentProvider');
  }
  return context;
};

const BNC_CONTENT_KEY = 'bnc-site-content';

export const SiteContentProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [content, setContent] = useState<SiteContent | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const item = window.localStorage.getItem(BNC_CONTENT_KEY);
      if (item) {
        setContent(JSON.parse(item));
      } else {
        // Seed the content if it's empty
        window.localStorage.setItem(BNC_CONTENT_KEY, JSON.stringify(mockSiteContent));
        setContent(mockSiteContent);
      }
    } catch (error) {
      console.error(error);
      setContent(mockSiteContent); // Fallback to mock data
    } finally {
        setLoading(false);
    }
  }, []);

  const updateSiteContent = (newContent: SiteContent) => {
    try {
        setContent(newContent);
        window.localStorage.setItem(BNC_CONTENT_KEY, JSON.stringify(newContent));
    } catch(error) {
        console.error("Failed to update site content", error)
    }
  };

  const value = {
    content,
    loading,
    updateSiteContent
  };

  return <SiteContentContext.Provider value={value}>{!loading && children}</SiteContentContext.Provider>;
};
