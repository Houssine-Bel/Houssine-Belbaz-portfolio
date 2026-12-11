import { useLayoutEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { useExhibition } from "./copy";
import { DESKTOP, EASE, REDUCED, gsap } from "./motion";
import { projects } from "./projects";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const { t } = useTranslation();
  const { language, copy } = useExhibition();
  const name = language === "ar" ? ["حسين", "بلباز"] : ["Houssine", "Belbaz"];
  const image = projects[0].media.desktop[0];

  useLayoutEffect(() => {
    if (!root.current) return;
    const media = gsap.matchMedia();
    media.add({ all: "(min-width: 0px)", desktop: DESKTOP, reduced: REDUCED }, ({ conditions }) => {
      if (conditions?.reduced) return;
      const stage = root.current!.querySelector<HTMLElement>(".hero-stage")!;
      const names = stage.querySelectorAll(".hero-name-word");
      const portal = stage.querySelector<HTMLElement>(".hero-portal")!;
      gsap.fromTo(names, { yPercent: 115, rotate: 3 }, { yPercent: 0, rotate: 0, stagger: 0.13, duration: 1.25, ease: EASE, clearProps: "transform" });
      gsap.fromTo(stage.querySelectorAll(".hero-small"), { y: 24, opacity: 0 }, { y: 0, opacity: 1, delay: 0.35, stagger: 0.08, duration: 0.9, ease: EASE, clearProps: "transform" });
      if (!conditions?.desktop) return;
      const timeline = gsap.timeline({ scrollTrigger: {
        id: "hero-exhibition", trigger: root.current, pin: stage,
        start: "top top", end: () => `+=${window.innerHeight * 0.95}`,
        scrub: 0.7, invalidateOnRefresh: true, anticipatePin: 1,
      } });
      timeline.to(stage.querySelectorAll(".hero-name-mask")[0], { xPercent: language === "ar" ? 17 : -17, yPercent: -110, rotate: -3, ease: "power2.inOut", duration: 0.7 }, 0);
      timeline.to(stage.querySelectorAll(".hero-name-mask")[1], { xPercent: language === "ar" ? -18 : 18, yPercent: 75, rotate: 3, ease: "power2.inOut", duration: 0.7 }, 0);
      timeline.to(stage.querySelectorAll(".hero-small"), { opacity: 0, y: -24, duration: 0.3 }, 0);
      timeline.to(portal.querySelector(".portal-open"), { opacity: 0, duration: 0.2 }, 0.05);
      timeline.to(portal, {
        x: () => {
          const box = portal.getBoundingClientRect();
          return window.innerWidth / 2 - (box.left + box.width / 2) + Number(gsap.getProperty(portal, "x"));
        },
        y: () => {
          const box = portal.getBoundingClientRect();
          return window.innerHeight / 2 - (box.top + box.height / 2) + Number(gsap.getProperty(portal, "y"));
        },
        scale: () => window.innerWidth * 0.92 / portal.offsetWidth,
        rotate: 0, ease: "power2.inOut", duration: 1,
      }, 0.05);
      timeline.to(stage.querySelector(".hero-crosshair"), { rotate: 90, scale: 0.5, opacity: 0, duration: 0.6 }, 0);
    }, root);
    return () => media.revert();
  }, [language]);

  return <section id="home" className="hero-exhibition" ref={root} aria-labelledby="hero-name">
    <div className="hero-stage">
      <div className="hero-top hero-small"><p>{copy.role}</p><p>{copy.based}</p></div>
      <h1 id="hero-name" className="hero-name" aria-label={t("hero.name")}>
        <span className="hero-name-mask"><span className="hero-name-word hero-name-first">{name[0]}</span></span>
        <span className="hero-name-mask"><span className="hero-name-word hero-name-last">{name[1]}</span></span>
      </h1>
      <div className="hero-crosshair" aria-hidden="true"><span /><span /><span /></div>
      <a className="hero-portal" href="#work" aria-label={copy.enter}>
        <img src={image.src} alt="MadarStop" width={image.width} height={image.height} loading="eager" decoding="async" />
        <span className="portal-open" aria-hidden="true">+</span>
      </a>
      <p className="hero-portal-label hero-small">{copy.enter}<span aria-hidden="true">({String(projects.length).padStart(2, "0")})</span></p>
      <div className="hero-bottom hero-small"><p>{copy.heroNote}</p><p>{copy.heroFoot}</p><a href="#work">{copy.scroll}<span className="scroll-track" aria-hidden="true"><span /></span></a></div>
    </div>
  </section>;
}
