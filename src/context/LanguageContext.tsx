"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Language, translations } from "@/lib/translations";

interface LanguageContextProps {
  language: Language;
  toggleLanguage: () => void;
  t: typeof translations.en;
  isRtl: boolean;
  mounted: boolean;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Read from localStorage on mount
    const savedLang = localStorage.getItem("wow-lang") as Language;
    if (savedLang === "en" || savedLang === "ar") {
      setLanguage(savedLang);
    } else {
      // Default to Arabic if browser language is Arabic
      const browserLang = navigator.language.split("-")[0];
      if (browserLang === "ar") {
        setLanguage("ar");
      }
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    // Apply RTL/LTR direction and lang to HTML
    const dir = language === "ar" ? "rtl" : "ltr";
    document.documentElement.dir = dir;
    document.documentElement.lang = language;
    localStorage.setItem("wow-lang", language);
  }, [language, mounted]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "ar" : "en"));
  };

  // Safe fallback to English during hydration to prevent mismatches
  const t = mounted ? translations[language] : translations.en;
  const isRtl = mounted ? language === "ar" : false;

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t, isRtl, mounted }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
export default LanguageContext;
