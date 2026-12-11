import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger };
export const EASE = "expo.out";
export const DESKTOP = "(min-width: 1100px) and (min-height: 700px) and (hover: hover) and (pointer: fine)";
export const REDUCED = "(prefers-reduced-motion: reduce)";
