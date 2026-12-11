import { useLayoutEffect, useRef, type PropsWithChildren } from "react";
import Lenis from "lenis";
import { DESKTOP, EASE, REDUCED, gsap, ScrollTrigger } from "./motion";

export default function ScrollEngine({ children, locale }: PropsWithChildren<{ locale: string }>) {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!root.current) return;
    const media = gsap.matchMedia();
    let live = true;
    let refreshFrame = 0;
    media.add({ all: "(min-width: 0px)", desktop: DESKTOP, reduced: REDUCED }, ({ conditions }) => {
      const smooth = conditions?.desktop && !conditions.reduced;
      const lenis = smooth ? new Lenis({ autoRaf: false, smoothWheel: true, duration: 0.95, easing: (t: number) => 1 - Math.pow(1 - t, 4) }) : null;
      const tick = (seconds: number) => lenis?.raf(seconds * 1000);
      if (lenis) {
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
      }
      document.body.dataset.scrolling = conditions?.reduced ? "reduced" : smooth ? "cinematic" : "native";
      const anchor = (event: MouseEvent) => {
        if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
        if (!link?.hash || link.hash === "#") return;
        const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
        if (!target) return;
        event.preventDefault();
        const scene = ScrollTrigger.getById(target.id);
        const top = scene ? scene.start + (scene.end - scene.start) * 0.25 : Math.max(0, target.getBoundingClientRect().top + window.scrollY - 72);
        if (lenis) lenis.scrollTo(top, { duration: 1.1 });
        else window.scrollTo({ top, behavior: "auto" });
        if (target.id === "main-content") target.focus({ preventScroll: true });
        if (window.location.hash !== link.hash) history.pushState(null, "", link.hash);
      };
      const viewer = (event: Event) => {
        if ((event as CustomEvent<boolean>).detail) lenis?.stop();
        else lenis?.start();
      };
      document.addEventListener("click", anchor);
      window.addEventListener("exhibition:viewer", viewer);
      if (!conditions?.reduced) root.current?.querySelectorAll<HTMLElement>("[data-exhibit-reveal]").forEach((element) => {
        gsap.fromTo(element, { y: smooth ? 48 : 22 }, {
          y: 0, duration: smooth ? 1.1 : 0.65, ease: EASE,
          clearProps: "transform",
          scrollTrigger: { trigger: element, start: "top 94%", once: true },
        });
      });
      return () => {
        document.removeEventListener("click", anchor);
        window.removeEventListener("exhibition:viewer", viewer);
        if (lenis) { gsap.ticker.remove(tick); lenis.destroy(); }
      };
    }, root);
    const refresh = () => {
      if (!live || refreshFrame) return;
      refreshFrame = requestAnimationFrame(() => { refreshFrame = 0; if (live) ScrollTrigger.refresh(); });
    };
    document.fonts.ready.then(refresh);
    const images = [...root.current.querySelectorAll("img")];
    images.forEach((image) => image.addEventListener("load", refresh));
    const observer = new ResizeObserver(refresh);
    observer.observe(root.current);
    return () => {
      live = false;
      cancelAnimationFrame(refreshFrame);
      observer.disconnect();
      images.forEach((image) => image.removeEventListener("load", refresh));
      media.revert();
      delete document.body.dataset.scrolling;
    };
  }, [locale]);
  return <div className="exhibition" ref={root}>{children}</div>;
}
