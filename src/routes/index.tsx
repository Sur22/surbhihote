import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import heroBg from "@/assets/hero-section-background.png.asset.json";
import solaceTilted from "@/assets/techpack-monitor-screen.png.asset.json";
import solaceFull from "@/assets/techpack-monitor-mockup.webp.asset.json";
import affiliateDashboard from "@/assets/affiliate-dashboard-orders.webp.asset.json";
import atlasPhone from "@/assets/notification-banner-tilted.webp.asset.json";
import { SiteLayout } from "@/components/SiteLayout";
import { HeroParticleArt } from "@/components/HeroParticleArt";
import { Button } from "@/components/ui/button";
import { caseStudies } from "@/lib/case-studies";
import { useReveal } from "@/hooks/use-reveal";

/* The three facts the strip above the case studies spells out. */
const strip = [
  { figure: "8+", label: "years in product design" },
  { figure: "0 → 1 → Scale", label: "founding designer, B2B SaaS" },
  { figure: "MS CS", label: "ex-developer, speaks engineering, vibe coder" },
];

/* The capabilities the band under the strip lists as pills. */
const bring = [
  "End-to-end design",
  "AI workflows",
  "Systems and product thinking",
  "UX strategy",
  "Data and outcome driven design",
];




function CaseStudyArtwork({
  c,
  i,
  imageHeight,
}: {
  c: (typeof caseStudies)[number];
  i: number;
  imageHeight: string;
}) {
  /* One geometry shared by the frosted disc and the hollow ring behind it, so
     both circles stay the same size and sit in exactly the same place. */
  const compact = i !== 0;
  /* Restore each compact circle's established size and position. The card
     itself clips them, so nothing shows outside the card's own edge. */
  const compactScale = c.slug === "solace" ? 1.1178 : c.slug === "atlas" ? 0.8748 : 0.8;
  const drop = c.slug === "atlas" ? 52 : 0;
  const nudge = c.slug === "atlas" ? -3 : c.slug === "solace" ? 80 : 0;
  const discStyle = compact
    ? {
        left: `calc(50% + ${nudge}px)`,
        top: `calc(50% + ${drop}px)`,
        transform: `translate(-50%, -50%) scale(${compactScale})`,
        ...(c.slug === "solace" ? {
          /* 25px further left than the card's right edge, as the user asked. */
          left: "calc(100% - 25px)",
          /* 25px higher than the picture area's top edge, as the user asked. */
          top: "-25px",
          transform: `translate(-100%, 0) scale(${compactScale})`,
          transformOrigin: "top right",
        } : {}),
      }
    : {
        left: 0,
        /* The wide card's circle sits left of its picture column; 15px further
           left than the original -33.6px, as the user asked. */
        transform: "translate(-48.6px, -50%) scale(0.91)",
      };
  /* Below the md breakpoint all three cards share their established disc
     geometry; only the clipping changes, never the circle's size. */
  const mobileDisc = {
    left: "50%",
    top: `calc(50% + ${drop}px)`,
    transform: `translate(-50%, -50%) scale(${compact ? compactScale : 0.8})`,
    ...(c.slug === "solace" ? {
      top: "auto",
      /* The same 25px lift as the desktop disc. */
      bottom: "1px",
      transform: `translateX(-50%) scale(${compactScale})`,
      transformOrigin: "bottom center",
    } : {}),
  };
  const circles = (
    <>
      <div
        aria-hidden="true"
        className="study-glass-ring absolute top-1/2 aspect-square h-full md:hidden"
        style={mobileDisc}
      />
      <div
        aria-hidden="true"
        className={`study-glass-disc absolute top-1/2 aspect-square h-full overflow-hidden md:hidden${c.slug === "solace" ? " study-glass-disc--inner" : ""}`}
        style={mobileDisc}
      />
      <div
        aria-hidden="true"
        className="study-glass-ring absolute top-1/2 aspect-square h-full hidden md:block"
        style={discStyle}
      />
      <div
        aria-hidden="true"
        className={`study-glass-disc absolute top-1/2 aspect-square h-full overflow-hidden hidden md:block${c.slug === "solace" ? " study-glass-disc--inner" : ""}`}
        style={discStyle}
      />
    </>
  );
  return (
    <div className="relative h-full">
      {c.slug === "atlas" || c.slug === "solace" ? (
        /* Keep the established circle dimensions and let the discs extend past
           the picture area into the card; the card's own edge does the cutting. */
        <div aria-hidden="true" className="pointer-events-none absolute -inset-6 overflow-visible">
          <div className="absolute inset-6">{circles}</div>
        </div>
      ) : (
        circles
      )}


      {c.slug === "affiliate-platform-redesign" ? (
        /* The tint runs from the card's own edge while the mockup column starts
           one card-padding (48px) in, so the mockup sits ~12px right of the
           tint's middle line. Nudge it back by half that overlap so the mockup
           is centred inside the coloured area; translate keeps the column, the
           card height and the text side exactly where they are. */
        <div className={`relative z-10 flex ${imageHeight} items-center md:-translate-x-[11.7px]`}>
          <div className="w-full overflow-hidden rounded-[0.4875rem] border border-foreground/20 bg-card shadow-[0_20px_50px_-20px_color-mix(in_oklab,var(--foreground)_35%,transparent)] transition-transform duration-[1200ms] group-hover:scale-[1.02]">
            <img
              src={affiliateDashboard.url}
              alt={c.title}
              width={1920}
              height={1080}
              loading="lazy"
              decoding="async"
              className="block w-full h-auto"
            />
          </div>
        </div>
      ) : c.slug === "solace" ? (
        /* On phones the whole monitor shows, chin and stand included, floating
           in the middle of the tinted band: the band is the artwork box plus
           the 24px card padding above and below, so its middle line is the
           artwork box's own middle line — centring on that is centring on the
           colour. From the md breakpoint up the same full monitor is used,
           scaled so the screen keeps its size and the stand's base sits
           right on the band's lower edge. */
        <div className="relative z-10 h-full">
          <img
            src={solaceFull.url}
            alt={c.title}
            width={1460}
            height={1077}
            loading="lazy"
            decoding="async"
            className="absolute top-[calc(50%_-_2.9px)] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[103.5%] max-w-none h-auto object-contain transition-transform duration-[1200ms] group-hover:scale-[1.02] sm:w-[77.6%] md:hidden"
          />
          <img
            src={solaceFull.url}
            alt={c.title}
            width={1460}
            height={1077}
            loading="lazy"
            decoding="async"
            className={`absolute bottom-[-35.6px] left-1/2 -translate-x-1/2 w-[103.5%] max-w-none h-auto hidden md:block ${compact ? "md:h-[342px]" : ""} object-contain transition-transform duration-[1200ms] group-hover:scale-[1.02]`}
          />
        </div>
      ) : c.slug === "atlas" ? (
        /* Same anchor as the Tech Pack card: the phone is pinned by its lower
           edge to the edge of the tinted band (the artwork box's lower edge plus
           the 24px card padding), so it holds that line at every width — below
           the md breakpoint the picture takes its own aspect from the width,
           above it from the height. 349.8px filled the band top to bottom, so
           the picture sits at 297.3px (15% smaller) to leave air above it. */
        /* The supplied picture is 649x976 and the phone fills it from row 12 to
           row 962, so the whole device shows. The card's artwork band is only
           300px tall, so the phone is scaled to hold its previous on-screen
           height (the cut version showed 710 of the phone's 950 rows at a
           larger scale) and its lower edge now sits 45px above where the cut
           line used to be, leaving clear space above the text. Widths are the
           old ones times 722/976, the ratio that keeps that height. */
        <div className="relative z-10 h-full">
          <img
            src={atlasPhone.url}
            alt={c.title}
            width={649}
            height={976}
            loading="lazy"
            decoding="async"
            className={`study-card-phone-shadow absolute bottom-[-20px] md:bottom-[-41.5px] left-1/2 -translate-x-1/2 w-[75.48%] h-auto sm:w-[56.76%] sm:max-h-[335px] md:max-h-none ${compact ? "md:w-auto md:h-[359.2px]" : "md:h-[299px]"} object-contain transition-transform duration-[1200ms] group-hover:scale-[1.02]`}
          />
        </div>
      ) : (
        <div className="relative z-10 overflow-hidden rounded-[5%]">
          <img
            src={c.cover}
            alt={c.title}
            width={1400}
            height={1000}
            loading="lazy"
            decoding="async"
            className={`${imageHeight} ${compact ? "w-[85%] mx-auto sm:w-[64%] md:w-[85%]" : c.slug === "fjord" ? "w-[90%] mx-auto sm:w-[68%] md:w-[90%]" : "w-full"} transition-transform duration-[1200ms] group-hover:scale-[1.02] rounded-[5%] ${c.slug === "atlas2" ? "object-contain" : "object-cover"}`}
          />
        </div>
      )}
    </div>
  );
}

