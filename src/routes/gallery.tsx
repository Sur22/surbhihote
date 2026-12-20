import { cn } from "@/lib/utils";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  CarouselDots,
  type CarouselApi,
} from "@/components/ui/carousel";
import * as React from "react";
import galleryHero from "@/assets/gallery-arches.png.asset.json";
import travelAiBg from "@/assets/travel-ai-bg.png.asset.json";
import g5 from "@/assets/gallery-5.png.asset.json";

import g6 from "@/assets/containers-insight-mockup.png.asset.json";
import gsnMockup from "@/assets/Gsn_suuchi_mockup.png.asset.json";
import ampBg from "@/assets/amp-mockup-bg.png.asset.json";
import gridBg from "@/assets/grid-mockup-bg.png.asset.json";
import dataViz1 from "@/assets/data-viz-1.png.asset.json";
import dataViz2 from "@/assets/data-viz-2.png.asset.json";
import dataViz3 from "@/assets/data-viz-3-new.png.asset.json";
import dataViz4 from "@/assets/data-viz-4.png.asset.json";
import audienceBuilderMockup from "@/assets/audience-builder-mockup.png.asset.json";
import productBefore from "@/assets/product-before.png.asset.json";
import productAfter from "@/assets/product-after.png.asset.json";
import gsnListView from "@/assets/gsn_list_view.png.asset.json";
import creatorHubDashboard from "@/assets/creator-hub-dashboard-v2.png.asset.json";
import creatorHubDashboardMockup from "@/assets/creator-hub-dashboard-mockup-v4.png.asset.json";
import creatorHubCreateDraftsInsights from "@/assets/creator-hub-create-drafts-insights-updated.png.asset.json";
import creatorHubAnalytics1 from "@/assets/creator-hub-analytics-v2.png.asset.json";
import creatorHubCreatePostNew from "@/assets/creator-hub-create-post-v2.png.asset.json";
import creatorHubGradientBg from "@/assets/creator-hub-gradient-bg.png.asset.json";
import creatorHubDottedRibbon from "@/assets/creator-hub-dotted-ribbon.png.asset.json";
import voyagerFrostedGrid from "@/assets/voyager-frosted-square-grid.png.asset.json";
import voyagerWelcome from "@/assets/voyager-welcome.png.asset.json";
import voyagerWelcomeMockup from "@/assets/voyager-welcome-mockup.png.asset.json";
import voyagerChat from "@/assets/voyager-chat-sharp.png.asset.json";
import voyagerItinerary from "@/assets/voyager-itinerary.png.asset.json";
import voyagerItinerary2 from "@/assets/voyager-itinerary-2-sharp.png.asset.json";
import voyagerMap from "@/assets/voyager-map.png.asset.json";
import voyagerMap2 from "@/assets/voyager-map-2.png.asset.json";
import voyagerMap3 from "@/assets/voyager-map-3.png.asset.json";
import overlay from "@/assets/overlay.png.asset.json";
import gridMobileApp from "@/assets/grid-mobile-app.webp.asset.json";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery | Surbhi Hote" },
      { name: "description", content: "A visual collection of product design work by Surbhi Hote, Lead Product Designer, spanning enterprise platforms, dashboards, and B2B tools." },
      { property: "og:title", content: "Gallery | Surbhi Hote" },
      { property: "og:description", content: "A visual collection of product design work by Surbhi Hote, Lead Product Designer, spanning enterprise platforms, dashboards, and B2B tools." },
      { name: "twitter:title", content: "Gallery | Surbhi Hote" },
      { name: "twitter:description", content: "A visual collection of product design work by Surbhi Hote, Lead Product Designer, spanning enterprise platforms, dashboards, and B2B tools." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://surbhihote.com/gallery" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://surbhihote.com/gallery" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Gallery | Surbhi Hote",
          description: "A visual collection of product design work by Surbhi Hote, Lead Product Designer, spanning enterprise platforms, dashboards, and B2B tools.",
          url: "https://surbhihote.com/gallery",
          author: { "@type": "Person", name: "Surbhi Hote", url: "https://surbhihote.com" },
        }),
      },
    ],
  }),

  component: GalleryPage,
});

