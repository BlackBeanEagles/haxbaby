'use client';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { translations } from './translations';
export type Language = 'en' | 'hi' | 'es';
interface Locale {
  language: Language;
  setLanguage: (language: Language) => void;
  t: <T>(value: T) => T;
}
const Context = createContext<Locale>({
  language: 'en',
  setLanguage: () => {},
  t: (value) => value,
});
export function LocaleProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  useEffect(() => {
    try {
      const value = localStorage.getItem('lost-language');
      if (value === 'hi' || value === 'es') setLanguage(value);
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  function choose(value: Language) {
    setLanguage(value);
    try {
      localStorage.setItem('lost-language', value);
    } catch {}
  }
  function t<T>(value: T): T {
    if (typeof value !== 'string' || language === 'en') return value;
    const direct = translations[value.trim()]?.[language];
    if (direct)
      return ((value.match(/^\s*/)?.[0] || '') + direct + (value.match(/\s*$/)?.[0] || '')) as T;
    const count = value.match(/^(\d+) of 3 little wonders found$/);
    if (count)
      return (
        language === 'hi'
          ? `${count[1]} / 3 छोटी खुशियाँ मिलीं`
          : `${count[1]} de 3 pequeñas maravillas encontradas`
      ) as T;
    const progress = value.match(
      /^(\d+) of 3 wonders filed\. A small adventure, at your own pace\.$/,
    );
    if (progress)
      return (
        language === 'hi'
          ? `${progress[1]} / 3 खुशियाँ दर्ज। अपनी गति से एक छोटा सफ़र।`
          : `${progress[1]} de 3 maravillas archivadas. Una aventura a tu ritmo.`
      ) as T;
    for (const prefix of ['Open drawer: ', 'Open ', 'Discover: ', 'Revisit: '])
      if (value.startsWith(prefix)) {
        const tail = value.slice(prefix.length);
        return ((translations[prefix]?.[language] || prefix) +
          (translations[tail]?.[language] || tail)) as T;
      }
    return value;
  }
  return (
    <Context.Provider value={{ language, setLanguage: choose, t }}>{children}</Context.Provider>
  );
}
export const useTranslation = () => useContext(Context);
export function LanguagePicker() {
  const { language, setLanguage } = useTranslation();
  return (
    <label className="language-picker">
      <span className="sr-only">Language / भाषा / Idioma</span>
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value as Language)}
        aria-label="Language / भाषा / Idioma"
      >
        <option value="en">English</option>
        <option value="hi">हिन्दी</option>
        <option value="es">Español</option>
      </select>
      <span aria-hidden="true">⌄</span>
    </label>
  );
}
