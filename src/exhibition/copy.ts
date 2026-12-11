import { useTranslation } from "react-i18next";

export type Language = "fr" | "en" | "de" | "ar";
export type Localized = Record<Language, string>;
export const text = (fr: string, en: string, de: string, ar: string): Localized => ({ fr, en, de, ar });

const en = {
  work: "Selected work", about: "The person", contact: "Let’s talk", menu: "Menu", close: "Close",
  skip: "Skip to content", language: "Language", based: "Based in Rabat, Morocco",
  role: "Full-stack developer & digital maker", heroNote: "Interfaces with character. Systems that work.",
  heroFoot: "From the first idea to the last line of code.", enter: "Explore the work", scroll: "Scroll to enter",
  workTitle: "BUILT FOR\nTHE REAL WORLD.", workIntro: "Websites, business platforms and useful automations. A selection of things I’ve built.",
  website: "Website", application: "Application", automation: "Automation", open: "Open full view", viewSite: "Visit website",
  demo: "Interface with demonstration data", detail: "Interface detail", gallery: "Project images", next: "Next", previous: "Previous",
  contribution: "What I built", nextProject: "Continue exploring", mobilePending: "Mobile screenshot to come", desktopPending: "Project screenshot to come",
  aboutKicker: "The person behind the pixels", aboutTitle: "A DEVELOPER.\nA MAKER.\nA BIT OF BOTH.",
  aboutNote: "I like connecting the visible part of a product with everything that makes it work.",
  expertise: "A few things I do", expertiseTitle: "FROM THE\nSURFACE DOWN.", tools: "Tools & practices",
  background: "The work behind the work", backgroundTitle: "ALWAYS\nBUILDING.", experience: "Experience", education: "Education",
  certificates: "Further learning", languages: "Languages", diploma: "View diploma", cv: "Download CV",
  contactTitle: "GOOD THINGS\nSTART HERE.", contactIntro: "A project, a role, or a good conversation. I’m listening.",
  contactCta: "Start a conversation", write: "Or write a message here", email: "Email", telephone: "Phone", location: "Location",
  top: "Back to top", footer: "Built with intention. By Houssine Belbaz.", mediaHint: "Select an image to see the full screenshot.",
};

