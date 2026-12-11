import { useLayoutEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { useExhibition } from "./copy";
import { DESKTOP, REDUCED, gsap } from "./motion";

const email = "belbaz.houssine@gmail.com";
export default function Contact() {
  const { t } = useTranslation();
  const { language, copy } = useExhibition();
  const root = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add({ desktop: DESKTOP, reduced: REDUCED }, ({ conditions }) => {
      if (!conditions?.desktop || conditions.reduced || !root.current) return;
      gsap.fromTo(root.current.querySelectorAll(".contact-title-line"), { xPercent: (i: number) => i ? -8 : 8 }, {
        xPercent: 0, ease: "power2.out",
        scrollTrigger: { trigger: root.current, start: "top 90%", end: "top 15%", scrub: 0.7 },
      });
    }, root);
    return () => media.revert();
  }, [language]);
  return <>
    <section id="contact" className="contact-exhibition page-padding" ref={root} aria-labelledby="contact-heading">
      <div className="contact-topline"><p>{copy.contact}</p><p>{t("hero.availability")}</p></div>
      <h2 id="contact-heading" className="contact-title">{copy.contactTitle.split("\n").map((line) => <span className="contact-title-line" key={line}>{line}</span>)}</h2>
      <div className="contact-layout grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-24">
        <div className="contact-conversation"><p>{copy.contactIntro}</p><a className="conversation-link" href={`mailto:${email}`}>{copy.contactCta}<span aria-hidden="true">+</span></a><a className="contact-email" href={`mailto:${email}`}><bdi>{email}</bdi></a></div>
        <div><dl className="contact-coordinates"><div><dt>{copy.telephone}</dt><dd><a href="tel:+212654840455"><bdi>+212 654 84 04 55</bdi></a></dd></div><div><dt>{copy.location}</dt><dd>{t("contact.location")}</dd></div></dl>
          <details className="contact-form-disclosure"><summary>{copy.write}<span aria-hidden="true">+</span></summary>
            <form action={`https://formsubmit.co/${email}`} method="POST" className="folio-contact-form" aria-label={copy.write}>
              <input type="hidden" name="_subject" value="Portfolio — Houssine Belbaz" /><input type="hidden" name="_captcha" value="false" /><input type="text" name="_honey" hidden tabIndex={-1} autoComplete="off" />
              <label><span>{t("contact.form.name")}</span><input name="name" autoComplete="name" required placeholder={t("contact.form.namePlaceholder")} /></label>
              <label><span>{t("contact.form.email")}</span><input type="email" name="email" autoComplete="email" required dir="ltr" placeholder={t("contact.form.emailPlaceholder")} /></label>
              <label><span>{t("contact.form.subject")}</span><input name="subject" required placeholder={t("contact.form.subjectPlaceholder")} /></label>
              <label><span>{t("contact.form.message")}</span><textarea name="message" rows={4} required placeholder={t("contact.form.messagePlaceholder")} /></label>
              <p className="form-privacy">{t("contact.form.privacy")}</p><button className="solid-action" type="submit">{t("contact.form.submit")}</button>
            </form>
          </details>
        </div>
      </div>
    </section>
    <footer className="folio-footer page-padding"><a href="#home" className="footer-signature">{t("hero.name")}</a><p>{copy.footer}</p><nav aria-label={t("ui.socialLinks")}><a href="https://github.com/Houssine-Bel" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/in/houssine-belbaz-0244052b8/" target="_blank" rel="noreferrer">LinkedIn</a><a href="#home">{copy.top}</a></nav><small>© {new Date().getFullYear()}</small></footer>
  </>;
}
