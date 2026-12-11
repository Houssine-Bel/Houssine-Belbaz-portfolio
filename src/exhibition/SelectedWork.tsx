import { useCallback, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { useExhibition } from "./copy";
import { DESKTOP, EASE, REDUCED, gsap } from "./motion";
import { projectImages, projects, type ExhibitionProject } from "./projects";
import MediaViewer from "./MediaViewer";

function ProjectChapter({ project }: { project: ExhibitionProject }) {
  const root = useRef<HTMLElement>(null);
  const { language, copy, localized } = useExhibition();
  const [viewer, setViewer] = useState<number | null>(null);
  const close = useCallback(() => setViewer(null), []);
  const all = projectImages(project);
  const primary = project.media.desktop[0] ?? all[0];
  const secondary = [...project.media.mobile, ...project.media.additional].find((shot) => shot !== primary);

  useLayoutEffect(() => {
    if (!root.current) return;
    const media = gsap.matchMedia();
    media.add({ all: "(min-width: 0px)", desktop: DESKTOP, reduced: REDUCED }, ({ conditions }) => {
      if (conditions?.reduced || !conditions?.desktop) return;
      const stage = root.current!.querySelector<HTMLElement>(".project-scene")!;
      const title = stage.querySelector(".scene-title");
      const main = stage.querySelector(".scene-primary");
      const second = stage.querySelector(".scene-secondary");
      const detail = stage.querySelector(".scene-detail");
      root.current!.dataset.cinematic = "true";
      const timeline = gsap.timeline({ scrollTrigger: {
        id: `work-${project.slug}`, trigger: root.current, pin: stage, start: "top 72px",
        end: () => `+=${Math.max(window.innerHeight * 1.65, 1250)}`,
        scrub: 0.65, anticipatePin: 1, invalidateOnRefresh: true,
      } });
      gsap.set(stage.querySelector(".scene-progress span"), { scaleX: 0 });
      timeline.fromTo(main, { scale: 0.66, y: 110, rotate: project.composition === "spread" ? -7 : 4 }, { scale: 1, y: 0, rotate: 0, ease: "power2.inOut", duration: 0.8 }, 0);
      timeline.fromTo(title, { y: 20, scale: 1 }, { y: 0, scale: 0.69, ease: "power2.inOut", duration: 0.7 }, 0);
      timeline.fromTo(stage.querySelector(".scene-summary"), { y: 45, opacity: 0 }, { y: 0, opacity: 1, ease: EASE, duration: 0.45 }, 0.3);
      if (second) {
        timeline.to(main, { xPercent: language === "ar" ? 20 : -20, scale: 0.81, rotate: project.composition === "dashboard" ? -3 : -5, ease: "power2.inOut", duration: 0.8 }, 0.9);
        timeline.fromTo(second, { xPercent: language === "ar" ? -130 : 130, y: 80, scale: 0.7, rotate: 7, opacity: 0 }, { xPercent: 0, y: 0, scale: 1, rotate: 2, opacity: 1, ease: "power2.inOut", duration: 0.85 }, 0.9);
      } else if (detail) {
        timeline.to(main, { xPercent: language === "ar" ? 11 : -11, scale: 0.84, rotate: -3, ease: "power2.inOut", duration: 0.8 }, 0.9);
        timeline.fromTo(detail, { yPercent: 110, rotate: 8, opacity: 0 }, { yPercent: 0, rotate: 2, opacity: 1, ease: "power2.inOut", duration: 0.8 }, 0.9);
      }
      timeline.to(stage.querySelector(".scene-progress span"), { scaleX: 1, ease: "none", duration: 2 }, 0);
      timeline.to(stage.querySelector(".scene-visuals"), { y: -45, scale: 0.95, duration: 0.3, ease: "power2.inOut" }, 1.9);
      return () => { delete root.current?.dataset.cinematic; };
    }, root);
    return () => media.revert();
  }, [language, project]);

  return <section ref={root} id={`work-${project.slug}`} className={`work-chapter composition-${project.composition}`}
    style={{ "--project-surface": project.theme.surface, "--project-ink": project.theme.ink } as CSSProperties} aria-labelledby={`title-${project.slug}`}>
    <div className="project-scene">
      <div className="scene-topline"><span>{copy[project.kind]}</span><span>{localized(project.category)}</span></div>
      <div className="scene-title-mask"><h3 className="scene-title" id={`title-${project.slug}`}>{project.title}</h3></div>
      <div className="scene-visuals">
        {primary ? <button type="button" className="scene-primary" aria-label={`${copy.open} — ${project.title}`} aria-haspopup="dialog" onClick={() => setViewer(all.indexOf(primary))}>
          <img src={primary.src} alt={`${project.title} — ${localized(primary.caption)}`} width={primary.width} height={primary.height} loading="lazy" decoding="async" />
          <span className="image-open" aria-hidden="true">+</span>
        </button> : <div className="scene-primary media-placeholder"><span>{copy.desktopPending}</span></div>}
        {secondary ? <button type="button" className={`scene-secondary ${project.media.mobile.length ? "real-mobile" : ""}`} aria-label={`${copy.open} — ${localized(secondary.caption)}`} aria-haspopup="dialog" onClick={() => setViewer(all.indexOf(secondary))}>
          <img src={secondary.src} alt={`${project.title} — ${localized(secondary.caption)}`} width={secondary.width} height={secondary.height} loading="lazy" decoding="async" />
          <span className="image-open" aria-hidden="true">+</span>
        </button> : primary ? <div className="scene-detail" aria-hidden="true"><img src={primary.src} alt="" width={primary.width} height={primary.height} style={{ objectPosition: project.detailPosition }} loading="lazy" decoding="async" /><span>{copy.detail}</span></div> : null}
      </div>
      <div className="scene-summary">
        <div><p className="scene-description">{localized(project.description)}</p><p className="scene-demo">{primary?.demo ? copy.demo : primary ? localized(primary.caption) : copy.desktopPending}</p></div>
        <div className="scene-contribution"><p>{copy.contribution}</p><p>{localized(project.contribution)}</p><ul>{project.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul></div>
        <div className="scene-actions">{primary && <button type="button" className="text-action" onClick={() => setViewer(0)}>{copy.open}<span aria-hidden="true">+</span></button>}{project.websiteUrl && <a className="text-action" href={project.websiteUrl} target="_blank" rel="noreferrer">{copy.viewSite}</a>}</div>
      </div>
      <div className="scene-progress" aria-hidden="true"><span /></div>
    </div>
    {viewer !== null && all.length > 0 && <MediaViewer images={all} title={project.title} initial={viewer} close={close} />}
  </section>;
}

export default function SelectedWork() {
  const { copy, localized } = useExhibition();
  return <section className="selected-work" aria-labelledby="work-heading">
    <div className="work-intro page-padding" id="work">
      <div className="eyebrow"><span className="red-square" aria-hidden="true" />{copy.work}</div>
      <h2 className="exhibit-heading" id="work-heading" data-exhibit-reveal>{copy.workTitle}</h2>
      <div className="work-intro-bottom"><p>{copy.workIntro}</p><p>{copy.mediaHint}</p></div>
      <nav className="work-directory" aria-label={copy.work}>{projects.map((project) => <a key={project.slug} href={`#work-${project.slug}`}><span>{project.title}</span><span>{localized(project.category)}</span><span className="directory-plus" aria-hidden="true">+</span></a>)}</nav>
    </div>
    {projects.map((project) => <ProjectChapter key={project.slug} project={project} />)}
  </section>;
}
