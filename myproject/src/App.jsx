import React from "react";
import { LanguageProvider, useLanguage } from "./contexts/LanguageContext";
import LanguageSwitcher from "./components/LanguageSwitcher";

function Content() {
  const { t } = useLanguage();
  return (
    <div style={{ padding: 20 }}>
      <h1>{t("hello")}</h1>
      <p>{t("welcome")}</p>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <div style={{ fontFamily: "Arial, sans-serif" }}>
        <header style={{ padding: 16, borderBottom: "1px solid #eee" }}>
          <LanguageSwitcher />
        </header>
        <main>
          <Content />
        </main>
      </div>
    </LanguageProvider>
  );
}