export const exhibitionCopy: Record<Language, typeof en> = {
  en,
  fr: {
    work: "Les projets", about: "À propos", contact: "Parlons-en", menu: "Menu", close: "Fermer",
    skip: "Aller au contenu", language: "Langue", based: "Basé à Rabat, Maroc",
    role: "Développeur Full-Stack & créateur digital", heroNote: "Des interfaces de caractère. Des systèmes qui fonctionnent.",
    heroFoot: "De la première idée à la dernière ligne de code.", enter: "Découvrir les projets", scroll: "Défiler pour entrer",
    workTitle: "DU CODE.\nDU CONCRET.", workIntro: "Des sites, des plateformes métiers et des automatisations utiles. Une sélection de mes réalisations.",
    website: "Site web", application: "Application", automation: "Automatisation", open: "Voir en plein écran", viewSite: "Visiter le site",
    demo: "Interface avec données de démonstration", detail: "Détail d’interface", gallery: "Images du projet", next: "Suivante", previous: "Précédente",
    contribution: "Ce que j’ai réalisé", nextProject: "Continuer l’exploration", mobilePending: "Capture mobile à ajouter", desktopPending: "Capture du projet à ajouter",
    aboutKicker: "Derrière les interfaces", aboutTitle: "DÉVELOPPEUR.\nCRÉATEUR.\nLES DEUX À LA FOIS.",
    aboutNote: "J’aime relier la partie visible d’un produit à tout ce qui le fait fonctionner.",
    expertise: "Ce que je fais", expertiseTitle: "DE LA SURFACE\nAUX FONDATIONS.", tools: "Outils & pratiques",
    background: "Le travail derrière le travail", backgroundTitle: "TOUJOURS\nEN CONSTRUCTION.", experience: "Expérience", education: "Formation",
    certificates: "Apprendre encore", languages: "Langues", diploma: "Voir le diplôme", cv: "Télécharger le CV",
    contactTitle: "UNE IDÉE ?\nON EN PARLE.", contactIntro: "Un projet, une opportunité ou simplement une discussion. Je suis à l’écoute.",
    contactCta: "Commençons la discussion", write: "Ou écrivez-moi ici", email: "E-mail", telephone: "Téléphone", location: "Localisation",
    top: "Retour en haut", footer: "Conçu avec intention. Par Houssine Belbaz.", mediaHint: "Sélectionnez une image pour voir la capture complète.",
  },
  de: {
    work: "Projekte", about: "Über mich", contact: "Kontakt", menu: "Menü", close: "Schließen",
    skip: "Zum Inhalt", language: "Sprache", based: "In Rabat, Marokko",
    role: "Full-Stack-Entwickler & digitaler Gestalter", heroNote: "Interfaces mit Charakter. Systeme, die funktionieren.",
    heroFoot: "Von der ersten Idee bis zur letzten Codezeile.", enter: "Projekte entdecken", scroll: "Scrollen und entdecken",
    workTitle: "FÜR DIE\nECHTE WELT.", workIntro: "Websites, Unternehmensplattformen und hilfreiche Automatisierungen. Eine Auswahl meiner Arbeit.",
    website: "Website", application: "Anwendung", automation: "Automatisierung", open: "Vollansicht öffnen", viewSite: "Website besuchen",
    demo: "Oberfläche mit Demonstrationsdaten", detail: "Detail der Oberfläche", gallery: "Projektbilder", next: "Weiter", previous: "Zurück",
    contribution: "Mein Beitrag", nextProject: "Weiter entdecken", mobilePending: "Mobile Ansicht folgt", desktopPending: "Projektaufnahme folgt",
    aboutKicker: "Der Mensch hinter den Interfaces", aboutTitle: "ENTWICKLER.\nGESTALTER.\nBEIDES ZUSAMMEN.",
    aboutNote: "Ich verbinde die sichtbare Seite eines Produkts mit allem, was es funktionieren lässt.",
    expertise: "Was ich mache", expertiseTitle: "VON DER IDEE\nBIS INS DETAIL.", tools: "Werkzeuge & Methoden",
    background: "Die Arbeit hinter der Arbeit", backgroundTitle: "IMMER\nIN BEWEGUNG.", experience: "Erfahrung", education: "Ausbildung",
    certificates: "Weiterlernen", languages: "Sprachen", diploma: "Diplom ansehen", cv: "Lebenslauf herunterladen",
    contactTitle: "GUTE IDEEN.\nGUTE GESPRÄCHE.", contactIntro: "Ein Projekt, eine neue Aufgabe oder ein gutes Gespräch. Ich freue mich darauf.",
    contactCta: "Ein Gespräch beginnen", write: "Oder hier eine Nachricht schreiben", email: "E-Mail", telephone: "Telefon", location: "Standort",
    top: "Nach oben", footer: "Mit Absicht gestaltet. Von Houssine Belbaz.", mediaHint: "Ein Bild auswählen, um die gesamte Aufnahme zu sehen.",
  },
  ar: {
    work: "المشاريع", about: "من أنا", contact: "لنتحدث", menu: "القائمة", close: "إغلاق",
    skip: "انتقل إلى المحتوى", language: "اللغة", based: "من الرباط، المغرب",
    role: "مطور ويب متكامل وصانع تجارب رقمية", heroNote: "واجهات لها شخصيتها. وأنظمة تؤدي دورها.",
    heroFoot: "من الفكرة الأولى إلى آخر سطر برمجي.", enter: "اكتشف المشاريع", scroll: "مرّر لتكتشف",
    workTitle: "أفكار تُبنى.\nوحلول تُستخدم.", workIntro: "مواقع ومنصات أعمال وأتمتة مفيدة. مجموعة مختارة من أعمالي.",
    website: "موقع ويب", application: "تطبيق", automation: "أتمتة", open: "افتح الصورة كاملة", viewSite: "زيارة الموقع",
    demo: "واجهة ببيانات توضيحية", detail: "تفصيل من الواجهة", gallery: "صور المشروع", next: "التالية", previous: "السابقة",
    contribution: "ما أنجزته", nextProject: "تابع الاستكشاف", mobilePending: "ستُضاف لقطة الهاتف", desktopPending: "ستُضاف صورة المشروع",
    aboutKicker: "خلف الواجهات", aboutTitle: "مطور.\nصانع تجارب.\nوالاثنان معاً.",
    aboutNote: "أحب أن أربط الواجهة المرئية بكل ما يجعل المنتج يعمل.",
    expertise: "ما أقدمه", expertiseTitle: "من الواجهة\nإلى الأساس.", tools: "الأدوات والممارسات",
    background: "العمل خلف العمل", backgroundTitle: "دائماً\nأبني وأتعلم.", experience: "الخبرة", education: "التكوين",
    certificates: "تعلم مستمر", languages: "اللغات", diploma: "اعرض الدبلوم", cv: "تحميل السيرة الذاتية",
    contactTitle: "فكرة جديدة؟\nلنبدأ الحديث.", contactIntro: "مشروع أو فرصة مهنية أو مجرد حوار. أنا منصت.",
    contactCta: "لنبدأ الحديث", write: "أو اكتب رسالتك هنا", email: "البريد الإلكتروني", telephone: "الهاتف", location: "المكان",
    top: "إلى الأعلى", footer: "صُنع باهتمام. بواسطة حسين بلباز.", mediaHint: "اختر صورة لعرض اللقطة كاملة.",
  },
};

export function useExhibition() {
  const { i18n } = useTranslation();
  const candidate = i18n.resolvedLanguage ?? "fr";
  const language: Language = candidate === "en" || candidate === "de" || candidate === "ar" ? candidate : "fr";
  return { language, copy: exhibitionCopy[language], localized: (value: Localized) => value[language] };
}
