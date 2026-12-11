import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useExhibition } from "./copy";
import type { ProjectShot } from "./projects";

type Props = { images: ProjectShot[]; title: string; initial?: number; close: () => void };

export default function MediaViewer({ images, title, initial = 0, close }: Props) {
  const { copy, localized } = useExhibition();
  const dialog = useRef<HTMLDialogElement>(null);
  const scroll = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(initial);
  const image = images[index] ?? images[0];
  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.dispatchEvent(new CustomEvent("exhibition:viewer", { detail: true }));
    element.showModal();
    return () => {
      element.close();
      document.body.style.overflow = overflow;
      window.dispatchEvent(new CustomEvent("exhibition:viewer", { detail: false }));
      if (previous?.isConnected) previous.focus({ preventScroll: true });
    };
  }, []);
  const move = (direction: number) => {
    setIndex((current) => (current + direction + images.length) % images.length);
    scroll.current?.scrollTo({ top: 0 });
  };
  return createPortal(<dialog className="media-viewer" ref={dialog} aria-label={title}
    onCancel={(event) => { event.preventDefault(); close(); }}
    onClick={(event) => { if (event.target === event.currentTarget) close(); }}
    onKeyDown={(event) => { if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); } if (event.key === "ArrowRight") { event.preventDefault(); move(1); } }}>
    <div className="viewer-inner">
      <div className="viewer-heading"><p>{title}<span>{localized(image.caption)}</span></p><button type="button" onClick={close} autoFocus>{copy.close}<span aria-hidden="true">×</span></button></div>
      <div className="viewer-image" data-lenis-prevent ref={scroll} tabIndex={0} role="region" aria-label={copy.gallery}>
        <img src={image.src} alt={`${title} — ${localized(image.caption)}`} width={image.width} height={image.height} className={image.long ? "is-long" : ""} decoding="async" />
      </div>
      <div className="viewer-bottom"><span>{image.demo ? copy.demo : localized(image.caption)}</span><div>{images.length > 1 && <button type="button" onClick={() => move(-1)}>{copy.previous}</button>}<span dir="ltr" aria-live="polite">{index + 1} / {images.length}</span>{images.length > 1 && <button type="button" onClick={() => move(1)}>{copy.next}</button>}</div></div>
    </div>
  </dialog>, document.body);
}