const items = [
  {
    images: [
      { src: creatorHubDashboardMockup.url, alt: "Creator Hub — Dashboard Mockup" },
      { src: creatorHubCreateDraftsInsights.url, alt: "Creator Hub — Create, Drafts, AI Insights" },
      { src: creatorHubDashboard.url, alt: "Creator Hub — Dashboard" },
      { src: creatorHubCreatePostNew.url, alt: "Creator Hub — Create Post" },
      { src: creatorHubAnalytics1.url, alt: "Creator Hub — Analytics" },
    ],
    title: "Creator Hub",
    tags: ["CAPSTONE PROJECT", "MIT", "CONCEPT", "AI", "ML\u00a0", "2026"],
    body: "I recently completed a certification of 'Designing and Building AI Products and Services' by MIT XPRO. The  capstone project I worked on was designing a platform to post across all the social media channels at once.",
  },
  {
    images: [
      { src: voyagerWelcomeMockup.url, alt: "Voyager — Banner mockup" },
      { src: voyagerWelcome.url, alt: "Voyager — Welcome" },
      { src: voyagerChat.url, alt: "Voyager — Conversational AI" },
      { src: voyagerItinerary2.url, alt: "Voyager — Itinerary" },
      { src: voyagerMap3.url, alt: "Voyager — Map View" },
    ],
    title: "Voyager - AI Travel Assistant",
    tags: ["AI TRAVEL TOOL", "CONCEPT", "AI FOR UX", "DESIGNLAB 2026"],
    body: "Integrating AI in UX workflow is a must. Using AI as a companion to speed up the workflow and the end result.This project is executed end to end by using AI tools.\u00a0",
  },
  {
    images: [
      { src: dataViz1.url, alt: "Data Visualization — mockup 1" },
      { src: dataViz2.url, alt: "Data Visualization — mockup 2" },
      { src: dataViz3.url, alt: "Data Visualization — mockup 3" },
      { src: dataViz4.url, alt: "Data Visualization — mockup 4" },
    ],
    title: "Data Visualization",
    tags: ["AMPERSAND", "AD TECH", "ANALYTICS", "2021-2026\u00a0"],
    body: "For enterprise clients the most important part is to see how their campaigns\u00a0 performed and the outcome of the money they spent.\u00a0",
  },
  {
    images: [
      { src: audienceBuilderMockup.url, alt: "Audience Builder — custom audience segments" },
    ],
    title: "Audience Builder",
    tags: ["AMPERSAND", "AD-TECH", "ADVERTISING", "ENTERPRISE", "2021-2026\u00a0"],
    body: "Audience Building Tool to Create Custom Audience Segments",
  },
  {
    images: [
      { src: gsnMockup.url, alt: "GSN Marketplace — Suuchi mockup" },
      { src: gsnListView.url, alt: "GSN Marketplace — list view" },
    ],
    title: "GSN Marketplace - A white label e-com for clients  ",
    tags: ["SUUCHI", "B2B", "E-COMMERCE", "MARKETPLACE", "2021"],
    body: "GSN (Global Sourcing Network) Marketplace - Was a market place where the network of factories offering a ready product for clients to pick and add their brand label and ready to hit the stores.",
  },
  {
    images: [
      { src: g5.url, alt: "Dashboard- PLM & ERP" },
    ],
    title: "Dashboard",
    tags: ["SUUCHI", "DASHBOARD", "PLM", "SUPPLY CHAIN\u00a0 · 2018-2021"],
    body: "An exploration of information density for an internal analytics tool — finding the balance between glanceable summaries and the depth power users need.",
  },
  {
    images: [
      { src: productBefore.url, alt: "Product Page — Before" },
      { src: productAfter.url, alt: "Product Page — After" },
    ],
    title: "Product Evolution\u00a0",
    tags: ["SUUCHI", "B2B", "PLM", "ERP\u00a0 · 2018-2021"],
    body: "Transformation of the product Details Page of the Grid when I joined as a founding designer and how it evolved to a modern & modular product tool to handle all kinds of product lifecycle.\u00a0 \u00a0",
  },
  {
    images: [
      { src: gridMobileApp.url, alt: "Grid Mobile App — PLM & ERP mobile screens" },
    ],
    title: "Grid Mobile App",
    tags: ["SUUCHI", "B2B", "PLM", "ERP", "MOBILE\u00a0 · 2018-2021"],
    body: "A mobile-first view of the Grid platform putting purchase orders, material libraries, product details, and notifications in the hands of factory and brand teams on the factory floor.",
  },
] as const;

