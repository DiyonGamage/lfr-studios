"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import "./contact-overlay.css";

const WHATSAPP = "94779710622";
const WHATSAPP_TEXT = encodeURIComponent(
  "Hi LFR Studios — I'd like to book a free consultation about my business."
);
const WHATSAPP_HREF = `https://wa.me/${WHATSAPP}?text=${WHATSAPP_TEXT}`;

type Origin = { x: number; y: number } | null;

export function ContactOverlay({
  open,
  onClose,
  origin,
  fromScroll = false,
}: {
  open: boolean;
  onClose: () => void;
  origin: Origin;
  fromScroll?: boolean;
}) {
  const panel = useRef<HTMLElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    restoreFocus.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => closeButton.current?.focus(), 120);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panel.current) return;
      const nodes = Array.from(
        panel.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      restoreFocus.current?.focus();
    };
  }, [open, onClose]);

  const vars = {
    "--co-x": `${origin?.x ?? 0}px`,
    "--co-y": `${origin?.y ?? 0}px`,
  } as CSSProperties;

  return (
    <div className={`co${open ? " is-open" : ""}${fromScroll ? " from-scroll" : ""}`} style={vars} aria-hidden={!open}>
      <button
        className="co-backdrop"
        type="button"
        tabIndex={-1}
        aria-label="Close consultation panel"
        onClick={onClose}
      />
      <div className="co-stage">
        <section
          ref={panel}
          className="co-panel"
          role="dialog"
          aria-modal="true"
          aria-labelledby="co-title"
        >
          <div className="co-panel-inner">
            <header className="co-top">
              <a
                className="co-brand"
                href="#"
                onClick={(event) => {
                  event.preventDefault();
                  onClose();
                }}
              >
                <span className="co-dot" aria-hidden="true" />
                <span>Lfr</span>
                <b>Studios</b>
              </a>
              <span className="co-available">
                <i aria-hidden="true" />
                Available for new projects
              </span>
              <button
                ref={closeButton}
                className="co-close"
                type="button"
                aria-label="Close"
                onClick={onClose}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </header>

            <div className="co-visual" aria-hidden="true">
              <picture>
                <source srcSet="/images/lfr-robot-sitting.webp" type="image/webp" />
                <img
                  src="/images/lfr-robot-sitting.png"
                  alt=""
                  width={1672}
                  height={941}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                />
              </picture>
            </div>

            <div className="co-hero">
              <p className="co-kicker">Free consultation</p>
              <h2 id="co-title" className="co-title">
                <span>Let&apos;s talk about</span>
                <span className="co-title-accent">what you&apos;re building.</span>
              </h2>
              <p className="co-lede">
                Tell us about your business, what you need help with, and where you want to take
                it. The first conversation is free — and there is no pitch, no pressure, just
                clarity.
              </p>
              <div className="co-hero-actions">
                <a className="co-hero-wa" href={WHATSAPP_HREF} target="_blank" rel="noreferrer">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12.04 2a9.9 9.9 0 0 0-8.4 15.14L2 22l4.98-1.6A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 1 1-4.1 15.1l-.3-.18-2.9.94.94-2.83-.18-.3a8.1 8.1 0 0 1 6.54-12.73Zm-3.1 4.1c-.18 0-.47.07-.72.34-.25.27-.95.93-.95 2.26s.97 2.62 1.1 2.8c.14.18 1.88 3 4.62 4.1 2.27.9 2.73.72 3.22.68.5-.05 1.6-.66 1.83-1.3.23-.63.23-1.17.16-1.28-.06-.11-.24-.18-.5-.31-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.13-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.17-1.34-.8-.72-1.34-1.6-1.5-1.87-.16-.27-.02-.42.12-.55.12-.12.27-.32.4-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.13-.6-1.47-.83-2.01-.22-.53-.44-.46-.61-.47h-.52Z" />
                  </svg>
                  Start on WhatsApp
                </a>
                <span className="co-hero-note">First chat free · fastest reply</span>
              </div>
            </div>

            <div className="co-content">
              <div className="co-about">
                <span className="co-label">About LFR Studios</span>
                <p>
                  LFR Studios is an independent creative studio for businesses that refuse to blend
                  in. We build websites, edit films, design brands, ship apps and create motion
                  that makes people stop scrolling.
                </p>
                <p>
                  A normal website gives people information. Ours gives them a feeling: a
                  considered digital experience with award-winning motion graphics, cinematic
                  detail and a finish that feels unmistakably next level.
                </p>
              </div>

              <aside className="co-details">
                <div className="co-detail">
                  <span>What we do</span>
                  <p>Websites, video editing, apps, branding, motion and content.</p>
                </div>
                <div className="co-detail">
                  <span>First step</span>
                  <p>
                    A free consultation about your business, what you&apos;re launching and what
                    you need help with.
                  </p>
                </div>
                <div className="co-detail">
                  <span>WhatsApp</span>
                  <a href={WHATSAPP_HREF} target="_blank" rel="noreferrer">
                    +94 77 971 0622
                  </a>
                </div>
                <div className="co-actions">
                  <a className="co-wa" href={WHATSAPP_HREF} target="_blank" rel="noreferrer">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12.04 2a9.9 9.9 0 0 0-8.4 15.14L2 22l4.98-1.6A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 1 1-4.1 15.1l-.3-.18-2.9.94.94-2.83-.18-.3a8.1 8.1 0 0 1 6.54-12.73Zm-3.1 4.1c-.18 0-.47.07-.72.34-.25.27-.95.93-.95 2.26s.97 2.62 1.1 2.8c.14.18 1.88 3 4.62 4.1 2.27.9 2.73.72 3.22.68.5-.05 1.6-.66 1.83-1.3.23-.63.23-1.17.16-1.28-.06-.11-.24-.18-.5-.31-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.13-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.17-1.34-.8-.72-1.34-1.6-1.5-1.87-.16-.27-.02-.42.12-.55.12-.12.27-.32.4-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.13-.6-1.47-.83-2.01-.22-.53-.44-.46-.61-.47h-.52Z" />
                    </svg>
                    Book a free consultation
                  </a>
                  <a className="co-mail" href="mailto:diyondust@gmail.com">
                    diyondust@gmail.com
                  </a>
                </div>
              </aside>
            </div>

            <footer className="co-foot">
              <span>LFR Studios · Sri Lanka / worldwide</span>
              <span>First consultation free</span>
            </footer>
          </div>
        </section>
      </div>
    </div>
  );
}