/* Homepage cards open the copy of their study where one exists; every other
   card opens its own study. */
const CARD_TARGET: Partial<Record<(typeof caseStudies)[number]["slug"], string>> = {
  solace: "solace2",
  "affiliate-platform-redesign": "affiliate2",
  atlas: "atlas2",
};

function CaseStudyItem({ c, i }: { c: (typeof caseStudies)[number]; i: number }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const wide = i === 0;
  return (
    <div
      ref={ref}
      style={{ transitionDelay: visible ? `${(i % 2) * 80}ms` : "0ms" }}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <Link
        to="/work/$slug"
        params={{ slug: CARD_TARGET[c.slug] ?? c.slug }}
        className={`group relative overflow-hidden rounded-[var(--radius-xl)] study-card-surface study-card-shadow ${
          wide
            ? "block study-card-outline-mobile md:grid md:grid-cols-12 md:gap-12 md:items-center md:p-12"
            : "study-card-outline block h-full"
        }`}
      >
        {/* <div className="study-card-glass__backdrop" /> */}
        {/* <div className="study-card-glass__veil" /> */}
        {!wide || c.slug === "affiliate-platform-redesign" ? (
          /* Each visible card wears one tint behind its entire contents. The
             wide Affiliate card fades left to right; the two compact cards
             fade from the top edge to clear at the bottom. */
          <div
            aria-hidden="true"
            className={`study-card-tint absolute inset-0 z-0 rounded-[var(--radius-xl)] ${!wide ? "study-card-tint--vertical" : ""}`}
          />
        ) : (
          /* Any other wide card keeps the tint on its artwork side only. */
          <div
            aria-hidden="true"
            className="study-card-panel absolute inset-y-0 left-0 z-0 hidden w-[58%] md:block"
          />
        )}
        <div
          className={`relative z-10 study-card-panel p-6 ${
            wide ? "md:col-span-7 study-card-panel--wide md:p-0" : ""
          } ${!wide || c.slug === "affiliate-platform-redesign" ? "study-card-panel--clear" : ""} ${c.slug === "solace" ? "md:mb-4" : ""}`}
        >
          <div className={`relative h-[300px] ${wide ? "md:h-auto" : ""}`}>
            <CaseStudyArtwork
              c={c}
              i={i}
              imageHeight={wide ? "h-[280px] sm:h-[210px] md:h-[400px]" : "h-[280px] sm:h-[210px] md:h-[280px]"}
            />
          </div>
        </div>
        <div className={`relative z-10 p-8 ${wide ? "md:col-span-5 md:p-0" : ""}`}>
          <div className="mb-4">
            <span className="eyebrow">{c.tags.join(" · ")}</span>
          </div>
          <h3
            className={`h3 mb-4 ${
              wide
                ? "whitespace-nowrap md:whitespace-pre-line"
                : "study-card-title"
            }`}
          >
            {c.cardTitle ?? c.title}
          </h3>
          <p className="text-lg leading-relaxed text-foreground/85">
            {c.cardSubtitle ?? c.subtitle}
          </p>
          {c.slug === "affiliate-platform-redesign" ? (
            /* Three headline numbers under the description: the value wears the
               site's serif in the theme's clay blue, the label sits under it in
               the body sans. Scoped to this card alone so no other study picks
               it up. */
            <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
              {[
                ["92%", "task success"],
                ["2×", "faster load"],
                ["$0", "business lost after launch"],
              ].map(([value, label]) => (
                <div key={value}>
                  <div className="study-stat">{value}</div>
                  <div className="mt-1 text-xs leading-snug text-foreground/85 sm:text-sm">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          ) : null}
          {c.slug === "solace" || c.slug === "atlas" ? (
            /* Two headline numbers under the description, wearing the same
               treatment as the Affiliate card's row: serif value in the theme's
               clay blue, label under it in the body sans. Scoped to these two
               cards only, with their own copy. */
            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
              {(c.slug === "solace"
                ? [
                    ["↓64%", "calculation errors"],
                    ["↓32%", "time on task"],
                  ]
                : [
                    ["68% → 7%", "irrelevant notifications"],
                    ["↓84%", "missed alerts"],
                  ]
              ).map(([value, label]) => (
                <div key={value}>
                  <div className="study-stat whitespace-nowrap">{value}</div>
                  <div className="mt-1 text-xs leading-snug text-foreground/85 sm:text-sm">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          ) : null}

          <p className="mt-[33.6px] inline-flex items-center gap-2 text-sm border-b border-foreground/40 group-hover:border-foreground group-hover:font-bold pb-0.5">
            Read the case study
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </p>
        </div>
      </Link>
    </div>
  );
}



export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Surbhi Hote | Lead Product Designer" },
      { name: "description", content: "Lead Product Designer with 8+ years designing and scaling complex B2B, SaaS, and enterprise products across web and mobile. Selected case studies in end-to-end, human-centered design." },
      { property: "og:title", content: "Surbhi Hote | Lead Product Designer" },
      { property: "og:description", content: "Lead Product Designer with 8+ years designing and scaling complex B2B, SaaS, and enterprise products across web and mobile. Selected case studies in end-to-end, human-centered design." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://surbhihote.com/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Surbhi Hote | Lead Product Designer" },
      { name: "twitter:description", content: "Lead Product Designer with 8+ years designing and scaling complex B2B, SaaS, and enterprise products across web and mobile. Selected case studies in end-to-end, human-centered design." },
    ],
    links: [
      { rel: "canonical", href: "https://surbhihote.com/" },
      {
        rel: "preload",
        as: "font",
        href: "/fonts/crimson-text-latin-400-normal.woff2",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Surbhi Hote",
          url: "https://surbhihote.com",
          jobTitle: "Lead Product Designer",
          description:
            "Product designer with 8+ years designing and scaling complex B2B, SaaS, and enterprise products across web and mobile.",
          sameAs: ["https://www.linkedin.com/in/surbhihote/"],
          knowsAbout: [
            "Product Design",
            "UX Design",
            "Enterprise SaaS",
            "B2B Software",
            "Design Systems",
            "User Research",
            "Human-Centered Design",
          ],
}),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Surbhi Hote",
          url: "https://surbhihote.com",
        }),
      },
    ],
  }),
  component: IndexPage,
});

