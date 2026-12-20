'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import type { Lang } from '../i18n';

const LanguageContext = createContext<{ lang: Lang; toggle: () => void }>({
  lang: 'es',
  toggle: () => {},
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // default 'es' on server and first client render to avoid hydration mismatch
  const [lang, setLang] = useState<Lang>('es');

  useEffect(() => {
    const saved = localStorage.getItem('lang');
    if (saved === 'en' || saved === 'es') {
      setLang(saved);
    } else {
      // no saved choice yet: fall back to the browser's language
      setLang(navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en');
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggle = () =>
    setLang((l) => {
      const next = l === 'es' ? 'en' : 'es';
      localStorage.setItem('lang', next);
      return next;
    });

  return <LanguageContext.Provider value={{ lang, toggle }}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);
