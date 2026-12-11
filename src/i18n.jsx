import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { TEXT } from "./text.js";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem("lawOfficeLang") === "en" ? "en" : "ar";
    } catch (error) {
      return "ar";
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    try {
      localStorage.setItem("lawOfficeLang", lang);
    } catch (error) {
      /* storage blocked, the page still works for this visit */
    }
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      t: (key) => TEXT[lang]?.[key] ?? TEXT.ar[key] ?? "",
      toggle: () => setLang((current) => (current === "ar" ? "en" : "ar"))
    }),
    [lang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  return useContext(LanguageContext);
}