/* Several carousel artworks were exported with a transparent margin around the
   screenshot, so a corner radius on the <img> alone curves only empty space and
   reads as square. Each entry trims that margin (top, right, bottom, left as a
   percentage of the artwork) and curves the screenshot's own corners at 8px.
   Insets were measured off each PNG's fully opaque bounds. */
const CAROUSEL_CLIP: Record<string, [number, number, number, number]> = {
  "Creator Hub — Dashboard Mockup": [1.35, 1.8, 1.8, 2.14],
  "Creator Hub — Create, Drafts, AI Insights": [0.78, 1.24, 0, 1.37],
  "Creator Hub — Dashboard": [1.39, 2.29, 2.77, 1.2],
  "Creator Hub — Analytics": [1.07, 1.67, 1.96, 1.2],
  "Creator Hub — Create Post": [1.73, 2.34, 2.57, 1.41],
  "Data Visualization — mockup 1": [1.19, 1.77, 2.31, 0.83],
  "Data Visualization — mockup 2": [1.77, 1.67, 3.33, 0.83],
  "Data Visualization — mockup 3": [0.9, 1.09, 1.72, 0.57],
  "Data Visualization — mockup 4": [0.84, 1.04, 1.77, 0.52],
  "GSN Marketplace — Suuchi mockup": [0, 0, 0, 0],
  "GSN Marketplace — list view": [0, 0, 0, 0],
  "Voyager — Welcome": [2.32, 3.02, 3.73, 1.88],
  "Voyager — Conversational AI": [2.31, 2.86, 3.53, 1.77],
  "Voyager — Itinerary": [2.29, 4.57, 3.7, 2.87],
  "Voyager — Map View": [3.02, 3.02, 3.72, 2.29],
};




function carouselClipStyle(alt: string) {
  const q = CAROUSEL_CLIP[alt];
  if (!q) return undefined;
  return { clipPath: `inset(${q[0]}% ${q[1]}% ${q[2]}% ${q[3]}% round 8px)` };
}

function GalleryCarousel({ title, children }: { title: string; children: React.ReactNode }) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [playing, setPlaying] = React.useState(false);
  const [hovered, setHovered] = React.useState(false);

  React.useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPlaying(!motion.matches);
    update();
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);

  React.useEffect(() => {
    if (!api || api.scrollSnapList().length <= 1 || !playing || hovered) return;
    const timer = window.setInterval(() => api.scrollNext(), 3000);
    return () => window.clearInterval(timer);
  }, [api, playing, hovered]);

  return (
    <Carousel
      opts={{ loop: true }}
      setApi={setApi}
      className="relative group"
      aria-label={`${title.trim()} images`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onPointerDownCapture={() => setPlaying(false)}
      onClickCapture={() => setPlaying(false)}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") setPlaying(false);
      }}
    >
      {children}
    </Carousel>
  );
}

