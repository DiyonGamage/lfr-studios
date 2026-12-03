"use client";

import { useCallback, useEffect, useState, type MouseEvent } from "react";
import { SITE, type Site as SiteData } from "@/data/site";
import { FONTS } from "@/data/fonts";
import { PendulumHero } from "@/components/PendulumHero";
import { DemoTools } from "@/components/DemoTools";
import { ContactOverlay } from "@/components/ContactOverlay";
import "@/components/hero-robot.css";

/** The page: a header over the swinging hero. Your words and colours are in src/data/site.ts. */
export function Site() {
  const [site, setSite] = useState<SiteData>(SITE);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactFromScroll, setContactFromScroll] = useState(false);
  const [contactOrigin, setContactOrigin] = useState<{ x: number; y: number } | null>(null);
  const openContact = useCallback((event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const rect = event.currentTarget.getBoundingClientRect();
    setContactOrigin({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
    setContactFromScroll(false);
    setContactOpen(true);
  }, []);
  const openContactFromScroll = useCallback(() => {
    setContactOrigin({ x: window.innerWidth / 2, y: 0 });
    setContactFromScroll(true);
    setContactOpen(true);
  }, []);
  const closeContact = useCallback(() => setContactOpen(false), []);

  useEffect(() => {
    const page = document.querySelector(".page");
    const hero = document.querySelector(".pd");
    if (!page || !hero) return;
    let revealTimer = 0;
    let revealed = false;
    let observer: MutationObserver | null = null;
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      page.classList.add("intro-go");
    };
    const ready = () => {
      if (!hero.classList.contains("pd-on") && !hero.classList.contains("pd-still")) return false;
      window.clearTimeout(revealTimer);
      revealTimer = window.setTimeout(reveal, 180);
      return true;
    };
    if (!ready()) {
      observer = new MutationObserver(() => {
        if (ready()) observer?.disconnect();
      });
      observer.observe(hero, { attributes: true, attributeFilter: ["class"] });
    }
    const fallback = window.setTimeout(reveal, 2400);
    return () => {
      observer?.disconnect();
      window.clearTimeout(revealTimer);
      window.clearTimeout(fallback);
    };
  }, []);

  useEffect(() => {
    if (contactOpen) return;
    let touchY = 0;
    const ignore = (target: EventTarget | null) =>
      target instanceof Element && !!target.closest(".edit, .demos, .co");

    const onWheel = (event: WheelEvent) => {
      if (event.deltaY <= 8 || ignore(event.target)) return;
      event.preventDefault();
      openContactFromScroll();
    };
    const onTouchStart = (event: TouchEvent) => {
      touchY = event.touches[0]?.clientY ?? 0;
    };
    const onTouchMove = (event: TouchEvent) => {
      const y = event.touches[0]?.clientY ?? touchY;
      if (touchY - y < 24 || ignore(event.target)) return;
      if (event.cancelable) event.preventDefault();
      openContactFromScroll();
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, [contactOpen, openContactFromScroll]);
  const { brand, brandSub, cta, tagline, link, font, questions, answer, answerLink, colors, wipe, speed, tileScale, letters, logo, uppercase } = site;
  const hero = { questions, answer, answerLink, colors, wipe, speed, tileScale, letters, logo, uppercase };

  const c = hero.colors;
  // the header takes the hero's colours
  const vars = { "--bg": c.bg, "--ink": c.ink, "--paper": c.paper, "--tile": c.tile, "--pd-font": FONTS[font].css } as React.CSSProperties;

  return (
    <div className={`page${hero.wipe ? " wipe-on" : ""}`} style={vars}>
      <div className="intro" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <header className="top">
        <a className="mark" href="#">
          <span className="dot" aria-hidden="true" />
          <span>{brand}</span>
          {brandSub ? <b>{brandSub}</b> : null}
        </a>
        <a
          className="talk"
          href={cta.href}
          aria-haspopup="dialog"
          aria-expanded={contactOpen}
          onClick={openContact}
        >
          <span className="talk-dot" aria-hidden="true" />
          {cta.label}
          <span className="talk-arrow" aria-hidden="true">↗</span>
        </a>
      </header>
      <main>
        <PendulumHero
          {...hero}
          font={FONTS[font].css}
          tracking={FONTS[font].track}
          media={
            <picture>
              <source srcSet="/images/lfr-robot.webp" type="image/webp" />
              <img
                className="pd-robot"
                src="/images/lfr-robot.png"
                alt="LFR Studios robot waving"
                width={1536}
                height={1024}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                draggable={false}
              />
            </picture>
          }
        >
          <span className="tagline">{tagline}</span>
          <a className="site-link" href={link.href}>{link.label}</a>
        </PendulumHero>
      </main>
      {/* only on the hosted demo: try it for other businesses, and change everything live */}
      <DemoTools site={site} setSite={setSite} />
      <ContactOverlay
        open={contactOpen}
        onClose={closeContact}
        origin={contactOrigin}
        fromScroll={contactFromScroll}
      />
    </div>
  );
}
