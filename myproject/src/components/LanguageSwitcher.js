import React from "react";
import { useLanguage } from "../contexts/LanguageContext";

export default function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguage();

  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <span>{t("change_language")}:</span>
      <button onClick={() => setLang("en")} disabled={lang === "en"}>
        English
      </button>
      <button onClick={() => setLang("fr")} disabled={lang === "fr"}>
        French
      </button>
    </div>
  );
}
