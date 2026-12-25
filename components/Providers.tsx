'use client';
import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

type Theme = 'dark' | 'light';
type Lang = 'en' | 'ar';

interface AppState {
  theme: Theme;
  lang: Lang;
  toggleTheme: () => void;
  toggleLang: () => void;
}

const Ctx = createContext<AppState | null>(null);

export function Providers({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');
  const [lang, setLang] = useState<Lang>('ar');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    const savedTheme = localStorage.getItem('theme');
    const savedLang = localStorage.getItem('lang');
    queueMicrotask(() => {
      if (!active) return;
      if (savedTheme === 'dark' || savedTheme === 'light') setTheme(savedTheme);
      if (savedLang === 'en' || savedLang === 'ar') setLang(savedLang);
      setReady(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.classList.toggle('light', theme === 'light');
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('theme', theme);
    localStorage.setItem('lang', lang);
  }, [theme, lang, ready]);

  return (
    <Ctx.Provider value={{
      theme, lang,
      toggleTheme: () => setTheme(t => (t === 'dark' ? 'light' : 'dark')),
      toggleLang: () => setLang(l => (l === 'en' ? 'ar' : 'en')),
    }}>
      {children}
    </Ctx.Provider>
  );
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useApp must be inside Providers');
  return ctx;
}