function GalleryPage() {
  /* Arriving from another page with a #hash (e.g. the homepage link to the Grid
     Mobile App entry) needs the same retry loop the AI project pages use: the
     entry artworks settle the layout after the first paint, so a single scroll
     lands on the wrong offset. */
  React.useEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    const id = decodeURIComponent(hash.slice(1));
    let cancelled = false;
    let attempts = 0;
    const tick = () => {
      if (cancelled) return;
      const el = document.getElementById(id);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 96;
        window.scrollTo({ top, behavior: attempts === 0 ? "auto" : "smooth" });
      }
      attempts += 1;
      if (attempts < 12) window.setTimeout(tick, 250);
    };
    tick();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="mx-auto max-w-[1100px] px-6 md:px-10 pt-10 md:pt-16 pb-16 md:pb-24">
        <div className="overflow-hidden rounded-sm bg-secondary shadow-xl relative">
          <img
            src={galleryHero.url}
            alt="Gallery hero — ivory arches with teal reflections"
            width={1672}
            height={941}
            fetchPriority="high"
            decoding="async"
            className="w-full h-[20vh] md:h-[30vh] object-cover"
          />
          <img
            src={overlay.url}
            alt=""
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />
        </div>
        <div className="mt-10 md:mt-14 grid md:grid-cols-12 gap-8 items-end">
          <h1 className="md:col-span-7 display text-[clamp(2.5rem,7vw,6rem)]">Gallery</h1>
          <p className="md:col-span-5 text-foreground/75 leading-relaxed">
            A loose archive from different projects , concept explorations, and the finished piece that never found a home in a case study.
          </p>
        </div>
      </section>

      {/* Full-size entries */}
      <section className="mx-auto max-w-[1100px] px-6 md:px-10 pb-24 space-y-20 md:space-y-28">
        {items.map((it, i) => (
          <article
            key={i}
            id={it.title.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-")}
            className="scroll-mt-24"
          >
            <div className="mb-6 md:mb-8 grid md:grid-cols-12 gap-6 md:gap-10 items-start">
              <div className="md:col-span-7 flex flex-wrap items-center gap-x-4 gap-y-3">
                <h2 className="font-serif text-2xl md:text-3xl leading-tight">{it.title}</h2>
                <span className="eyebrow">{it.tags.join(" · ")}</span>
              </div>
              <p className="md:col-span-5 text-foreground/75 leading-relaxed">
                {it.body}
                {(it.title === "Creator Hub" || it.title === "Voyager - AI Travel Assistant") && (
                  <>
                    {" "}
                    <Link
                      to={it.title === "Creator Hub" ? "/creator-hub-ai-product-design-case-study" : "/ai/$slug"}
                      params={it.title === "Creator Hub" ? undefined : { slug: "voyager" }}
                      className="font-bold underline underline-offset-4 hover:text-foreground transition-colors"
                    >
                      Read case study
                    </Link>
                  </>
                )}
                {/* Hidden on request: Audience Builder case study link */}
                {false && it.title === "Audience Builder" && (
                  <Link
                    to="/work/$slug"
                    params={{ slug: "fjord" }}
                    className="mt-3 block w-fit font-bold underline underline-offset-4 hover:text-foreground transition-colors"
                  >
                    Read case study
                  </Link>
                )}
              </p>
            </div>
            <div
              className={cn(
                "overflow-hidden shadow-xl",
                it.title === "Data Visualization" ||
                it.title === "Audience Builder" ||
                it.title === "GSN Marketplace - A white label e-com for clients  " ||
                it.title === "Dashboard" ||
                it.title === "Product Evolution\u00a0" ||
                it.title === "Grid Mobile App" ||
                it.title === "Creator Hub" ||
                it.title === "Voyager - AI Travel Assistant"
                  ? "relative bg-cover bg-center bg-no-repeat"
                  : "bg-secondary",
                (it.title === "Data Visualization" || it.title === "Audience Builder") && "py-12",
                (it.title === "GSN Marketplace - A white label e-com for clients  " || it.title === "Product Evolution\u00a0") && "py-8 md:py-12",
                (it.title === "Dashboard" || it.title === "Grid Mobile App" || it.title === "Creator Hub" || it.title === "Voyager - AI Travel Assistant") && "py-28"
              )}
              style={{
                borderRadius: "2.4%",
                ...((it.title === "Data Visualization" || it.title === "Audience Builder")
                  ? { backgroundImage: `url(${ampBg.url})` }
                  : it.title === "GSN Marketplace - A white label e-com for clients  " || it.title === "Dashboard" || it.title === "Product Evolution\u00a0" || it.title === "Grid Mobile App"
                    ? { backgroundImage: `url(${gridBg.url})` }
                    : it.title === "Creator Hub"
                      ? { backgroundImage: `url(${creatorHubGradientBg.url})` }
                      : {}),
              }}
            >
              {it.title === "Creator Hub" && (
                <img
                  src={creatorHubDottedRibbon.url}
                  alt=""
                  data-testid="creator-hub-background-ribbon"
                  width={1920}
                  height={640}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-contain pointer-events-none"
                />
              )}
              {it.title === "Voyager - AI Travel Assistant" && (
                <div
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                  style={{ backgroundImage: `url(${travelAiBg.url})`, opacity: 0.7 }}
                />
              )}
              {(it.title === "Data Visualization" ||
                it.title === "Audience Builder" ||
                it.title === "GSN Marketplace - A white label e-com for clients  " ||
                it.title === "Dashboard" ||
                it.title === "Product Evolution\u00a0" ||
                it.title === "Grid Mobile App" ||
                it.title === "Creator Hub" ||
                it.title === "Voyager - AI Travel Assistant") && (
                <div
                  className="absolute inset-0 backdrop-blur-2xl bg-white/15 border border-white/20 pointer-events-none"
                  style={it.title === "Creator Hub" ? { backdropFilter: "blur(2px)" } : undefined}
                />
              )}
              {it.title === "Voyager - AI Travel Assistant" && (
                <img
                  src={voyagerFrostedGrid.url}
                  alt=""
                  data-testid="voyager-background-grid"
                  width={1774}
                  height={887}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full scale-[0.4] object-cover pointer-events-none"
                />
              )}
              {"images" in it ? (
                <GalleryCarousel title={it.title}>
                  <CarouselContent>
                    {it.title === "GSN Marketplace - A white label e-com for clients  " || it.title === "Product Evolution\u00a0" ? (
                      <CarouselItem>
                        <div className="grid grid-cols-12 gap-y-6 px-6 md:px-10">
                          {it.images.map((img, idx) => (
                            <img
                              key={img.alt}
                              src={img.src}
                              alt={img.alt}
                              loading="lazy"
                              decoding="async"
                              style={carouselClipStyle(img.alt)}
                              className={cn(
                                "col-span-9 md:col-span-8 w-full h-auto object-contain",
                                it.title === "GSN Marketplace - A white label e-com for clients  " && "rounded-[8px]",
                                idx === 0 ? "col-start-1 row-start-1" : "col-start-4 md:col-start-5 row-start-2"
                              )}
                            />
                          ))}
                        </div>
                      </CarouselItem>
                    ) : it.images.map((img, idx) => it.title === "Voyager - AI Travel Assistant" && idx === 0 ? null : (
                  <CarouselItem key={idx} className="flex items-center justify-center">
                    {it.title === "Voyager - AI Travel Assistant" && idx === 1 ? (
                      <div className="relative w-[85%] pl-[8%] pb-[8%]">
                        <img
                          src={img.src}
                          alt={img.alt}
                          loading="lazy"
                          decoding="async"
                          style={carouselClipStyle(img.alt)}
                          className="w-full h-auto object-contain"
                        />
                        <img
                          src={voyagerWelcomeMockup.url}
                          alt="Voyager — Banner mockup"
                          loading="lazy"
                          decoding="async"
                          className="absolute bottom-0 left-0 z-10 w-[28%] h-auto object-contain"
                        />
                      </div>
                    ) : (
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      style={carouselClipStyle(img.alt)}
                      className={cn(
                        "h-auto object-contain",
                        it.title === "Dashboard" ||
                        it.title === "Grid Mobile App" ||
                        it.title === "Data Visualization" ||
                        it.title === "Audience Builder" ||
                        it.title === "Creator Hub" ||
                        it.title === "Voyager - AI Travel Assistant"
                          ? "w-[85%] mx-auto"
                          : "w-full",
                        it.title === "Creator Hub" && idx === 0 && "w-[25.2%]",
                        it.title === "Creator Hub" && idx === 1 && "w-[72%]",
                        it.title === "Creator Hub" ||
                        it.title === "Data Visualization"
                          ? "rounded-[8px]"
                          : ""
                      )}
                    />
                    )}
                  </CarouselItem>
                    ))}
                  </CarouselContent>
                  {it.images.length > 1 && it.title !== "GSN Marketplace - A white label e-com for clients  " && it.title !== "Product Evolution\u00a0" && (
                    <>
                      <CarouselPrevious className="left-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <CarouselNext className="right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </>
                  )}
                  {it.images.length > 1 && it.title !== "GSN Marketplace - A white label e-com for clients  " && it.title !== "Product Evolution\u00a0" && <CarouselDots />}
                </GalleryCarousel>
              ) : null}
            </div>
          </article>
        ))}
      </section>
    </SiteLayout>
  );
}
