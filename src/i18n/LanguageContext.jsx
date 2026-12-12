import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageCtx = createContext({ lang: 'fr', setLang: () => {} });

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('lang') || 'fr'; } catch (e) { return 'fr'; }
  });
  useEffect(() => {
    try { localStorage.setItem('lang', lang); } catch (e) { /* ignore */ }
    document.documentElement.lang = lang;
  }, [lang]);
  return <LanguageCtx.Provider value={{ lang, setLang }}>{children}</LanguageCtx.Provider>;
};

export const useLang = () => {
  const { lang, setLang } = useContext(LanguageCtx);
  const t = (fr, en) => (lang === 'en' ? en : fr);
  return { lang, setLang, t };
};