/** Tracks where the theme switch ends on the right, as an inset from the
 *  hero section's right edge, so the artwork is pinned to that same line.
 *  On phones and tablets the theme switch lives in the hidden menu, so there
 *  the artwork goes all the way into the section's right corner (inset 0). */
function useHeroArtRight(copyRef: { current: HTMLParagraphElement | null }) {
  const [inset, setInset] = useState<number | null>(null);

  useEffect(() => {
    const el = copyRef.current;
    const section = el?.closest("section");
    if (!el || !section) return;

    const measure = () => {
      /* Phones and tablets: hug the section's own right edge. */
      if (window.innerWidth < 1024) {
        setInset(0);
        return;
      }
      const toggle = document.querySelector<HTMLElement>(
        'header button[aria-label="Toggle theme"]'
      );
      let targetRight: number;
      if (toggle && toggle.getBoundingClientRect().width > 0) {
        targetRight = toggle.getBoundingClientRect().right;
      } else {
        const range = document.createRange();
        range.selectNodeContents(el);
        const rects = Array.from(range.getClientRects()).filter((r) => r.width > 1);
        if (!rects.length) return;
        targetRight = Math.max(...rects.map((r) => r.right));
      }
      setInset(Math.max(0, Math.round(section.getBoundingClientRect().right - targetRight)));
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    ro.observe(section);
    window.addEventListener("resize", measure);
    document.fonts.ready.then(measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [copyRef]);

  return inset;
}

/** Gives the hero artwork three calm motions: a slight tilt toward the
 *  cursor, a small drift away from it (parallax), and a slow idle float so
 *  it breathes even when the mouse is still. Desktop pointers only, and off
 *  entirely when the visitor prefers reduced motion. */
function useHeroArtTilt(artRef: { current: HTMLDivElement | null }) {
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || calm) return;

    const MAX_TILT = 3; // degrees
    const MAX_DRIFT = 12; // px, opposite the cursor
    const FLOAT_AMPLITUDE = 8; // px
    const FLOAT_PERIOD = 6000; // ms per breath
    let targetTiltX = 0;
    let targetTiltY = 0;
    let targetDriftX = 0;
    let targetDriftY = 0;
    let tiltX = 0;
    let tiltY = 0;
    let driftX = 0;
    let driftY = 0;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetTiltY = nx * MAX_TILT;
      targetTiltX = -ny * MAX_TILT;
      targetDriftX = -nx * MAX_DRIFT;
      targetDriftY = -ny * MAX_DRIFT;
    };

    const tick = (now: number) => {
      /* Ease toward the cursor so the motion glides instead of snapping. */
      tiltX += (targetTiltX - tiltX) * 0.06;
      tiltY += (targetTiltY - tiltY) * 0.06;
      driftX += (targetDriftX - driftX) * 0.06;
      driftY += (targetDriftY - driftY) * 0.06;
      const bob = Math.sin((now / FLOAT_PERIOD) * Math.PI * 2) * FLOAT_AMPLITUDE;
      const el = artRef.current;
      if (el) {
        el.style.transform =
          `perspective(1200px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) ` +
          `translate(${driftX.toFixed(1)}px, ${(driftY + bob).toFixed(1)}px) scale(0.35)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [artRef]);
}

function IndexPage() {
  const heroCopyRef = useRef<HTMLParagraphElement>(null);
  const heroArtRef = useRef<HTMLDivElement>(null);
  const artRightInset = useHeroArtRight(heroCopyRef);
  useHeroArtTilt(heroArtRef);
  /* The artwork becomes interactive particles after mount; visitors who
     prefer reduced motion keep the plain picture. */
  const [heroParticles, setHeroParticles] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setHeroParticles(true);
    }
  }, []);

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative mx-auto max-w-[1400px] pt-0 md:pt-4 pb-24 min-h-screen flex flex-col justify-center overflow-hidden">
        {/* The artwork's right edge tracks the theme switch in the nav. */}
        <div
          ref={heroArtRef}
          className={`pointer-events-none absolute inset-y-0 left-0 transition-opacity duration-500 ${
            artRightInset === null ? "opacity-0" : "opacity-100"
          }`}
          style={{
            transform: "scale(0.35)",
            transformOrigin: "bottom right",
            right: artRightInset === null ? 0 : `${artRightInset}px`,
          }}
        >
          {heroParticles ? (
            <HeroParticleArt src={heroBg.url} />
          ) : (
            <div
              className="absolute inset-0 bg-contain bg-right-bottom bg-no-repeat"
              style={{ backgroundImage: `url(${heroBg.url})` }}
            />
          )}
        </div>
        <div className="mx-auto max-w-[1100px] px-6 md:px-10">
          <div className="font-serif md:text-5xl text-6xl">
            <p className="eyebrow hero-eyebrow mt-5 md:mt-0 mb-4">DEVELOPER → DESIGNER · END TO END · 0 → 1 → SCALE</p>
            <h1 className="font-serif text-[72px] leading-[1.1]">
              Hi, I'm <em className="text-accent">Surbhi</em>.
            </h1>
            <p
              ref={heroCopyRef}
              className="h3 hero-bio mt-4 text-foreground/80"
            >
              Senior product designer with 8+ years of experience simplifying complex, data-heavy B2B SaaS and enterprise platforms. I combine systems thinking with user insights to design scalable, data-driven solutions.
            </p>
            <p className="mt-6 font-sans text-lg leading-relaxed max-w-4xl text-foreground/85">{"\n"}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
            {/* The hero's primary button, hidden on request — kept here so a
                restore is just removing this comment.
              <Button asChild size="lg">
                <a href="#case-studies">
                  View Case Studies
                </a>
              </Button>
            */}
              <Button asChild variant="outline" size="lg">
                <a href="#case-studies">
                  Explore My Work
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

{/*
      <div className="rule mx-auto max-w-[1100px] px-6 md:px-10" />
*/}

      {/* Bring label: heads the strip; its pills sit below the strip. */}
{/*
      <div className="mx-auto max-w-[1100px] px-6 md:px-10 pt-10 md:pt-12">
        <p className="eyebrow font-semibold">What I bring</p>
      </div>
*/}

      {/* Strip: three facts about the practice, on the page's own paper. */}
{/*
      <section className="strip pt-12 pb-2 md:pt-14 md:pb-2">
        <div className="mx-auto grid max-w-[1100px] gap-8 px-6 md:grid-cols-3 md:gap-12 md:px-10">
          {strip.map((s) => (
            <div key={s.label}>
              <p className="strip-figure font-serif">{s.figure}</p>
              <p className="mt-2 text-sm text-foreground/70">{s.label}</p>
            </div>
          ))}
        </div>
      </section>
*/}

      {/* Bring pills: the label heads the strip above, only pills sit here. */}
{/*
      <section className="bring pt-5 pb-10 md:pt-9 md:pb-12">
        <ul className="mx-auto flex max-w-[1100px] flex-wrap items-center gap-3 px-6 md:px-10">
          {bring.map((b) => (
            <li
              key={b}
              className="rounded-full border border-border px-5 py-2.5 text-sm text-foreground"
            >
              {b}
            </li>
          ))}
        </ul>
      </section>
*/}

      <div className="rule mx-auto max-w-[1100px] px-6 md:px-10" />


      {/* Selected work */}
      <section id="case-studies" className="mx-auto max-w-[1100px] px-6 md:px-10 py-20 scroll-mt-20">
        <div className="mb-12">
          <p className="eyebrow mb-4">Selected Work</p>
          <h2 className="font-serif" style={{ fontSize: '62px' }}>Case Studies</h2>
        </div>

        <div className="grid gap-8">
          {caseStudies.filter((c) => !c.hidden).map((c, i) =>
            i === 0 ? <CaseStudyItem key={c.slug} c={c} i={i} /> : null
          )}
          <div className="grid auto-rows-fr gap-8 md:grid-cols-2">
            {caseStudies.filter((c) => !c.hidden).slice(1).map((c, idx) => (
              <CaseStudyItem key={c.slug} c={c} i={idx + 1} />
            ))}
          </div>
        </div>

        {/* More Projects is retained for later use but intentionally hidden. */}
        <div className="mt-10" hidden>
          <h3 className="h3 mb-5">More Projects</h3>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <Link to="/work/$slug" params={{ slug: "fjord" }} className="text-sm text-muted-foreground underline underline-offset-4 decoration-foreground/30 hover:text-foreground hover:decoration-foreground transition-colors">
            Audience Builder
          </Link>
          <Link to="/work/grid-mobile-archive" className="text-sm text-muted-foreground underline underline-offset-4 decoration-foreground/30 hover:text-foreground hover:decoration-foreground transition-colors">
            Redesign Product Page (archive)
          </Link>
          </div>
        </div>

        {/* Project links are retained for later use but intentionally hidden. */}
        <div hidden>
          <h3 className="h3 mb-5">Project links</h3>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <Link to="/work/fjord3" className="text-sm text-muted-foreground underline underline-offset-4 decoration-foreground/30 hover:text-foreground hover:decoration-foreground transition-colors">
            Affiliates Website Redesign (older copy)
          </Link>
          <Link to="/process" className="text-sm text-muted-foreground underline underline-offset-4 decoration-foreground/30 hover:text-foreground hover:decoration-foreground transition-colors">
            Design Process
          </Link>
          <Link to="/work/affiliate2" className="text-sm text-muted-foreground underline underline-offset-4 decoration-foreground/30 hover:text-foreground hover:decoration-foreground transition-colors">
            Affiliate Portal Redesign (current)
          </Link>
          <Link to="/work/$slug" params={{ slug: "affiliate-platform-redesign" }} className="text-sm text-muted-foreground underline underline-offset-4 decoration-foreground/30 hover:text-foreground hover:decoration-foreground transition-colors">
            Affiliate Portal Redesign (original)
          </Link>
          <Link to="/work/solace2" className="text-sm text-muted-foreground underline underline-offset-4 decoration-foreground/30 hover:text-foreground hover:decoration-foreground transition-colors">
            Tech Pack Tool (current)
          </Link>
          <Link to="/work/$slug" params={{ slug: "solace" }} className="text-sm text-muted-foreground underline underline-offset-4 decoration-foreground/30 hover:text-foreground hover:decoration-foreground transition-colors">
            Tech Pack Tool (original)
          </Link>
          <Link to="/work/atlas2" className="text-sm text-muted-foreground underline underline-offset-4 decoration-foreground/30 hover:text-foreground hover:decoration-foreground transition-colors">
            Notifications Management — Suuchi mobile (current)
          </Link>
          <Link to="/work/$slug" params={{ slug: "atlas" }} className="text-sm text-muted-foreground underline underline-offset-4 decoration-foreground/30 hover:text-foreground hover:decoration-foreground transition-colors">
            Notifications Management — Suuchi mobile (original)
          </Link>
          </div>
        </div>

      </section>

      {/* Closing contact band — left-aligned, with the two ways in, wearing the
          same buttons as the rest of the site. */}
      <section className="cta-band py-20 md:py-24">
        <div className="mx-auto max-w-[1100px] px-6 md:px-10">
          <h2 className="font-serif text-[32px] leading-[1.18] md:text-[54px]">
            Have a complex product
            <br className="hidden md:block" />
            {" "}that needs to feel <em className="text-accent">simple</em>?
          </h2>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <a href="mailto:surbhihote@gmail.com">surbhihote@gmail.com</a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a
                href="https://www.linkedin.com/in/surbhihote/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </Button>
          </div>
        </div>
      </section>

    </SiteLayout>
  );
}
