import type { PendulumOptions } from "@/lib/pendulum/engine";
import type { FontKey } from "@/data/fonts";

/**
 * Your hero. Change the words, links and colours here; everything on the page follows.
 *
 * questions: each one can link somewhere while it's showing (a page, a product, a booking form).
 *            Keep them short: two to four words fit best.
 * answer:    what the cord turns every question into. answerLink is where the headline goes then.
 * colors:    bg = the page, ink = the question, paper = the answer, tile = the tile,
 *            bg2 = the second background the cord reveals when wipe is true.
 * letters / logo: the tile shows your logo (a square PNG or SVG with a see-through background,
 *            put it in public/) or up to three letters. With neither, a simple orbit mark.
 */
export type Site = PendulumOptions & {
  title: string;
  description: string;
  brand: string;
  brandSub: string;
  cta: { label: string; href: string };
  tagline: string;
  link: { label: string; href: string };
  font: FontKey;
};

const wa = (text: string) => `https://wa.me/94779710622?text=${encodeURIComponent(text)}`;
const hello = "Hi LFR Studios — I'd like to start a free consultation.";

export const SITE: Site = {
  title: "LFR Studios — Need something? We got you.",
  description: "LFR Studios is an independent creative studio for websites, video editing, apps, branding and motion. Need something? We got you.",

  brand: "Lfr",
  brandSub: "Studios",
  cta: { label: "Start free", href: wa(hello) },

  questions: [
    { text: "Need a website?", link: wa("Hi LFR Studios — I need a website.") },
    { text: "Need a video edited?", link: wa("Hi LFR Studios — I need a video edited.") },
    { text: "Need an app?", link: wa("Hi LFR Studios — I need an app.") },
    { text: "Need a brand?", link: wa("Hi LFR Studios — I need help with branding.") },
    { text: "Need motion?", link: wa("Hi LFR Studios — I need motion graphics.") },
    { text: "Need content?", link: wa("Hi LFR Studios — I need content.") },
  ],
  answer: "We got you.",
  answerLink: wa(hello),

  tagline: "Content:Design:Applications",
  link: { label: "lfrstudios.pages.dev", href: "https://lfrstudios.pages.dev" },

  colors: { bg: "#c6ff3d", ink: "#4a6300", paper: "#0f1400", tile: "#0f1400", bg2: "#0f1400" },
  wipe: true,
  font: "archivo",
  uppercase: true,
  letters: "LFR",
  logo: "",
  speed: 1,
  tileScale: 1,
};
