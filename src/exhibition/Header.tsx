import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useExhibition, type Language } from "./copy";

type Props = { changeLanguage: (language: Language) => void };

export default function Header({ changeLanguage }: Props) {
  const { t } = useTranslation();
  const { language, copy } = useExhibition();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); toggle.current?.focus(); }
    };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [open]);
  const links = [["work", copy.work], ["about", copy.about], ["contact", copy.contact]];
  return <header className="folio-header">
    <a href="#main-content" className="skip-link">{copy.skip}</a>
    <a className="folio-brand" href="#home" aria-label={t("hero.name")} onClick={() => setOpen(false)}>
      <span className="brand-glyph" aria-hidden="true">h<span>b</span></span>
      <span className="brand-name">{t("hero.name")}</span>
    </a>
    <nav className="desktop-navigation" aria-label={t("ui.navigation")}>
      {links.map(([id, label]) => <a key={id} href={`#${id}`}><span>{label}</span></a>)}
    </nav>
    <div className="header-controls">
      <label className="language-select"><span className="sr-only">{copy.language}</span>
        <select value={language} onChange={(event) => { setOpen(false); changeLanguage(event.target.value as Language); }}>
          <option value="fr">FR</option><option value="en">EN</option><option value="de">DE</option><option value="ar">AR</option>
        </select>
        <svg viewBox="0 0 12 8" aria-hidden="true"><path d="m1 1 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
      </label>
      <button className="menu-toggle" type="button" ref={toggle} aria-expanded={open} aria-controls="folio-menu" onClick={() => setOpen(!open)}>{open ? copy.close : copy.menu}<span aria-hidden="true">{open ? "−" : "+"}</span></button>
    </div>
    <nav id="folio-menu" className="mobile-navigation" hidden={!open} aria-label={t("ui.mobileNavigation")}>
      {links.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
    </nav>
  </header>;
}
