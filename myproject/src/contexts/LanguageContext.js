import React, { createContext, useState, useContext } from "react";

const LanguageContext = createContext();

const translations = {
  en: {
    hello: "Hello",
    welcome: "Welcome to the project",
    change_language: "Change language",
  },
  fr: {
    hello: "Bonjour",
    welcome: "Bienvenue dans le projet",
    change_language: "Changer la langue",
  },
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("en");

  const t = (key) => translations[lang][key] || key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
