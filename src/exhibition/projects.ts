import { text, type Localized } from "./copy";

export type ProjectShot = {
  src: string;
  width: number;
  height: number;
  caption: Localized;
  demo?: boolean;
  long?: boolean;
};

export type ExhibitionProject = {
  slug: string;
  title: string;
  kind: "website" | "application" | "automation";
  category: Localized;
  description: Localized;
  contribution: Localized;
  tools: string[];
  media: { desktop: ProjectShot[]; mobile: ProjectShot[]; additional: ProjectShot[] };
  websiteUrl?: string;
  theme: { surface: string; ink: string };
  composition: "spread" | "dashboard" | "editorial" | "diagram";
  detailPosition: string;
};

export const projects: ExhibitionProject[] = [
  {
    slug: "madarstop", title: "MadarStop", kind: "website",
    category: text("Transport scolaire", "School transport", "Schultransport", "النقل المدرسي"),
    description: text("Une présence web pour présenter une solution de transport scolaire et guider les établissements vers une démonstration.", "A website that presents a school transport solution and guides schools toward a demonstration.", "Ein Webauftritt für eine Schultransportlösung, der Schulen zur Produktvorführung führt.", "موقع يقدم حلاً للنقل المدرسي ويوجه المؤسسات نحو طلب عرض توضيحي."),
    contribution: text("Conception et développement du site, composition des pages et parcours de présentation du produit.", "Website design and development, page composition and product presentation journey.", "Gestaltung und Entwicklung der Website, Seitenaufbau und Produktpräsentation.", "تصميم الموقع وتطويره وتنسيق صفحاته ومسار تقديم المنتج."),
    tools: ["Web design", "Development", "Responsive"],
    media: {
      desktop: [{ src: "/images/work/madarstop-home.webp", width: 1897, height: 907, caption: text("Accueil du site", "Website homepage", "Startseite", "الصفحة الرئيسية") }],
      mobile: [],
      additional: [{ src: "/images/work/madarstop-story.webp", width: 1897, height: 904, caption: text("Présentation de la solution", "The solution, presented", "Die Lösung im Überblick", "تقديم الحل") }],
    },
    theme: { surface: "#e9b937", ink: "#192628" }, composition: "spread", detailPosition: "80% 50%",
  },
  {
    slug: "think-os", title: "Think OS", kind: "application",
    category: text("Opérations & CRM", "Operations & CRM", "Betrieb & CRM", "العمليات وإدارة العملاء"),
    description: text("Un espace de travail qui relie les tâches d’équipe, le suivi commercial et les opérations quotidiennes.", "A workspace connecting team tasks, commercial tracking and everyday operations.", "Ein Arbeitsbereich für Teamaufgaben, Vertrieb und tägliche Abläufe.", "مساحة عمل تجمع مهام الفريق والتتبع التجاري والعمليات اليومية."),
    contribution: text("Développement d’interfaces, services API et fonctionnalités métiers. Les captures affichent des données de démonstration.", "Interface development, API services and business features. The screenshots display demonstration data.", "Entwicklung von Oberflächen, API-Diensten und Geschäftsfunktionen. Die Aufnahmen zeigen Demonstrationsdaten.", "تطوير الواجهات وخدمات API ووظائف الأعمال. الصور تعرض بيانات توضيحية."),
    tools: ["React", "Laravel", "Express", "MySQL"],
    media: {
      desktop: [{ src: "/images/work/think-tasks-demo.webp", width: 1820, height: 864, caption: text("Organisation des tâches", "Organizing the work", "Aufgaben organisieren", "تنظيم المهام"), demo: true }],
      mobile: [],
      additional: [{ src: "/images/work/think-crm-demo.webp", width: 1820, height: 864, caption: text("CRM Pro · Suivi commercial", "CRM Pro · Commercial tracking", "CRM Pro · Vertriebsübersicht", "CRM Pro · التتبع التجاري"), demo: true }],
    },
    theme: { surface: "#16313b", ink: "#f2f6f5" }, composition: "dashboard", detailPosition: "80% 60%",
  },
  {
    slug: "eso", title: "ESO", kind: "website",
    category: text("Enseignement supérieur", "Higher education", "Hochschulbildung", "التعليم العالي"),
    description: text("Un site pour découvrir les formations de l’École Supérieure d’Optique Appliquée et du Paramédical et accéder au parcours d’admission.", "A website to discover the school’s applied optics and paramedical courses and reach the admissions journey.", "Ein Webauftritt für Studiengänge in angewandter Optik und im Gesundheitsbereich sowie den Zugang zur Bewerbung.", "موقع لاكتشاف تكوينات المدرسة في البصريات التطبيقية وشبه الطبي والوصول إلى مسار التسجيل."),
    contribution: text("Conception et développement web, présentation des filières et hiérarchie des informations.", "Web design and development, course presentation and information hierarchy.", "Webdesign und Entwicklung, Darstellung der Studiengänge und Informationsstruktur.", "تصميم الموقع وتطويره وتقديم الشعب وتنظيم المعلومات."),
    tools: ["Web design", "Development", "Responsive"],
    media: { desktop: [{ src: "/images/work/eso-home.webp", width: 1639, height: 904, caption: text("Un premier regard sur l’école", "A first look at the school", "Ein erster Blick auf die Schule", "نظرة أولى على المدرسة") }], mobile: [], additional: [] },
    theme: { surface: "#bdd7e4", ink: "#13374a" }, composition: "editorial", detailPosition: "88% 35%",
  },
  {
    slug: "arz", title: "ARZ CRM", kind: "application",
    category: text("Gestion commerciale", "Sales management", "Vertriebsmanagement", "الإدارة التجارية"),
    description: text("Une plateforme CRM pour centraliser les opportunités, le pipeline commercial et les communications.", "A CRM platform bringing opportunities, the sales pipeline and communications together.", "Eine CRM-Plattform für Chancen, Vertriebspipeline und Kommunikation.", "منصة لإدارة العملاء تجمع الفرص والمسار التجاري والتواصل."),
    contribution: text("Interfaces du tableau de bord, logique métier et intégration des services. Données affichées remplacées par des exemples.", "Dashboard interfaces, business logic and service integration. Displayed data has been replaced with examples.", "Dashboard-Oberflächen, Geschäftslogik und Serviceintegration. Die angezeigten Daten wurden durch Beispiele ersetzt.", "واجهات لوحة التحكم ومنطق الأعمال وربط الخدمات. البيانات المعروضة مستبدلة بأمثلة."),
    tools: ["React", "Laravel", "Express", "MySQL"],
    media: { desktop: [{ src: "/images/work/arz-demo.webp", width: 1820, height: 864, caption: text("Pilotage commercial", "Sales overview", "Vertriebsübersicht", "لوحة المتابعة التجارية"), demo: true }], mobile: [], additional: [] },
    theme: { surface: "#dbe6d8", ink: "#1c342a" }, composition: "dashboard", detailPosition: "74% 55%",
  },
  {
    slug: "safuhar", title: "SAFUHAR", kind: "website",
    category: text("Services automobiles", "Automotive services", "Automobilservice", "خدمات السيارات"),
    description: text("Un site vitrine qui présente les services automobiles de SAFUHAR et facilite les demandes de devis et de contact.", "A website presenting SAFUHAR’s automotive services and making quote and contact requests easier.", "Eine Website für die Fahrzeugservices von SAFUHAR mit Zugang zu Angebots- und Kontaktanfragen.", "موقع يقدم خدمات SAFUHAR للسيارات ويسهل طلب عروض الأسعار والتواصل."),
    contribution: text("Conception et développement du site, mise en scène des services et parcours de contact.", "Website design and development, service presentation and contact journey.", "Gestaltung und Entwicklung der Website, Servicepräsentation und Kontaktablauf.", "تصميم الموقع وتطويره وتقديم الخدمات ومسار التواصل."),
    tools: ["Web design", "Development", "UX / UI"],
    media: { desktop: [{ src: "/images/work/safuhar-home.webp", width: 1897, height: 907, caption: text("L’expertise automobile en ligne", "Automotive expertise, online", "Automobilkompetenz online", "خبرة السيارات على الويب") }], mobile: [], additional: [] },
    websiteUrl: "https://safuhar.ma/",
    theme: { surface: "#183e62", ink: "#f1f5f7" }, composition: "editorial", detailPosition: "88% 55%",
  },
  {
    slug: "ai-content-agent", title: "AI Content Agent", kind: "automation",
    category: text("Automatisation éditoriale", "Editorial automation", "Redaktionelle Automatisierung", "أتمتة المحتوى"),
    description: text("Du brief au pack de contenu : un agent n8n qui relie recherche, stratégie, production, contrôle qualité et livraison.", "From brief to content pack: an n8n agent connecting research, strategy, production, quality checks and delivery.", "Vom Briefing zum Inhaltspaket: Ein n8n-Agent verbindet Recherche, Strategie, Produktion, Qualitätsprüfung und Übergabe.", "من الطلب إلى حزمة المحتوى: وكيل n8n يربط البحث والاستراتيجية والإنتاج ومراقبة الجودة والتسليم."),
    contribution: text("Conception du workflow, orchestration des agents et intégration de Google Drive.", "Workflow design, agent orchestration and Google Drive integration.", "Workflow-Entwurf, Agenten-Orchestrierung und Google-Drive-Integration.", "تصميم سير العمل وتنسيق الوكلاء وربط Google Drive."),
    tools: ["n8n", "AI agents", "Google Drive"],
    media: {
      desktop: [{ src: "/images/projects/ai-content-agent-flow.svg", width: 1600, height: 700, caption: text("Le workflow complet", "The complete workflow", "Der gesamte Workflow", "سير العمل الكامل") }],
      mobile: [],
      additional: [{ src: "/images/projects/ai-content-agent-workflows.webp", width: 1278, height: 490, caption: text("Les workflows orchestrés", "The orchestrated workflows", "Die orchestrierten Workflows", "مسارات العمل المنسقة") }],
    },
    theme: { surface: "#e3e1e6", ink: "#26232d" }, composition: "diagram", detailPosition: "50% 65%",
  },
];

export const projectImages = (project: ExhibitionProject) => [
  ...project.media.desktop, ...project.media.mobile, ...project.media.additional,
];
