import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import type { CertificationItem, EducationItem, ExperienceItem, LanguageItem, SkillGroup } from "../types";
import { text, useExhibition } from "./copy";
import { DESKTOP, REDUCED, gsap } from "./motion";
import type { ProjectShot } from "./projects";
import MediaViewer from "./MediaViewer";

export function AboutAndExpertise() {
  const { t } = useTranslation();
  const { copy, language } = useExhibition();
  const root = useRef<HTMLElement>(null);
  const groups = t("skills.groups", { returnObjects: true }) as SkillGroup[];
  useLayoutEffect(() => {
    if (!root.current) return;
    const media = gsap.matchMedia();
    media.add({ desktop: DESKTOP, reduced: REDUCED }, ({ conditions }) => {
      if (!conditions?.desktop || conditions.reduced) return;
      gsap.fromTo(root.current!.querySelector(".profile-portrait"), { rotate: -7, y: 75 }, {
        rotate: -2, y: -30, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top 88%", end: "center center", scrub: 0.65 },
      });
      gsap.fromTo(root.current!.querySelectorAll(".profile-title-line"), { xPercent: (i: number) => i % 2 ? 7 : -7 }, {
        xPercent: 0, ease: "power2.out", stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 5%", scrub: 0.65 },
      });
    }, root);
    return () => media.revert();
  }, [language]);
  return <section id="about" className="profile-section page-padding" ref={root} aria-labelledby="profile-heading">
    <div className="eyebrow"><span className="red-square" aria-hidden="true" />{copy.aboutKicker}</div>
    <h2 id="profile-heading" className="profile-title">{copy.aboutTitle.split("\n").map((line) => <span className="profile-title-line" key={line}>{line}</span>)}</h2>
    <div className="profile-story grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-20">
      <figure className="profile-portrait"><img src="/images/houssine-belbaz.jpg" alt={t("hero.imageAlt")} width="900" height="900" loading="lazy" decoding="async" /><figcaption>{t("hero.name")}<span>{copy.based}</span></figcaption></figure>
      <div className="profile-bio" data-exhibit-reveal><p className="profile-opening">{copy.aboutNote}</p><p>{t("about.description")}</p><p>{t("about.body")}</p><a className="solid-action" href={language === "fr" ? "/cv/Houssine-Belbaz-CV-FR.pdf" : "/cv/Houssine-Belbaz-CV-EN.pdf"} download>{copy.cv}</a></div>
    </div>
    <div className="expertise-section" id="expertise">
      <div className="expertise-heading"><p className="eyebrow">{copy.expertise}</p><h3 className="exhibit-heading" data-exhibit-reveal>{copy.expertiseTitle}</h3></div>
      <div className="expertise-list">{groups.map((group, index) => <details key={group.key} open={index === 0} className="expertise-row">
        <summary><span>{group.title}</span><span aria-hidden="true">+</span></summary>
        <div className="expertise-content"><p>{group.description}</p><ul aria-label={copy.tools}>{group.items.map((skill) => <li key={skill}>{skill}</li>)}</ul></div>
      </details>)}</div>
    </div>
  </section>;
}

export function Background() {
  const { t } = useTranslation();
  const { copy } = useExhibition();
  const experience = t("experience.items", { returnObjects: true }) as ExperienceItem[];
  const education = t("education.items", { returnObjects: true }) as EducationItem[];
  const certifications = t("certifications.items", { returnObjects: true }) as CertificationItem[];
  const languages = t("languages.items", { returnObjects: true }) as LanguageItem[];
  const [diploma, setDiploma] = useState<number | null>(null);
  const close = useCallback(() => setDiploma(null), []);
  const images: ProjectShot[] = education.map((item, i) => ({ src: i ? "/images/diplomas/ofppt-diploma.webp" : "/images/diplomas/ensak-diploma.webp", width: i ? 1475 : 1484, height: i ? 1067 : 1060, caption: text(item.degree, item.degree, item.degree, item.degree) }));
  return <section className="background-section page-padding" id="background" aria-labelledby="background-heading">
    <div className="eyebrow">{copy.background}</div>
    <h2 id="background-heading" className="exhibit-heading" data-exhibit-reveal>{copy.backgroundTitle}</h2>
    <div className="resume-columns grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
      <div><h3 className="resume-label">{copy.experience}</h3>{experience.map((item) => <article className="resume-entry" key={item.company} data-exhibit-reveal><p className="resume-date">{item.date}</p><h4>{item.role}</h4><p className="resume-place">{item.company} · {item.location}</p><p>{item.summary}</p><ul>{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul></article>)}</div>
      <div><h3 className="resume-label">{copy.education}</h3>{education.map((item, i) => <article className="resume-entry" key={item.school} data-exhibit-reveal><p className="resume-date">{item.date}</p><h4>{item.degree}</h4><p className="resume-place">{item.school} · {item.location}</p><button type="button" className="text-action" aria-haspopup="dialog" onClick={() => setDiploma(i)}>{copy.diploma}<span aria-hidden="true">+</span></button></article>)}
        <h3 className="resume-label learning-label">{copy.certificates}</h3>{certifications.map((item) => <article className="learning-entry" key={item.name}><p>{item.issuer}</p><h4>{item.name}</h4></article>)}
      </div>
    </div>
    <div className="language-band"><h3>{copy.languages}</h3><ul>{languages.map((item) => <li key={item.name}><span>{item.name}</span><span>{item.level}</span></li>)}</ul></div>
    {diploma !== null && <MediaViewer images={images} title={copy.education} initial={diploma} close={close} />}
  </section>;
}
