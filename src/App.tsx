import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Header from "./exhibition/Header";
import Hero from "./exhibition/Hero";
import SelectedWork from "./exhibition/SelectedWork";
import { AboutAndExpertise, Background } from "./exhibition/Profile";
import Contact from "./exhibition/Contact";
import ScrollEngine from "./exhibition/ScrollEngine";
import type { Language } from "./exhibition/copy";

function updateMeta(name: string, content: string, property = false) {
  const attribute = property ? "property" : "name";
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${name}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, name);
    document.head.appendChild(element);
  }
  element.content = content;
}

export default function App() {
  const { t, i18n } = useTranslation();
  const [language, setLanguage] = useState(i18n.resolvedLanguage ?? "fr");
  const isRtl = language === "ar";

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isRtl ? "rtl" : "ltr";
    document.title = t("seo.title");
    updateMeta("description", t("seo.description"));
    updateMeta("keywords", t("seo.keywords"));
    updateMeta("og:title", t("seo.title"), true);
    updateMeta("og:description", t("seo.description"), true);
    updateMeta("og:type", "website", true);
    updateMeta("og:locale", language === "fr" ? "fr_FR" : language === "ar" ? "ar_MA" : language === "de" ? "de_DE" : "en_US", true);
    const socialImage = new URL("/og-image.png", window.location.origin).href;
    updateMeta("og:image", socialImage, true);
    updateMeta("twitter:card", "summary_large_image");
    updateMeta("twitter:title", t("seo.title"));
    updateMeta("twitter:description", t("seo.description"));
    updateMeta("twitter:image", socialImage);
  }, [isRtl, language, t]);

  const handleLanguageChange = async (nextLanguage: Language) => {
    if (nextLanguage === language) return;
    document.documentElement.lang = nextLanguage;
    document.documentElement.dir = nextLanguage === "ar" ? "rtl" : "ltr";
    await i18n.changeLanguage(nextLanguage);
    localStorage.setItem("portfolio-language", nextLanguage);
    setLanguage(nextLanguage);
  };

  return (
    <ScrollEngine locale={language}>
      <Header changeLanguage={handleLanguageChange} />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <SelectedWork />
        <AboutAndExpertise />
        <Background />
        <Contact />
      </main>
    </ScrollEngine>
  );
}
