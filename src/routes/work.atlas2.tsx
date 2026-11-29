import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowDown, Check, TrendingUp, Play, FileText, BrainCircuit, CheckCheck, KeyRound } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { SiteLayout } from "@/components/SiteLayout";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CaseStudySideNav } from "@/components/CaseStudySideNav";
import { AiPanelSurvey } from "@/components/AiPanelSurvey";
import { AiPanelFocusGroup } from "@/components/AiPanelFocusGroup";
import { AiPanelTesting } from "@/components/AiPanelTesting";
import { AiPanelTestingInitialCopy } from "@/components/AiPanelTestingInitialCopy";
import { AffiliateProblemsOpportunityCards } from "@/components/AffiliateProblemsOpportunityCards";
import { AffiliateRealProblemCards } from "@/components/AffiliateRealProblemCards";
import { AffiliateSurveyIssuesCards } from "@/components/AffiliateSurveyIssuesCards";
import { AiPanelIdeation } from "@/components/AiPanelIdeation";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  CarouselDots,
} from "@/components/ui/carousel";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import { caseStudies, copyStudyPaths, getCaseStudy, type CaseStudy } from "@/lib/case-studies";
import surveyImg1 from "@/assets/techpack-survey-1.png";
import surveyImg3 from "@/assets/techpack-survey-3.png";
import brainstormingImg from "@/assets/brainstorming-session.jpg";
import userGroupsImg from "@/assets/user-groups.png";
import wireframeImg1 from "@/assets/techpack-wireframe-1.png";
import wireframeImg2 from "@/assets/techpack-wireframe-2.png";
import affiliateSitemap from "@/assets/Affiliate_website_sitemap.png.asset.json";
import atlasTabsChanges from "@/assets/mobile_notifications_tabs_changes.png.asset.json";
import atlasProfile from "@/assets/mobile_notifications_2.png.asset.json";
import atlasNotificationChanges from "@/assets/mobile_notification_profile_sized.png.asset.json";
import sketchImg1 from "@/assets/techpack-sketch-1.jpg.asset.json";
import sketchImg2 from "@/assets/techpack-sketch-2.jpg.asset.json";
import sketchImg3 from "@/assets/techpack-sketch-3.jpg.asset.json";
import sketchImg4 from "@/assets/techpack-sketch-4.jpg.asset.json";
import fjordComponent1 from "@/assets/fjord-component-1.png.asset.json";
import fjordComponent2 from "@/assets/fjord-component-2.png.asset.json";
import fjordComponentLeft from "@/assets/fjord-component-left.png.asset.json";
import notificationsWireframe from "@/assets/notifications-wireframe.png.asset.json";
import finalProto from "@/assets/tech_pack_prototype.png.asset.json";
import finalToolScreens from "@/assets/techpack_tool_screens.png.asset.json";
import finalLibrary from "@/assets/tecpack_library.png.asset.json";
import notificationsProto from "@/assets/notifications_portotyping_connection.png.asset.json";
import notificationsMockup from "@/assets/notifications_mockup.jpg.asset.json";
import finalSketchSel from "@/assets/techpack_sketch_selection.png.asset.json";
import finalDetailedSketch from "@/assets/techpack_detailed_skecth_no_drawer.png.asset.json";
import finalBom from "@/assets/techpack_bom.png.asset.json";
import finalPdf from "@/assets/techpack_pdf.png.asset.json";
import finalColorMaterialDrawer from "@/assets/techpack-color-material-drawer.png.asset.json";
import userFlow1 from "@/assets/techpack-userflow-1.png.asset.json";
import ideateImg1 from "@/assets/affiliate-workshop-sketching-presenting.png.asset.json";
import ideateImg2 from "@/assets/affiliate-workshop-sketches.png.asset.json";
import prioritizeImg1 from "@/assets/affiliate-workshop-voting-session.png.asset.json";
import prioritizeImg2 from "@/assets/affiliate-workshop-voting-and-prioritization.png.asset.json";
import defineImg1 from "@/assets/affiliate-workshop-define-session.png.asset.json";
import defineImg2 from "@/assets/affiliate-workshop-must-have-nice-to-have.png.asset.json";
import userFlow2 from "@/assets/techpack-userflow-2.png.asset.json";
import userFlow3 from "@/assets/techpack-userflow-3.png.asset.json";
import userFlowSolace2 from "@/assets/techpack-user-flow-2-v2.png.asset.json";
import userFlowSolace3 from "@/assets/techpack-user-flow-3-v2.png.asset.json";
import uxStrategyImg from "@/assets/ux-strategy-techpack.png.asset.json";
import atlasStrategyDiagram from "@/assets/atlas-strategy-diagram.png.asset.json";
import atlasTaskFlow from "@/assets/atlas-task-flow.png.asset.json";
import techpackOutcomeImg from "@/assets/Techpack_outcome.png.asset.json";
import affSurveyQ1 from "@/assets/affiliate-survey-q1.png.asset.json";
import fjord2InitialDesign from "@/assets/fjord2-initial-design.png.asset.json";
import affSurveyQ2 from "@/assets/affiliate-survey-q2.png.asset.json";
import affSurveyQ3 from "@/assets/affiliate-survey-q3.png.asset.json";
import affSurveyQ4 from "@/assets/affiliate-survey-q4.png.asset.json";
import affSurveyQ5 from "@/assets/affiliate-survey-q5.png.asset.json";
import affSurveyQ6 from "@/assets/affiliate-survey-q6.png.asset.json";
import affiliateBeforeAfter from "@/assets/Affiliate_website_before_after.png.asset.json";
import brainstormingAudienceBuilder from "@/assets/brainstorming-audience-builder-v2.png.asset.json";
import affiliateFinalScreens from "@/assets/Affiliate_website_final_screens.png.asset.json";
import affiliateOrderDetails from "@/assets/Affiliate_website_Order_details_page.png.asset.json";
import affiliateReviseOrders from "@/assets/Affiliate_website_revise_orders.png.asset.json";
import teamPhoto from "@/assets/team-photo.jpg.asset.json";
import focusGroupScreenshot from "@/assets/focus-group-screenshot.png.asset.json";
import focusGroupScreenshot2 from "@/assets/focus-group-screenshot-2.png.asset.json";
import audienceSegmentFlow from "@/assets/audience-segment-flow.png.asset.json";
import audienceFlowCreateNew from "@/assets/audience-flow-create-new.png.asset.json";
import audienceFlowCopyModify from "@/assets/audience-flow-copy-modify.png.asset.json";
import notificationsFinalScreens from "@/assets/notifications-final-screens-mockup.png.asset.json";
import atlas2SolutionSettings from "@/assets/atlas2-solution-notifications-settings.png.asset.json";
import atlas2SolutionProductList from "@/assets/atlas2-solution-product-list.png.asset.json";
import atlas2SolutionEditCompany from "@/assets/atlas2-solution-edit-company.png.asset.json";
import gridBg from "@/assets/grid-mockup-bg.png.asset.json";
import audienceBuilderMockup2 from "@/assets/audience-builder-mockup-2.png.asset.json";
import ampBgPersona from "@/assets/persona_cards_bg.png.asset.json";
import ampMockupBg2 from "@/assets/amp-mockup-bg-2.png.asset.json";
import affiliateSiteOldBefore from "@/assets/affiliate-site-old-before.png.asset.json";
import affiliateSiteDashboard from "@/assets/affiliate-site-dashboard.png.asset.json";
import affiliateSiteRevisedTab from "@/assets/affiliate-site-revised-tab.png.asset.json";
import affiliateSiteOrderPage from "@/assets/affiliate-site-order-page.png.asset.json";

import affiliateDashboard4 from "@/assets/Affiliate_site_mockup_dashboard-4.png.asset.json";
import affiliateDashboardChanges2 from "@/assets/affiliate_dashboar_changes-2.png.asset.json";
import affiliateRevisedTab3 from "@/assets/Affiliate_site_mockup_revised_tab-3.png.asset.json";
import affiliateOrderPage3 from "@/assets/Affiliate_site_mockup_order_page-3.png.asset.json";
import ampMockupBg3 from "@/assets/amp-mockup-bg-3.png.asset.json";

export const Route = createFileRoute("/work/atlas2")({
  /* Independent copy of the Notifications Management case study. It always
     loads the atlas2 entry, so edits here never touch the original page. */
  loader: () => {
    const c = getCaseStudy("atlas2");
    if (!c) throw notFound();
    return { study: c };
  },
  head: ({ loaderData }) => {
    const s = loaderData?.study;
    const slug: string = "atlas2";
    const url = `https://surbhihote.com/work/${slug}`;
    if (!s) return { meta: [{ title: "Case study — Surbhi Hote" }] };

    if (slug === "solace") {
      const solaceUrl = "https://surbhihote.com/work/solace";
      const ogImage = "https://surbhihote.com/og-techpack.png";
      return {
        meta: [
          { title: "Tech Pack Tool | Surbhi Hote" },
          {
            name: "description",
            content:
              "Tech Pack Tool is a 0-to-1 tech pack editor that moved fashion PLM workflows off scattered Excel files into one connected platform. It cut accounting errors 64% and task time 34%. A 0-to-1 product design case study by Surbhi Hote, Lead Product Designer.",
          },
          { name: "keywords", content: s.keywords },
          {
            property: "og:title",
            content: "Tech Pack Tool | Surbhi Hote",
          },
          {
            property: "og:description",
            content:
              "Tech Pack Tool is a 0-to-1 tech pack editor that moved fashion PLM workflows off scattered Excel files into one connected platform. It cut accounting errors 64% and task time 34%. A 0-to-1 product design case study by Surbhi Hote, Lead Product Designer.",
          },
          { property: "og:image", content: ogImage },
          { property: "og:url", content: solaceUrl },
          { property: "og:type", content: "article" },
          { name: "twitter:card", content: "summary_large_image" },
          {
            name: "twitter:title",
            content: "Tech Pack Tool | Surbhi Hote",
          },
          {
            name: "twitter:description",
            content:
              "Tech Pack Tool is a 0-to-1 tech pack editor that moved fashion PLM workflows off scattered Excel files into one connected platform. It cut accounting errors 64% and task time 34%. A 0-to-1 product design case study by Surbhi Hote, Lead Product Designer.",
          },
          { name: "twitter:image", content: ogImage },
        ],

        links: [{ rel: "canonical", href: solaceUrl }],
        scripts: [
          {
            type: "application/ld+json",
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "CreativeWork",
              name: "Tech Pack Tool — PLM UX Case Study",
              description:
                "A lean UX case study on designing a tech pack editor for a fashion PLM platform, moving scattered Excel-based workflows into one connected system.",
              url: solaceUrl,
              image: ogImage,
              datePublished: "2026-08-07",
              author: {
                "@type": "Person",
                name: "Surbhi Hote",
                jobTitle: "Product Designer",
                url: "https://surbhihote.com",
                sameAs: ["https://www.linkedin.com/in/surbhihote/"],
              },
              about: [
                "UX strategy",
                "Product design",
                "Product lifecycle management",
                "Fashion technology",
                "Lean UX",
              ],
              keywords:
                "tech pack tool, PLM UX case study, fashion tech design, UX strategy, lean UX",
            }),
          },
        ],
      };
    }

    if (slug === "affiliate-platform-redesign") {
      const affiliateUrl = "https://surbhihote.com/work/affiliate-platform-redesign";
      return {
        meta: [
          { title: "Affiliate Platform Redesign | Surbhi Hote" },
          {
            name: "description",
            content:
              "Rebuilding a 25-year-old ad-tech platform for 500+ affiliates: 92% task success, manual workarounds eliminated, and zero business lost since launch. A B2B enterprise UX case study by Surbhi Hote.",
          },
          { name: "keywords", content: s.keywords },
          {
            property: "og:title",
            content: "Affiliate Platform Redesign | Surbhi Hote",
          },
          {
            property: "og:description",
            content:
              "Rebuilding a 25-year-old ad-tech platform for 500+ affiliates: 92% task success, manual workarounds eliminated, and zero business lost since launch. A B2B enterprise UX case study by Surbhi Hote.",
          },
          { property: "og:image", content: s.cover },
          { property: "og:url", content: affiliateUrl },
          { property: "og:type", content: "article" },
          { name: "twitter:card", content: "summary_large_image" },
          {
            name: "twitter:title",
            content: "Affiliate Platform Redesign | Surbhi Hote",
          },
          {
            name: "twitter:description",
            content:
              "Rebuilding a 25-year-old ad-tech platform for 500+ affiliates: 92% task success, manual workarounds eliminated, and zero business lost since launch. A B2B enterprise UX case study by Surbhi Hote.",
          },
          { name: "twitter:image", content: s.cover },
        ],

        links: [{ rel: "canonical", href: affiliateUrl }],
        scripts: [
          {
            type: "application/ld+json",
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "CreativeWork",
              name: "Affiliate Platform Redesign",
              about: "B2B enterprise UX redesign of a legacy ad-tech affiliate platform",
              author: {
                "@type": "Person",
                name: "Surbhi Hote",
                jobTitle: "Lead Product Designer",
                url: "https://surbhihote.com",
                sameAs: ["https://www.linkedin.com/in/surbhihote/"],
              },
              keywords:
                "B2B UX, enterprise design, ad-tech, legacy platform redesign, product design case study",
              url: affiliateUrl,
            }),
          },
        ],
      };
    }

    const overrides: Record<string, { title: string; description: string }> = {
      fjord: {
        title: "Audience Builder | Surbhi Hote",
        description:
          "Audience Builder is an internal ad-tech tool that lets Account Executives create custom TV audience segments themselves. It cut a week-long data-team turnaround down to minutes and saved $400K a year. A B2B product design case study by Surbhi Hote, Lead Product Designer.",
      },
      atlas: {
        title: "Notifications Management | Surbhi Hote",
        description:
          "Notifications Management gives supply-chain users granular control over which alerts they receive, per module and per product. It reduced missed critical alerts by 84%. An enterprise UX case study by Surbhi Hote, Lead Product Designer.",
      },
    };
    const o = overrides[slug];
    const title = o?.title ?? `${s.title} — Surbhi Hote`;
    const description = o?.description ?? s.summary;

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { name: "keywords", content: s.keywords },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:image", content: s.cover },
        { property: "og:url", content: url },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: s.cover },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  notFoundComponent: () => (
    <SiteLayout>
      <div className="mx-auto max-w-2xl px-6 py-32 text-center">
        <p className="eyebrow mb-4">404</p>
        <h1 className="font-serif text-5xl mb-6">Case study not found</h1>
        <Link to="/" className="border-b border-foreground/40 hover:border-foreground">← Back to work</Link>
      </div>
    </SiteLayout>
  ),
  errorComponent: ({ error, reset }) => (
    <SiteLayout>
      <div className="mx-auto max-w-2xl px-6 py-32 text-center">
        <h1 className="font-serif text-4xl mb-4">Something broke</h1>
        <p className="text-muted-foreground mb-6">{error instanceof Error ? error.message : String(error)}</p>
        <button onClick={reset} className="border-b border-foreground/40 hover:border-foreground">Try again</button>
      </div>
    </SiteLayout>
  ),
  component: CaseStudyPage,
});

const topOutcomeSlugs = new Set<CaseStudy["slug"]>(["affiliate-platform-redesign", "fjord", "solace", "atlas", "atlas2"]);

/* The three studies the homepage links as cards wear the frosted disc exactly
   where the card puts it. The card measures its circle off the mockup's own box
   — that box's height sets the diameter, its edges set the anchor — so the
   banner does the same with the cover picture's box:
     · Affiliate (banner): 117.7% of the picture's height, its centre 29% across
       and halfway down, overhanging the screenshot's top, bottom and left —
       the circle's placement and sizing from Surbhi's reference mockup,
       measured off the mockup itself.
     · Notifications: 77.2%, its centre 45.5% across and 59% down, then nudged a
       fixed 15px right and 5px down — a touch left of the phone and dropped
       below its middle.
     · Tech Pack: 101.2%, horizontally centred behind the monitor and lifted
       25px, balancing the visible upper arc with the monitor's full width.
   Percentages of that box, so the placement holds at every width. */
const cardDiscSlugs = new Set<CaseStudy["slug"]>([
  "solace",
  "atlas",
  "affiliate-platform-redesign",
]);

const coverDiscStyle = (slug: CaseStudy["slug"]): CSSProperties =>
  slug === "affiliate-platform-redesign"
    ? { left: "29.4%", top: "50%", transform: "translate(-50%, -50%) scale(1.1765)" }
    : slug === "atlas"
      ? { left: "calc(45.5% + 15px)", top: "calc(59% + 5px)", transform: "translate(-50%, -50%) scale(0.772)" }
      : slug === "solace"
        ? {
            left: "50%",
             top: "-25px",
            transform: "translate(-50%, 0) scale(1.01205262)",
            transformOrigin: "top center",
          }
        : { left: "50%", top: "50%", transform: "translate(-50%, -50%)" };

/* The least vertical room the disc needs: its overhang past the picture's own
   box (a fixed 25px above for Tech Pack; none for the other two) plus a small
   pad for the shadow's reach, so the curve is never sliced flat at the
   stage's edge — and no more room than that, keeping the banner tight. */
const coverPad = (slug: CaseStudy["slug"]) =>
  slug === "solace"
    ? "pt-[36px] pb-[14px]"
    : slug === "atlas"
      ? "pt-[8px] pb-[18px]"
      : slug === "affiliate-platform-redesign"
        ? /* The disc overhangs the picture by ~8.8% of its height (3.55% of the
             stage's width, since % padding resolves against width), so the
             stage pads just past that overhang — the shadow's reach below on
             top of it. No arc or shadow sliced, no dead air above. */
          "pt-[calc(3.55%+4px)] pb-[calc(3.55%+26px)]"
        : "pt-[8px] pb-[12px]";

/* The cover picture's own box — the frame both circles are measured off. The
   circle layer wears the same width class as the picture, so the two boxes line
   up exactly and the card's percentages mean the same thing here as there. */
/* The Notifications copy: the disc sits behind the phone, centred on the
   picture's own box. The layer that carries it is the picture's box, so the
   disc's diameter is that box's height times the scale below — 0.671 of it,
   which is the 353px the disc measured at before the hero went two-column. */
const atlas2DiscStyle: CSSProperties = {
  left: "50%",
  top: "50%",
  transform: "translate(-50%, -50%) scale(0.671)",
};

const coverWidth = (slug: CaseStudy["slug"]) =>
  slug === "atlas2"
    ? /* Phones: 52.5% — the 35% the copy measured at, grown by half.
         Desktop: the picture lives in the hero's right column, so 66% of that
         column keeps the phone the same ~350px it measured at full width. */
      "w-[52.5%] md:w-[66%]"
    : slug === "atlas"
      ? /* Phones: 35% of the full column, as before. Desktop: the picture lives
           in the hero's right column, so 66% of that column keeps the phone the
           same ~350px it measured at full width. */
        "w-[35%] md:w-[66%]"
      : slug === "affiliate-platform-redesign"
      ? "w-[72%]"
      : slug === "solace"
        ? "w-[78%]"
        : "w-full";

/* The banner picture's own corner curve, and the drop it casts: the site's 8px
   corner curve sits on the picture, the shadow on the wrapper — the wrapper
   clips the picture, so a shadow drawn by the picture would be clipped away
   with it. Only the Affiliate banner wears them for now. */
const coverImageStyle = (slug: CaseStudy["slug"]): CSSProperties =>
  slug === "affiliate-platform-redesign" ? { borderRadius: 8 } : {};

const coverPictureStyle = (slug: CaseStudy["slug"]): CSSProperties =>
  slug === "affiliate-platform-redesign"
    ? /* Grey drop, half the previous blur (40px -> 20px). */
      { boxShadow: "0 18px 20px -18px color-mix(in srgb, var(--foreground) 30%, transparent)", border: "0.5px solid color-mix(in srgb, var(--foreground) 12%, transparent)" }
    : {};

/* The Solution section's screens load lazily and expand the page as they enter
   view, so a single smooth scroll can stop short of its target. Scroll there,
   then re-aim while the page is still settling. */
function smoothScrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  const aim = (attempts: number) => {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    let lastY = -1;
    const tick = () => {
      const y = window.scrollY;
      if (Math.abs(el.getBoundingClientRect().top - margin) <= 4) return;
      if (Math.abs(y - lastY) < 1) {
        if (attempts < 3) aim(attempts + 1);
        return;
      }
      lastY = y;
      window.setTimeout(tick, 150);
    };
    window.setTimeout(tick, 200);
  };
  aim(0);
}

function OutcomeMetrics({ c }: { c: CaseStudy }) {
  const showImpactHeader = topOutcomeSlugs.has(c.slug);
  /* atlas2 copy only: outcome row (eyebrow + headline + measurement link on the
     left, three divided stat columns on the right) above a ruled meta grid
     (role / scope / timeframe / partners, then tools / tasks). Fields with no
     data yet keep a "—" placeholder. */
  if (c.slug === "atlas2") {
    return (
      <section id="impact" className="mx-auto max-w-[1080px] px-6 md:px-10 pt-0 pb-[100px] scroll-mt-24">
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-6">
          <div className="lg:w-[22%] lg:shrink-0">
            <p className="eyebrow mb-4">THE OUTCOME</p>
            <h3 className="font-serif text-4xl md:text-5xl font-normal mb-6 whitespace-pre-line">{"Less noise.\nMore signals."}</h3>
            <a
              href="#key-decision-heading"
              onClick={(e) => {
                e.preventDefault();
                smoothScrollToId("key-decision-heading");
              }}
              className="inline-block cursor-pointer text-lg text-accent hover:underline"
            >
              Explore The Decisions
            </a>
          </div>
          <div className="grid min-w-0 flex-1 grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-0"
               >
            {c.outcome.map((o, i) => (
              <div key={o.label} className={`relative flex min-w-0 flex-col justify-center sm:px-3 sm:text-center ${i === 0 ? "" : "sm:before:absolute sm:before:left-0 sm:before:top-[25.7%] sm:before:h-[48.6%] sm:before:border-l sm:before:border-border sm:before:content-['']"}`}>
                <p className="display text-3xl lg:text-5xl text-accent mb-3 whitespace-pre-line sm:whitespace-nowrap">
                  {o.value}
                  <span className="text-[70%] ml-1">↓</span>
                </p>
                <p className="font-bold mb-1 whitespace-pre-line">{o.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-10 border-t border-border pt-10 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <p className="eyebrow mb-3">MY ROLE</p>
            <p className="text-foreground/90">{c.role}</p>
          </div>
          <div>
            <p className="eyebrow mb-3">SCOPE</p>
            <p className="text-foreground/90">0 to 1 feature</p>
          </div>
          <div>
            <p className="eyebrow mb-3">TIMEFRAME</p>
            <p className="text-foreground/90">{c.timeframe}</p>
          </div>
          <div>
            <p className="eyebrow mb-3">PARTNERS</p>
            <p className="text-foreground/90">Product Manager,Stakeholder, Engineering , QA</p>
          </div>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2">
          <div>
            <p className="eyebrow mb-3">TOOLS</p>
            <p className="text-foreground/90">{c.tools}</p>
          </div>
          <div>
            <p className="eyebrow mb-3">TASKS PERFORMED</p>
            <p className="text-foreground/90">{c.tasksPerformed}</p>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section id="impact" className={`mx-auto max-w-[1080px] px-6 md:px-10 pt-0 ${showImpactHeader ? "pb-[100px]" : "pb-6"} scroll-mt-24`}>
      <p className={`eyebrow mb-4 ${showImpactHeader ? "text-center" : ""}`}>{showImpactHeader ? "IMPACT" : "Outcome"}</p>
      {showImpactHeader && (
        <>
          <h3 className="text-center font-serif text-4xl md:text-5xl font-normal mb-6">At a glance</h3>
          <div className="flex justify-center mb-10">
            <Button
              variant="outline"
              size="lg"
              asChild
            >
              <a
                href="#final-designs"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById("final-designs");
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth", block: "start" });
                  }
                }}
              >
                See the solution
              </a>
            </Button>
          </div>
          <p className="text-center text-lg leading-relaxed text-foreground/85 mb-10 whitespace-pre-line">
            {c.slug === "fjord" 
              ? "Built an in-house tool which is helping the staff to serve the clients faster and use the audience for multiple workflows within the platform resulting increase in workflow efficiency.\u00a0\u00a0"
              : c.slug === "solace"
              ? "As Suuchi’s founding and sole designer, I led end-to-end design of a new Tech Pack capability within GRID. It connected design files, materials, trims, costing, and production documentation, helping teams move from scattered documents to a coordinated workflow within one platform.This project streamlined the process eliminating the manual errors, delays in production deadlines and product delivery."
              : c.slug === "affiliate-platform-redesign"
              ? "Rebuilding a 25-year-old enterprise platform used by 1000+ affiliates. The challenge wasn't simply making it better; it was improving it without disrupting the workflows users had built around years of workarounds"
              : "Notification management for the people\nkeeping production moving.Organizing and managing notifications to granular level.When every event fires a notification, the important ones disappear. On the Grid PLM, that meant missed alerts turning into missed production deadlines. By giving users precise, role-aware control over what reaches them on mobile, we cut the noise without cutting the signal and the downstream deadline and satisfaction gains followed.\u00a0"}
          </p>
        </>
      )}
      <div className={`grid grid-cols-2 gap-8 md:gap-12 ${c.slug === "atlas" ? "md:grid-cols-3" : c.outcome.length >= 5 ? "md:grid-cols-5" : "md:grid-cols-4"}`}>
        {c.outcome.map((o) => (
          <div key={o.label} className="border-t border-border pt-6">
            {o.value && (
              <p className="display text-4xl md:text-5xl text-accent mb-3 whitespace-pre-line">
                {o.value === "1 week - 5 min" || o.value === "~$850K\u00A0\u2192\u00A0$0" || o.value === "\u00a0 \u00a0 \u00a0 \u00a0 $0" ? (
                  <span className="whitespace-nowrap flex items-center gap-2">
                    {o.value === "~$850K\u00A0\u2192\u00A0$0" ? (
                      <>
                        ~$850K <span className="text-[70%]">\u2192</span> $0
                      </>
                    ) : o.value === "1 week - 5 min" ? (
                      <>1 <span className="text-2xl">week</span> <span className="text-[70%]">→</span> 5 <span className="text-2xl">min</span></>
                    ) : (
                      <>{o.value}</>
                    )}
                  </span>
                ) : (
                  <>{o.value}</>
                )}
                {o.label.includes("Usability Improved") || o.value === "17%" ? <TrendingUp className="inline-block ml-2 w-8 h-8 md:w-10 md:h-10" /> : null}
                {(o.label.includes("Manual refresh eliminated") || o.label.includes("Manual refresh dropped significantly") || o.label.includes("No business lost till the date since the release") || o.value.includes("78%") || o.value.includes("64%") || o.value.includes("34%") || o.value.includes("27%") || o.value.includes("38%") || o.value.includes("84%") || o.label.includes("Delivery deadlines missed") || o.label.includes("Critical alerts missed") || o.label.includes("Irrelevant\u00a0Notifications Reduced")) && (
                  <span className="text-[70%] ml-1">↓</span>
                )}
              </p>
            )}
            <p className="text-sm text-muted-foreground whitespace-pre-line">{o.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function CaseStudyPage() {
  const { study: c } = Route.useLoaderData() as { study: CaseStudy };
  const others = caseStudies.filter(
    (x) => x.slug !== c.slug && !x.hidden && copyStudyPaths[x.slug] !== "/work/atlas2",
  );
  const [zoomImg, setZoomImg] = useState<string | null>(null);
  const surveyImages = [
    { src: surveyImg1, alt: "Which tool you currently use for creating a Tech pack — survey results" },
    { src: surveyImg3, alt: "Which tool you use for material details — survey results" },
  ];
  const affiliateSurveyImages = [
    { src: affSurveyQ1.url, alt: "How do you typically access your orders?" },
    { src: affSurveyQ2.url, alt: "What are the tasks you mainly perform on the Affiliate site?" },
    { src: affSurveyQ3.url, alt: "Please rate your experience with the current Affiliate site" },
    { src: affSurveyQ4.url, alt: "How frequently do you use Affiliate site?" },
    { src: affSurveyQ5.url, alt: "How reliant are you on the AMP affiliate site for day-to-day workflow?" },
    { src: affSurveyQ6.url, alt: "Would you join future affiliate site enhancement feedback sessions?" },
  ];

  /* The banner picture, shared by both cover layouts in the section below. The
     width class sits on the wrapper rather than the picture, so the wrapper's
     own box is exactly the picture's box — and that box is the frame the cover
     circles are measured off, the same frame the homepage card measures its
     circle off. */
  const coverPicture = (
    <div className={`cover-picture relative z-10 ${c.slug === "atlas2" ? "mx-auto md:ml-auto" : "mx-auto"} overflow-hidden ${c.slug === "affiliate-platform-redesign" ? "rounded-[8px]" : "rounded-sm"} ${coverWidth(c.slug)}`} style={coverPictureStyle(c.slug)}>
      <img key={c.slug} src={c.cover} alt={c.title} width={1400} height={1000} style={coverImageStyle(c.slug)} className="block h-auto w-full" />
    </div>
  );

  /* The Solution section is hoisted into a variable so the atlas2 copy
     can render it right after the Goal, while every other study keeps
     it in its original place on the page. */
  const finalDesignsSection = (
      <section id="final-designs" className={`mx-auto max-w-[1080px] px-6 md:px-10 scroll-mt-24 ${c.slug === "solace" ? "pb-24 pt-[80px]" : c.slug === "affiliate-platform-redesign" ? "pt-24 pb-0" : "py-24"}`}>
        <h2 className="font-serif text-4xl md:text-5xl mb-8 font-normal">Solution</h2>

        {c.slug === "atlas2" && (
          <div className="mb-16">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:items-end">
              <div>
                <p className="eyebrow mb-4">FINAL SCREENS</p>
                 <h2 className="h3">
                  The right alerts.
                  <br />
                  At the right level.
                </h2>
              </div>
              <p className="text-base leading-relaxed text-foreground/70 md:text-right">
                Follow a production manager narrowing notifications to the work
                they need to track. Defaults provide a starting point; granular
                controls let them fine-tune it.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
              {[
                {
                  n: "01",
                  title: "Start with a useful default",
                  img: atlas2SolutionSettings.url,
                  alt: "Notifications settings screen with grouped categories",
                  body: "Review the notification types included in the settings, then adjust the ones that matter to the role.",
                  note: "Grouped categories make a long list easier to navigate.",
                },
                {
                  n: "02",
                  title: "Focus on relevant products",
                  img: atlas2SolutionProductList.url,
                  alt: "Product list screen with subscription status and swipe action",
                  body: "Choose which products to follow within a company, with subscription status visible in the list.",
                  note: "Product-level control supports people managing many products.",
                },
                {
                  n: "03",
                  title: "Choose the event and channel",
                  img: atlas2SolutionEditCompany.url,
                  alt: "Edit company notifications screen with event and channel toggles",
                  body: "Fine-tune event types and choose how notifications arrive, through email or text.",
                  note: "Relevance is both what reaches you and where it reaches you.",
                },
              ].map((step) => (
                <div key={step.n} className="flex flex-col">
                  <p className="text-sm font-bold text-copy-orange-text">{step.n}</p>
                  <h3 className="font-serif text-xl leading-snug mt-1 mb-5">{step.title}</h3>
                  <img
                    src={step.img}
                    alt={step.alt}
                    loading="lazy"
                    className="mx-auto w-[72%] max-w-[260px] h-auto rounded-[8px] shadow-[0_18px_40px_-16px_rgba(0,0,0,0.45)]"
                  />
                  <p className="mt-5 text-sm leading-relaxed text-foreground/80">{step.body}</p>
                  <div className="mt-4 border-l-2 border-copy-orange-text pl-3">
                    <p className="text-sm font-bold leading-snug text-copy-orange-text">{step.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {c.slug === "atlas2" ? (
          <>
            <p className="eyebrow mb-4">Final Designs</p>
            <h3 className="h3 mb-6">The complete mobile experience</h3>
            <p className="text-lg leading-relaxed text-foreground/85 mb-10">
              All seven original screens, from company and product subscriptions to profile settings, notification categories, and delivery preferences.
            </p>
            <div className="overflow-hidden">
              <div className="overflow-x-auto">
                <img
                  src={notificationsFinalScreens.url}
                  alt="Final screens mockup — all seven notification management screens"
                  loading="lazy"
                  onClick={() => setZoomImg(notificationsFinalScreens.url)}
                  className="h-auto w-[220%] max-w-none md:w-full md:max-w-full"
                />
              </div>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Select the image to enlarge it. On smaller screens, scroll horizontally to see the full set.
            </p>
          </>
        ) : c.slug === "fjord" ? (
          <>
            <div
              className="relative overflow-hidden bg-cover bg-center bg-no-repeat py-28 flex items-center justify-center"
              style={{ borderRadius: "2.4%", backgroundImage: `url(${ampMockupBg3.url})` }}
            >
              <div className="absolute inset-0 backdrop-blur-2xl bg-white/15 border border-white/20" style={{ borderRadius: "2.4%" }} />
              <div className="relative w-[85%] mx-auto">
                <img
                  src={audienceBuilderMockup2.url}
                  alt="Audience Builder final screen"
                  className="w-full h-auto"
                  loading="lazy"
                />
                <a
                  href="https://drive.google.com/file/d/1BqBCepSDL7VSyxSFTBBNYRDKje2RHUip/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-foreground/80 text-background backdrop-blur-sm">
                    <Play className="h-7 w-7 fill-current" />
                  </div>
                </a>
              </div>
            </div>
            <p className="mt-4 text-center text-sm text-muted-foreground">Click to watch a short video</p>
          </>
        ) : (
          <Carousel
            opts={{ loop: true }}
            className={cn(
              "relative group",
              (c.slug === "affiliate-platform-redesign" || c.slug === "solace") && "overflow-hidden bg-cover bg-center bg-no-repeat pt-28 pb-12"
            )}
            style={
              c.slug === "affiliate-platform-redesign"
                ? { borderRadius: "2.4%", backgroundImage: `url(${ampMockupBg2.url})` }
                : c.slug === "solace"
                  ? { borderRadius: "2.4%", backgroundImage: `url(${gridBg.url})` }
                  : undefined
            }
          >
            {(c.slug === "affiliate-platform-redesign" || c.slug === "solace") && (
              <div className="absolute inset-0 backdrop-blur-2xl bg-white/15 border border-white/20 pointer-events-none" style={{ borderRadius: "2.4%" }} />
            )}
            <CarouselContent className={(c.slug === "affiliate-platform-redesign" || c.slug === "solace") ? "relative z-10 !ml-0" : undefined}>
              {(c.slug === "atlas"
                ? [
                    { src: notificationsFinalScreens.url, label: "Final screens mockup" },
                  ]
                : (c.slug === "affiliate-platform-redesign")
                ? [
                    { src: affiliateSiteOldBefore.url, label: "Before – legacy affiliate site screens" },
                    { src: affiliateDashboard4.url, label: "After – orders dashboard" },
                    { src: affiliateDashboardChanges2.url, label: "Dashboard – annotated changes" },
                    { src: affiliateRevisedTab3.url, label: "Revised orders tab with filters and pagination" },
                    { src: affiliateOrderPage3.url, label: "Revamped order details page" },
                  ]
                : [
                    { src: finalToolScreens.url, label: "Tool screens" },
                    { src: finalSketchSel.url, label: "Sketch selection" },
                    { src: finalDetailedSketch.url, label: "Detailed sketch" },
                    { src: finalColorMaterialDrawer.url, label: "Color and material drawer" },
                    { src: finalBom.url, label: "Bill of Materials" },
                    { src: finalPdf.url, label: "Exported PDF" },
                    { src: finalProto.url, label: "Prototype overview" },
                  ]
              ).map((img, i) => (
                <CarouselItem key={img.label} className={(c.slug === "affiliate-platform-redesign" || c.slug === "solace") ? "flex items-center justify-center !pl-0" : undefined}>

                  {c.slug === "atlas" ? (
                    <div
                      className="relative overflow-hidden bg-cover bg-center bg-no-repeat py-28 flex items-center justify-center"
                      style={{ borderRadius: "2.4%", backgroundImage: `url(${gridBg.url})` }}
                    >
                      <div className="absolute inset-0 backdrop-blur-2xl bg-white/15 border border-white/20" style={{ borderRadius: "2.4%" }} />
                      <img
                        src={img.src}
                        alt={img.label}
                        className="relative mx-auto h-auto shrink-0"
                        style={c.slug === "atlas" ? { width: "97.75%", maxWidth: "none" } : { width: "85%" }}
                        loading="lazy"
                      />
                    </div>
                  ) : (c.slug === "affiliate-platform-redesign") ? (
                    <img src={img.src} alt={img.label} className="relative mx-auto h-auto shrink-0" style={{ width: "95.1%", maxWidth: "none", borderRadius: i === 3 ? 8 : undefined }} loading="lazy" />
                  ) : (c.slug === "solace") ? (
                    <img src={img.src} alt={img.label} className="relative mx-auto h-auto shrink-0" style={{ width: "85%", borderRadius: i > 0 ? 8 : undefined }} loading="lazy" />
                  ) : (
                    <div className="overflow-hidden rounded-sm border border-border bg-secondary">
                      <img src={img.src} alt={img.label} className="w-full h-auto" loading="lazy" />
                    </div>
                  )}
                </CarouselItem>
              ))}
            </CarouselContent>
            {c.slug !== "atlas" && <CarouselPrevious className="left-4 top-1/2 z-30 -translate-y-1/2 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />}
            {c.slug !== "atlas" && <CarouselNext className="right-4 top-1/2 z-30 -translate-y-1/2 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />}
            {(c.slug === "affiliate-platform-redesign" || c.slug === "solace") && <CarouselDots className="relative z-20 mt-6" />}
          </Carousel>
        )}


        <p className={cn("text-lg leading-relaxed text-foreground/85", c.slug === "affiliate-platform-redesign" ? "mt-0" : "mt-10")}>
          {(c.slug === "atlas" || c.slug === "atlas2") && (
            <a
              href="https://drive.google.com/file/d/12F-QAC4Yt9fivd6rpBnIYHk5PuJeaLID/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-bold"
            >
              Click here to watch a short video{" "}
            </a>
          )}
          {c.slug === "solace" && (
            <a
              href="https://drive.google.com/file/d/1s40aTeRAkNrIAgzvlOFE_5VQaNWTeA6s/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-bold"
            >
              Click here to see PDF output
            </a>
          )}
        </p>
      </section>
  );

  return (
    <SiteLayout>
      <div
        className={`study-shell [&_img]:cursor-zoom-in ${(c.slug === "fjord" || c.slug === "affiliate-platform-redesign") ? "study-fjord-bg" : ""} ${(c.slug === "solace" || c.slug === "atlas" || c.slug === "atlas2") ? "study-neutral-img-bg" : ""}`}
        onClick={(e) => {
          const target = e.target as HTMLElement;
          const img = target.closest("img") as HTMLImageElement | null;
          if (!img) return;
          // Skip tiny icons/avatars and images inside interactive controls we don't want to hijack
          if (img.closest("a, button[data-no-zoom]")) return;
          if (img.naturalWidth && img.naturalWidth < 80) return;
          if (img.src) {
            e.preventDefault();
            setZoomImg(img.src);
          }
        }}
      >
        <ScrollProgress />
        <CaseStudySideNav slug={c.slug} />


      {/* Title block — the keyword tagline and the title are left aligned with
          the content column, and the back arrow sits in the same row as the
          tagline, at its left. 30px of air sits above the row. The block's
          bottom padding is kept tight so the title sits closer to the cover
          picture. */}
      {/* Hero — title block on the left (back arrow + tagline row, then the
          title), cover mockup on the right, both in the same row on desktop;
          they stack title-first on narrow screens. The same two-column product
          hero the Affiliate copy wears. 30px of air sits above the row. */}
      <section className="relative mx-auto max-w-[1080px] px-6 md:px-10 pb-16">
        <div className="flex items-center gap-4 mt-[30px] mb-8">
          <Link
            to="/"
            hash="case-studies"
            aria-label="Back to portfolio"
            className="inline-flex shrink-0 items-center text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={16} />
          </Link>
          <span className="eyebrow">{c.tags.join(" · ")}</span>
        </div>
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:gap-12">
          <div className="md:w-[42%] md:shrink-0">
            <h1 className="font-serif text-4xl mb-6 md:text-5xl font-normal whitespace-pre-line">Notification management for the people keeping production moving {'\n'}</h1>
            <p className="h3 mb-6 text-foreground/85">
              Less Noise, More Signal
            </p>
            <p className="text-lg leading-relaxed text-foreground/85 mb-8">
              Important alerts were getting buried. I designed role-aware
              controls that let supply-chain teams choose what reaches them -
              by company, product, lifecycle stage, and channel.
            </p>
            <Button variant="outline" size="lg" asChild>
              <a
                href="#final-designs"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById("final-designs");
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth", block: "start" });
                  }
                }}
              >
                See the solution
              </a>
            </Button>
          </div>
          <div className="md:flex-1 md:min-w-0">
            {/* The same frosted disc and hollow ring that sit behind each mockup
                on the homepage case-study cards. On the copy the disc is
                measured off the picture's own box, so it keeps that anchor and
                diameter at every width. */}
            {c.slug === "atlas2" ? (
              <div className="relative overflow-hidden py-[9%]">
                <div className="relative">
                  <div aria-hidden="true" className={`pointer-events-none absolute inset-0 z-0 mx-auto md:ml-auto ${coverWidth(c.slug)}`}>
                    <div className="study-glass-ring absolute aspect-square h-full" style={atlas2DiscStyle} />
                    <div className="study-glass-disc absolute aspect-square h-full overflow-hidden" style={atlas2DiscStyle} />
                  </div>
                  {coverPicture}
                </div>
              </div>
            ) : cardDiscSlugs.has(c.slug) ? (
          <div className={`relative overflow-hidden ${coverPad(c.slug)}`}>
            <div className="relative">
              <div aria-hidden="true" className={`pointer-events-none absolute inset-0 z-0 mx-auto ${coverWidth(c.slug)}`}>
                <div className="study-glass-ring absolute aspect-square h-full" style={coverDiscStyle(c.slug)} />
                <div className={`study-glass-disc absolute aspect-square h-full overflow-hidden${c.slug === "solace" ? " study-glass-disc--inner" : ""}`} style={coverDiscStyle(c.slug)} />
              </div>
              {coverPicture}
            </div>
          </div>
        ) : (
          <div className="relative overflow-hidden py-[9%]">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="study-glass-ring absolute left-1/2 top-1/2 aspect-square h-full -translate-x-1/2 -translate-y-1/2" />
              <div className="study-glass-disc absolute left-1/2 top-1/2 aspect-square h-full overflow-hidden -translate-x-1/2 -translate-y-1/2" />
            </div>
            {coverPicture}
          </div>
        )}
          </div>
        </div>
      </section>

      {/* Subtitle — sits below the banner, left aligned on the copy. */}
      <section className="mx-auto max-w-[1080px] px-6 md:px-10 pb-10">
        <p className={`h3 max-w-4xl text-foreground/85 ${c.slug === "atlas2" ? "text-left" : "mx-auto text-center"}`}>
          {c.subtitle}
        </p>
      </section>

      {/* Outcome for case studies 02-04 */}
      {topOutcomeSlugs.has(c.slug) && <OutcomeMetrics c={c} />}

      {/* Meta grid — hidden on the atlas2 copy, whose new Impact grid already
          carries role / scope / timeframe / partners / tools / tasks. */}
      {c.slug !== "atlas2" && (
      <section className="mx-auto max-w-[1080px] px-6 md:px-10 pb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-border pt-8">
          {[
            { k: "My Role", v: c.slug === "affiliate-platform-redesign" ? "Lead Product Designer (Sole)" : c.role },
            { k: "Timeframe", v: c.timeframe },
            { k: "Tools", v: c.tools },
            { k: "Tasks Performed", v: c.tasksPerformed },
          ].map((m) => (
            <div key={m.k}>
              <p className="eyebrow mb-2 font-bold">{m.k}</p>
              <p className="text-base leading-relaxed text-foreground/85">{m.v}</p>
            </div>
          ))}
        </div>
      </section>
      )}

      <div className="mx-auto max-w-[1080px] px-6 md:px-10"><div className="rule" /></div>

      {/* Overview + Goal */}
      <section id="overview" className={`mx-auto max-w-[1080px] px-6 md:px-10 pt-16 scroll-mt-24 ${c.slug === "affiliate-platform-redesign" ? "pb-20" : (c.slug === "atlas" || c.slug === "atlas2") ? "pb-0" : "pb-24"}`}>

        <div className={c.slug === "affiliate-platform-redesign" ? "" : "space-y-16"}>
          <div>
            <h2 className={`font-serif text-4xl md:text-5xl font-normal ${c.slug === "affiliate-platform-redesign" ? "mb-[35px]" : "mb-8"}`}>{c.slug === "atlas2" ? "The Problem " : (c.slug === "fjord" || c.slug === "affiliate-platform-redesign" || c.slug === "solace" || c.slug === "atlas") ? "Overview" : "Context"}</h2>
            {(c.slug === "fjord" || c.slug === "affiliate-platform-redesign" || c.slug === "solace" || c.slug === "atlas" || c.slug === "atlas2") && (
              <h3 className="font-serif text-2xl md:text-3xl font-medium mb-6">Context</h3>
            )}
            {c.slug !== "affiliate-platform-redesign" && (

              <p className="text-lg leading-relaxed text-foreground/85 whitespace-pre-line">
                {c.slug === "solace" 
                  ? "The GRID is end-to-end supply chain visibility from product conception to distribution with real-time updates and analytics on sourcing, product development, production, and shipping. For companies running their supply chain on Excel sheets and point solutions, the GRID functions as the ERP and as an intuitive supply chain productivity layer. For companies that have legacy PIMs and ERPs, the GRID integrates to connect people, data, and workflows. In either role, the GRID delivers quick time to value by eliminating errors and digitizing manual processes thereby reducing OpEx and COGS and improving margins." 
                  : c.overview}
              </p>
            )}
          </div>
          {c.slug === "affiliate-platform-redesign" && (
            <div className="space-y-8">
              <p className="text-lg leading-relaxed text-foreground/85 whitespace-pre-line mb-8">
                {`Ampersand is a multiscreen advanced TV advertising company empowering brands to reach audiences with precision at scale.Ampersand is jointly owned by the largest cable operators in the US which are Comcast, COX, Charter.The cross-screen, data-driven solutions, powered by America’s largest TV inventory and largest set of data viewership insights, are revolutionizing TV planning, buying and measurement. There are three lines of business National, Markets and Addressable.`}
              </p>
              <h3 className="font-serif text-2xl md:text-3xl font-medium mb-6">Introduction</h3>
              <p className="text-lg leading-relaxed text-foreground/85 whitespace-pre-line mb-0">
                {`The portal was `}<strong className="font-bold italic">25</strong>{` years old, used by\u00a0`}
                <strong className="font-bold italic">1000+</strong>{` affiliates who depend on it daily which gets the annual revenue is `}
                <strong className="font-bold italic">$550 Million</strong>{` and\u00a0`}
                <strong className="font-bold italic">1 Billion Dollars</strong>{` During political years.The codebase was frozen, no fix could ship without a full rebuild.Over the years, workarounds had hardened into the way affiliates worked.The goal is to\u00a0rebuild a business-critical tool without disrupting a single day of their work in the transition.
Affiliates - the partner networks who buy and transact against that inventory run their daily business through Ampersand's online portal: pulling rate cards, placing orders, and tracking yield.\u00a0`}
              </p>
            </div>
          )}
          {c.slug === "atlas" && (
            <div>
              <h2 className="font-serif text-3xl mb-6 font-medium">{"\n"}</h2>
              <p className="text-lg leading-relaxed text-foreground/85 whitespace-pre-line">
                {`Throughout the product lifecycle process there are different types of notifications received by clients and the staff handling the project\u00a0 via email, push notification, or text message. Currently there is no way to manage the different types of notifications clients and staff receive, as users may or may not want to receive certain notifications`}
              </p>
              {/* The three problem points as Design Principle cards: the same
                  peach surface, amber drop and rounded-xl, bold heading over body. */}
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 mb-[10px]">
                {[
                  "Users getting so many spam notifications",
                  "Important notifications for their job getting lost resulting into delays and missed deadlines",
                  "Users need only selective set of notifications which are important for their job responsibilities",
                ].map((point, idx) => (
                  <div
                    key={point}
                    className="study-peach relative rounded-xl text-card-foreground shadow-amber-band p-6 overflow-hidden"
                  >
                    <div className="relative z-10 flex items-baseline gap-3">
                      <h4 className="font-bold leading-none tracking-tight text-lg shrink-0">
                        {idx + 1}
                      </h4>
                      <p className="text-sm text-card-foreground">{point}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {c.slug === "atlas2" && (
            <div>
              <p id="the-problem-heading" className="eyebrow mb-4 scroll-mt-24">THE CHALLENGE</p>
              <h2 className="h3 mb-8">
                When everything is urgent,
                <br />
                the important things disappear.
              </h2>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
                <div className="space-y-6">
                  <p className="text-lg leading-relaxed text-foreground/85">
                    On the GRID, notifications connect people to the next step
                    in production. Missing one can hold up the work that
                    follows.
                  </p>
                  <p className="text-base leading-relaxed text-foreground/70">
                    The GRID is a supply-chain platform spanning sourcing,
                    product development, manufacturing, and shipping. Clients
                    and internal teams received notifications across these
                    workflows, but had no way to manage which ones they
                    received.
                  </p>
                  <p className="text-base leading-relaxed text-foreground/70">
                    A production manager and a company account manager needed
                    different information. Sending everything to everyone
                    created more searching, missed alerts, and delayed action.
                  </p>
                </div>
                <div className="md:border-l md:border-border md:pl-10">
                  <span
                    aria-hidden="true"
                    className="font-serif text-5xl leading-none text-copy-orange-text"
                  >
                    “
                  </span>
                  <blockquote className="font-serif text-2xl leading-snug text-foreground">
                    Once I missed out on an important notification and as a
                    result the product got delayed.
                  </blockquote>
                  <p className="mt-4 text-xs text-muted-foreground">
                    Production Manager · User interview
                  </p>
                  {/* The how-might-we statement sits under the interview quote:
                      bold label, question on its own line, no number. */}
                  <div className="study-peach relative rounded-xl text-card-foreground shadow-amber-band p-6 overflow-hidden mt-6">
                    <div className="relative z-10">
                      <h4 className="font-bold leading-none tracking-tight text-lg">
                        HOW MIGHT WE
                      </h4>
                      <p className="mt-3 text-sm text-card-foreground">
                        Show the notifications which are important to their job
                        and avoid them from getting lost in the spam.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {/* The ownership card carries no tinted fill — its outline is the
                  copy page's orange, #FF7600 on paper and #ffa348 on ink. */}
              <div className="mt-10 rounded-xl border border-copy-orange-text p-6">
                <p className="eyebrow mb-3 font-bold">What I owned</p>
                <div className="space-y-4">
                  <p className="text-base leading-relaxed text-foreground/85">
                    I translated the product requirements and user feedback
                    into the mobile information architecture, interaction
                    patterns, wireframes, and prototype. I reviewed feasibility
                    with the mobile developers and CTO, then tested the
                    experience with users.
                  </p>
                  <p className="text-base leading-relaxed text-foreground/85">
                    Designed for both iOS and Android. Role-template creation
                    remained on web; mobile users could view and adjust the
                    template assigned to their role.
                  </p>
                </div>
              </div>
              <p className="mt-8 text-lg leading-relaxed text-foreground/85 whitespace-pre-line">
                {"\n"}
              </p>
            </div>
          )}
          {c.slug === "solace" && (
            <div>
              <h2 className="font-serif text-3xl mb-6 font-medium">The Problem</h2>
              <p className="text-lg leading-relaxed text-foreground/85 whitespace-pre-line">
                {c.problem}
              </p>
            </div>
          )}
          {c.slug === "atlas" && (
            <div>
              <h2 className="font-serif text-3xl mb-4 font-medium">Goal</h2>
              <p className="text-lg leading-relaxed text-foreground/85 whitespace-pre-line">
                {(c.opportunity ?? c.goal).split("\n")[0]}
              </p>
              {/* The numbered goal points as Design Principle cards: the same
                  peach surface, amber drop and rounded-xl, bold heading over body. */}
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 mb-[10px]">
                {(c.opportunity ?? c.goal)
                  .split("\n")
                  .slice(1)
                  .map((line) => line.replace(/^\s*\u00a0*\d+\.\s*/, "").trim())
                   .filter(Boolean)
                  .map((point, idx) => (
                    <div
                      key={point}
                      className="study-peach relative rounded-xl text-card-foreground shadow-amber-band p-6 overflow-hidden"
                    >
                      <div className="relative z-10 flex items-baseline gap-3">
                        <h4 className="font-bold leading-none tracking-tight text-lg shrink-0">
                          {idx + 1}
                        </h4>
                        <p className="text-sm text-card-foreground">{point}</p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}
          {/* Surbhi's design brief replaces the Goal paragraph on this copy
              page only: the problem and the goal each read as three cards on
              the site's peach surface. */}
          {c.slug === "atlas2" && (
            <div>
              <p className="eyebrow mb-4">The Design Brief</p>
              <h3 className="font-serif text-3xl md:text-4xl font-normal mb-10">
                From notification overload to useful control
              </h3>

              <h4 className="h4 mb-5">The problem</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    title: "Too much noise",
                    body: "Users received too many unwanted notifications.",
                  },
                  {
                    title: "Important alerts got lost",
                    body: "Missed notifications led to delays and missed deadlines.",
                  },
                  {
                    title: "Different responsibilities",
                    body: "Each user needed a selective set of notifications relevant to their job.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="card-outline-orange relative rounded-xl text-card-foreground shadow-amber-band p-6 overflow-hidden"
                  >
                    <div className="relative z-10">
                      <p className="font-bold mb-2">{item.title}</p>
                      <p className="text-sm text-card-foreground">{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>

              <h4 className="h4 mt-12 mb-5">The goal</h4>
              <p className="text-lg leading-relaxed text-foreground/85">
                Give users flexibility to manage notifications across companies,
                products, files, comments, development phases and stages,
                vendors, and billing.
              </p>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    title: "Choose what to receive",
                    body: "Give different user types the ability to select the notifications they need.",
                  },
                  {
                    title: "Choose the level",
                    body: "Let users set preferences by module and by product.",
                  },
                  {
                    title: "Change preferences anytime",
                    body: "Allow users to switch notifications on or off as their needs change.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="card-outline-orange relative rounded-xl text-card-foreground shadow-amber-band p-6 overflow-hidden"
                  >
                    <div className="relative z-10">
                      <p className="font-bold mb-2">{item.title}</p>
                      <p className="text-sm text-card-foreground">{item.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {c.slug !== "affiliate-platform-redesign" && c.slug !== "atlas" && c.slug !== "atlas2" && (
            <div>
              <h2 className="font-serif text-3xl mb-6 font-medium">{(c.slug === "fjord") ? "The Problem" : "Goal"}</h2>
              <div className="text-lg leading-relaxed text-foreground/85 whitespace-pre-line">
                {c.slug === "solace"
                  ? "The goal is to create a system for all the files, documents and costing involved in the process and a standardized workflow where users don't have to add data manually and also eliminate the human error part for adding costs of materials, trims etc.\u00a0\n"
                  : c.slug === "fjord"
                  ? <p className="whitespace-pre-line">
                      {`When clients want to run their ads on TV or a streaming platform, they \x03have to define the target audience they want their ads to reach, including or excluding certain types of audience for their campaigns.\x03Ampersand AEs build the custom audience according to their needs, so \x03the number of audience can be calculated to meet the client's expectation in terms of reach and impressions, for the campaign to be successful \x03for the clients.
Limited number of users having access to an expensive tool where they can create custom audience.
If AE's want to build a custom audience to for the clients would require to send a request\x03to the data team and the turn around time was at least a week as the team is small. \x03AE's had to wait for getting their coustom audience for the campaign.`}
                    </p>
                  : <p className="whitespace-pre-line">{c.goal}</p>
                }
              </div>
            </div>
          )}
          {c.slug === "fjord" && (
            <div>
              <h2 className="font-serif text-3xl mb-6 font-medium">Goal</h2>
              <div className="text-lg leading-relaxed text-foreground/85 whitespace-pre-line">
                <p className="whitespace-pre-line">{c.goal}</p>
              </div>
            </div>
          )}
        </div>
      </section>

      {c.slug === "atlas2" && finalDesignsSection}
      <div className="mx-auto max-w-[1080px] px-6 md:px-10"><div className="rule" /></div>

      {/* Research */}
      <section id="research" className="mx-auto max-w-[1080px] px-6 md:px-10 py-24 scroll-mt-24">
        <h2 className="font-serif text-4xl md:text-5xl mb-8 font-normal">Research</h2>
        <div className="space-y-12">
          {c.slug === "solace" && (
            <div>
              <h3 className="font-serif text-3xl mt-12 mb-6 font-medium">Stakeholder Interview</h3>
              <p className="text-lg leading-relaxed text-foreground/85 whitespace-pre-line">
                {c.research.stakeholderInterview}
              </p>
            </div>
          )}
          {c.slug === "atlas" && (
            <div className="mb-12">
              <h3 className="font-serif text-3xl mb-4 font-medium text-foreground/85">
                Product Requirement Document
              </h3>
              <p className="text-lg leading-relaxed text-foreground/85 whitespace-pre-line">
                After I received the PRD from the product team and getting a walkthrough of PRD from product for the kickstart the design process. Other than the painpoints which I already knew, Product team had additional thing which was notifications template to create at entity level for all its user types.

As Grid mobile app does not have all the functionalities as the web version; in this feature the ability of entity to create notification template for the user type is excluded for the mobile version. But, users can see and edit the template of the user type they are assigned. The mobile designs will be both for Android and iOS version of the application.
              </p>
            </div>
          )}
          {c.slug === "atlas2" && (
            <div className="mb-12">
              <p className="eyebrow">WHAT SHAPED THE DESIGN</p>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
                <h3 className="h3 leading-[1.1]">
                  Different responsibilities. Different definitions of
                  &ldquo;important.&rdquo;
                </h3>
                <p className="text-lg leading-relaxed text-foreground/85 md:pl-10">
                  I used five quick, in-context desk interviews to understand
                  how people relied on notifications, without slowing down a
                  fast-moving team.
                </p>
              </div>
              <div className="mt-10 border-t border-foreground/15">
                {[
                  {
                    n: "01",
                    title: "Relevance depends on the role",
                    quote:
                      "\u201cOnly few notifications are really important to me, I should be able to control which notifications I want to see and which one I don't.\u201d",
                    role: "Client",
                    response:
                      "Use role-based templates as a starting point, with room for personal preferences.",
                  },
                  {
                    n: "02",
                    title: "Finding an alert was becoming a task",
                    quote:
                      "\u201cEvery time I have to scroll through notifications to find notifications I need to see, which is very time consuming.\u201d",
                    role: "Product Development Manager",
                    response:
                      "Organize preferences into categories and make notification types searchable.",
                  },
                  {
                    n: "03",
                    title: "One account can mean 40+ products",
                    quote:
                      "\u201cManaging more than 40+ products for a client company is pretty hectic and notifications are a mess.\u201d",
                    role: "Company Account Manager",
                    response:
                      "Provide company-wide control alongside subscriptions for individual products and lifecycle stages.",
                  },
                ].map((f) => (
                  <div
                    key={f.n}
                    className="grid grid-cols-[auto_1fr] md:grid-cols-[64px_1fr_1fr] gap-x-6 gap-y-4 py-10 border-b border-foreground/15"
                  >
                    <span className="text-sm font-medium text-copy-orange-text pt-2">
                      {f.n}
                    </span>
                    <div>
                      <h4 className="font-serif text-2xl md:text-3xl font-normal">
                        {f.title}
                      </h4>
                      <p className="mt-4 text-lg leading-relaxed text-foreground/85">
                        {f.quote}
                      </p>
                      <p className="mt-3 text-sm text-foreground/60">
                        {f.role}
                      </p>
                    </div>
                    <div className="col-start-2 md:col-start-3 md:border-l md:border-foreground/15 md:pl-8">
                      <p className="eyebrow text-copy-orange-text">
                        Design response
                      </p>
                      <p className="mt-3 text-lg leading-relaxed text-foreground/85">
                        {f.response}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {c.slug !== "atlas2" && (
          <div>
            <h3 className={`font-serif text-3xl font-medium text-foreground/85 ${c.slug === "solace" ? "mb-[30px]" : "mb-4"}`}>
              {(c.slug === "affiliate-platform-redesign") ? "Survey" : "User Interview"}
            </h3>
            <div className="text-lg leading-relaxed text-foreground/85 whitespace-pre-line">
              {c.slug === "fjord" ? (
                <>
                  <p>
                  Ampersand has a tool to create custom segments, but its UI was complicated and not intuitive. To understand the user's needs, frustrations, and pain points, I conducted user interviews with 5 different users.
                  <br /><br />
                  I talked with both of the user groups who were going to use this tool. I asked users with access to the tool to give me a walk me through the tool and observed how they use it and all the functionalities they are using.At the same time I asked them to tell any pain points and shortcomings with the current tool,&nbsp;what they like and don't like about it
                  <br /><br />
                  I gathered 3 users with no access to the tool and asked them to create custom audience by using think out loud method as they try to use it for the first time. This way I&nbsp;made sure to understand friction points to address while designing.
                  <br /><br />
                  Observations for the new users were
                  <br />1. Users had difficulty in how grouping of the segments work
                  <br />2. There were 2 searches for the audience on left and right side which were confusing
                  <br />3. The screen was very busy due to the way UI was designer
                  <br />4. If you want to include an excluded segment and vice versa it was 3 to 4 clicks process.
                  <br /><br />
                  I also studied the existing tool to understand all the functionalities it performs and made sure I did not miss any part of the tool.
                  which we needed to build, plus a few more things to enhance the functionality and make it easy for users.
                  <br />1.&nbsp; Not very intuitive for.
                  <br />2. Copy the whole segment logic once it is built.
                  <br />3. Copy and modify an existing segment.
                  <br />4. Ability to see segments created by other users and copy them.
                  </p>
                </>
              ) : (c.slug === "affiliate-platform-redesign") ? (
                <>
                  <p>{c.research.userInterview}</p>
                  <AffiliateSurveyIssuesCards />
                </>
              ) : (c.slug === "solace") ? (
                <div className="text-lg leading-relaxed text-foreground/85 whitespace-pre-line">
                  <p>
                    Main users of this tool were 'Textile Product Designers' and 'Product Development Managers' who would create styles based on client requirements. With the team moving fast, I chose guerrilla, in-context desk interviews with 5 users which are enough to signal to direct design without stalling the sprint. I asked them questions specifically targeted to the functionality we wanted to build. Trying to understand what problems are being faced and why & how can we provide the solution for it.&nbsp;
                  </p>
                </div>
              ) : (
                <p>{c.research.userInterview}</p>
              )}
            </div>
          </div>
          )}
          </div>
          {(c.slug === "fjord") && (
            <div className="mt-16">
              <h3 className="font-serif text-2xl md:text-3xl mb-6 font-normal">User Groups</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                {[
                  {
                    name: "Account Executive\n",
                    goals: [
                      "Tasks\n1. Develop customized media strategies for agency stakeholders.\n2. Build Custom Audience for Clients / Agencies\n3. Create a schedule with created custom audience\u00a0\n\n",
                    ],
                  },
                  {
                    name: "Account Director",
                    goals: [
                      "Tasks\x03\n1.\u00a0 Manage full sales cycle to achieve campaign success.\n2. Create custom audience for the campaign\u00a0\n3. Work with AE's to create a schedule for the created audience \u200b\n\n",
                    ],
                  },
                ].map((persona, idx) => (
                  <div
                    key={`${persona.name}-${idx}`}
                    className="relative rounded-xl shadow overflow-hidden"
                  >
                    <div
                      className="absolute inset-0 bg-cover bg-center opacity-50"
                      style={{ backgroundImage: `url(${ampBgPersona.url})` }}
                    />
                    <div className="absolute inset-0 bg-white/10 backdrop-blur-md" />
                    <div className="relative p-6 text-foreground dark:text-primary">
                      <h4 className="font-semibold leading-none tracking-tight text-lg mb-4 whitespace-pre-line">
                        {persona.name}
                      </h4>
                      <ul className="text-sm text-foreground/85 dark:text-primary/85 space-y-2">
                        {persona.goals.filter((g) => g.trim()).map((goal, gidx) => {
                          const tasksIndex = goal.indexOf("Tasks");
                          const frustrationIndex = goal.indexOf("Frustration");
                          const goalIndex = goal.indexOf("Goal");
                          
                          let content = goal;
                          
                          if (tasksIndex !== -1) {
                            content = content.replace("Tasks", '<span class="font-bold">Tasks</span>');
                          }
                          if (frustrationIndex !== -1) {
                            content = content.replace("Frustration", '<span class="font-bold">Frustration</span>');
                          }
                          if (goalIndex !== -1) {
                            content = content.replace("Goal", '<span class="font-bold">Goal</span>');
                          }

                          return (
                            <li key={gidx} className="whitespace-pre-line" dangerouslySetInnerHTML={{ __html: content }} />
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}



        {(c.slug !== "fjord" && c.slug !== "affiliate-platform-redesign" && c.slug !== "atlas2") && (
          <div className="mt-16 rounded-sm bg-band text-band-foreground border border-band-foreground/12 px-6 md:px-16 py-16 relative overflow-hidden">
            <div className="study-band-glass" />
            <div className="relative z-10">
              <h3 className="font-serif text-3xl md:text-4xl mb-6 font-normal">{(c.slug === "solace") ? "User Interview Insights" : "User Interview Insights\u00a0"}</h3>
              <div className="border-l border-band-foreground/40 pl-8 md:pl-12 space-y-10 max-w-3xl mx-auto">
                {c.slug === "solace" ? (
                  <div className="text-lg md:text-xl leading-relaxed whitespace-pre-line">
                    <p>
                      <em className="italic">"It's difficult to put together all the details about the style in one place as different detail are in different files."</em>
                      {"\n"}- Technical Designer
                      {"\n\u200d\n"}
                      <em className="italic">"If there is any change in the style details or material we have to make the change in all the documents/files related to it which is difficult"</em>
                      {"\n"}- Fashion Designer
                      {"\n\u200d\n"}
                      <em className="italic">"Every time there are changes we have to keep factories updated with that and provide them the updated project related files"</em>
                      {"\n"}- Product Development Manager
                      {"\n\n"}
                      <em className="italic">"We have to search the material , trims and labels information and pricing and then add their price manually to the document/files "</em>
                      {"\n"}- Product Development Manager
                      {"\n\u200d"}
                    </p>
                  </div>
                ) : (
                  <div className="text-lg md:text-xl leading-relaxed whitespace-pre-line space-y-10">
                    {c.research.userInterviewInsights.map((insight, idx) => (
                      <p key={idx}>
                        <em className="italic">{insight.quote}</em>
                        {"\n"}-{insight.author}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* User Journey — Notifications Management only, mirroring the Tech Pack
            Tool journey table: same shared-Table structure,
            the flat peach highlight on the Opportunity row. */}
        {(c.slug === "atlas" || c.slug === "atlas2") && (
          <div className="mt-16">
            <h3 className="h3 mb-4">User journey: where the experience broke down</h3>
            <p className="mb-8 text-lg leading-relaxed text-muted-foreground">
              The opportunity was to reduce the work between receiving an alert and acting on it.
            </p>
            <div className="journey-table">
              <Table className="min-w-[820px]">
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="w-[140px] text-foreground font-semibold">{"\u00a0"}</TableHead>
                    {["Receive", "Find", "Decide", "Act", "Follow up"].map((stage) => (
                      <TableHead key={stage} className="text-foreground font-semibold">
                        {stage}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {(
                    [
                      {
                        label: "Goal",
                        cells: [
                          "Stay informed",
                          "Find relevant alert",
                          "Identify priority",
                          "Take action",
                          "Track progress",
                        ],
                      },
                      {
                        label: "Action",
                        cells: [
                          "Receive many notifications",
                          "Scroll/search",
                          "Determine importance",
                          "Open product/task",
                          "Monitor next steps",
                        ],
                      },
                      {
                        label: "Pain",
                        cells: [
                          "Notification overload",
                          "Important alerts buried",
                          "No prioritization",
                          "Missed alerts",
                          "Repeated checking",
                        ],
                      },
                      {
                        label: "Emotion",
                        cells: [
                          "Mildly Frustrated",
                          "Frustrated",
                          "Uncertain",
                          "Exhausted",
                          "Neutral /Unimpressed",
                        ],
                        tones: [
                          "bg-emotion-amber",
                          "bg-emotion-orange",
                          "bg-emotion-yellow",
                          "bg-emotion-crimson",
                          "bg-emotion-lime",
                        ],
                      },
                      {
                        label: "Opportunity",
                        strong: true,
                        cells: [
                          "Filter",
                          "Organize",
                          "Prioritize",
                          "Control",
                          "Personalize",
                        ],
                      },
                    ] as { label: string; cells: string[]; strong?: boolean; tones?: string[] }[]
                  ).map((row) => {
                    // The highlighted row wears the same flat peach as the cards
                    // and banners, with the site's amber drop and no outline.
                    return (
                      <TableRow
                        key={row.label}
                        className={
                          row.strong
                            ? "study-peach"
                            : "hover:bg-table-hover"
                        }
                      >
                        <TableHead
                          className={cn(
                            "text-foreground font-semibold whitespace-pre-line",
                            row.strong && "shadow-amber-band",
                          )}
                        >
                          {row.label}
                        </TableHead>
                        {row.cells.map((cell, i) => (
                          <TableCell
                            key={i}
                            className={cn(
                              "text-foreground/90",
                              row.strong && "font-semibold shadow-amber-band",
                            )}

                          >
                            {row.tones ? (
                              <span className="inline-flex items-center gap-2">
                                <span
                                  aria-hidden
                                  className={cn(
                                    "inline-block h-[11px] w-[11px] shrink-0 rounded-full",
                                    row.tones[i],
                                  )}
                                />
                                {cell}
                              </span>
                            ) : (
                              cell
                            )}
                          </TableCell>
                        ))}
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>

            {/* Design opportunity — the same flat peach surface the Notifications
                flow band wears, with the site's amber drop. */}
            <div className="mt-8">
              <h4 className="h4">Design opportunity</h4>
              <div className="study-peach relative mt-3 max-w-full overflow-hidden rounded-xl text-card-foreground shadow-amber-band px-6 py-5">
                <div className="statement-line relative z-10 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-card-foreground">
                  {[
                    "Right notification",
                    "Right user",
                    "Right level",
                    "Right channel",
                  ].map((step, i) => (
                    <span key={step} className="flex items-center gap-x-3">
                      {i > 0 && (
                        <span aria-hidden className="text-muted-foreground">
                          →
                        </span>
                      )}
                      <span>{step}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Notifications Management: no rule below the Design opportunity pill. */}
        {c.slug === "atlas2" && (
          <div className="mx-auto max-w-[1080px] px-6 md:px-10"><div className="rule" /></div>
        )}

        {/* Survey */}
        {c.slug === "solace" && (
          <div className="mt-16">
            <h3 className="font-serif text-3xl md:text-4xl mb-6 font-normal">Survey</h3>
            <p className="text-lg leading-relaxed text-foreground/85 mb-6">
              I ran a short survey with fashion designers and product developers to understand how they currently build and manage tech packs. The survey informed the decision to develop this feature as part of the UX Strategy. The responses clarified the biggest pain points, the tools in use, and where a dedicated platform could save the most time.
            </p>
            {c.survey && c.survey.trim() !== "" && (
              <div
                className="text-lg leading-relaxed text-foreground/85 space-y-4 [&_strong]:font-semibold [&_strong]:text-foreground"
                dangerouslySetInnerHTML={{
                  __html: c.survey
                    .split("\n\n")
                    .map((p) => `<p>${p}</p>`)
                    .join(""),
                }}
              />
            )}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {surveyImages.map((img) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setZoomImg(img.src)}
                  className="group block w-full overflow-hidden rounded-sm border-border bg-secondary p-4 transition-colors hover:border-foreground/40 cursor-zoom-in border-orange-200 border-0"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          </div>
        )}
        {c.slug === "solace" && (
          <div className="mt-16">
            <h3 className="font-serif text-2xl md:text-3xl mb-6 font-normal">Personas</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {[
                {
                  name: "Product Development Manager",
                  goals: [
                    "Manage end-to-end product lifecycle from design to production",
                    "Coordinate between design, client, and manufacturing teams",
                    "Track changes and maintain version control across all documents",
                  ],
                },
                {
                  name: "Technical / Fashion Designer\u200b",
                  goals: [
                    "Create detailed sketches and CAD designs efficiently",
                    "Organize materials, trims, and labels in one place",
                    "Communicate design changes to stakeholders seamlessly",
                  ],
                },
                {
                  name: "Client\u00a0",
                  goals: [
                    "Review and approve designs and techpacks in real time",
                    "Request changes and provide feedback directly on documents",
                    "Stay informed about production progress and updates",
                  ],
                },
                {
                  name: "Manufacturing Factory User",
                  goals: [
                    "Receive complete and accurate techpacks for production",
                    "Access BOMs, material specs, and design details easily",
                    "Clarify requirements and communicate back to the brand",
                  ],
                },
              ].map((persona) => (
                <div
                  key={persona.name}
                  className="study-peach relative rounded-xl text-card-foreground shadow-amber-band p-6 overflow-hidden"
                >
                  <div className="relative z-10">
                    <h4 className="font-semibold leading-none tracking-tight text-lg mb-4 whitespace-pre-line">
                      {persona.name}
                    </h4>
                    <ul className="list-disc list-inside text-sm text-card-foreground space-y-2">
                      {persona.goals.map((goal, idx) => (
                        <li key={idx}>{goal}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {c.slug === "solace" && (
          <div className="mt-16">
            <h3 className="font-serif text-2xl md:text-3xl mb-3 font-normal">User Journey</h3>
            <p className="flex flex-wrap items-baseline gap-x-8 gap-y-1 mb-6 text-sm text-muted-foreground">
              <span className="font-medium text-foreground">{"\n"}</span>
              <span>{"\n"}</span>
            </p>
            <div className="mb-8">
              <h4 className="h4">{"Current workflow"}</h4>
              <div className="study-peach relative mt-3 max-w-full overflow-hidden rounded-xl text-card-foreground shadow-amber-band px-6 py-5">
                <p className="statement-line relative z-10 text-center text-card-foreground">
                  {"Scattered information → Manual work → Repeated updates → Version confusion Product"}
                </p>
              </div>
              <h4 className="h4 mt-[80px]">{"Development Manager / Technical Fashion Designer"}</h4>
              <p className="mt-3 text-lg leading-relaxed text-foreground/85">
                {"From scattered product information to a production-ready Tech Pack"}
              </p>
            </div>
            <div className="journey-table">
              <Table className="min-w-[820px]">
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="w-[140px] text-foreground font-semibold">{"\u00a0"}</TableHead>
                    {["Gather", "Build", "Cost", "Review", "Share", "Update"].map((stage) => (
                      <TableHead key={stage} className="text-foreground font-semibold">
                        {stage}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {(
                    [
                      {
                        label: "Goal",
                        cells: [
                          "Find product details",
                          "Create Tech Pack",
                          "Add BOM + costs",
                          "Align stakeholders",
                          "Send to factory",
                          "Manage changes",
                        ],
                      },
                      {
                        label: "Pain",
                        cells: [
                          "Scattered data",
                          "Duplicate work",
                          "Errors + rework",
                          "Communication gaps",
                          "Version confusion",
                          "Repeated updates",
                        ],
                      },
                      {
                        label: "Emotion",
                        cells: [
                          "Overwhelmed",
                          "Frustrated",
                          "Drained",
                          "Uncertain",
                          "Relieved",
                          "Exhausted",
                        ],
                        tones: [
                          "bg-emotion-amber",
                          "bg-emotion-orange",
                          "bg-emotion-vermilion",
                          "bg-emotion-yellow",
                          "bg-emotion-green",
                          "bg-emotion-crimson",
                        ],
                      },
                      {
                        label: "Opportunity",
                        strong: true,
                        cells: [
                          "Centralize",
                          "Connect",
                          "Automate",
                          "Collaborate",
                          "Standardize",
                          "Version",
                        ],
                      },
                    ] as { label: string; cells: string[]; strong?: boolean; tones?: string[] }[]
                  ).map((row) => {
                    // The highlighted row wears the same flat peach as the cards
                    // and banners, with the site's amber drop and no outline.
                    return (
                      <TableRow
                        key={row.label}
                        className={
                          row.strong
                            ? "study-peach"
                            : "hover:bg-table-hover"
                        }
                      >
                        <TableHead
                          className={cn(
                            "text-foreground font-semibold whitespace-pre-line",
                            row.strong && "shadow-amber-band",
                          )}
                        >
                          {row.label}
                        </TableHead>
                        {row.cells.map((cell, i) => (
                          <TableCell
                            key={i}
                            className={cn(
                              "text-foreground/90",
                              row.strong && "font-semibold shadow-amber-band",
                            )}

                          >
                            {row.tones ? (
                              <span className="inline-flex items-center gap-2">
                                <span
                                  aria-hidden
                                  className={cn(
                                    "inline-block h-[11px] w-[11px] shrink-0 rounded-full",
                                    row.tones[i],
                                  )}
                                />
                                {cell}
                              </span>
                            ) : (
                              cell
                            )}
                          </TableCell>
                        ))}
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </div>
        )}
      </section>

      <Dialog open={!!zoomImg} onOpenChange={(o) => !o && setZoomImg(null)}>
        <DialogContent className="max-w-5xl p-2 bg-background">
          {zoomImg && <img src={zoomImg} alt="Survey result" className="w-full h-auto" />}
        </DialogContent>
      </Dialog>

      {(c.slug !== "atlas" && c.slug !== "atlas2") && (
        <div className="mx-auto max-w-[1080px] px-6 md:px-10"><div className="rule" /></div>
      )}

      {/* Strategy / Workshop */}
      <section id={c.slug === "affiliate-platform-redesign" ? "workshop" : "strategy"} className="mx-auto max-w-[1080px] px-6 md:px-10 py-24 scroll-mt-24" style={{ display: (c.slug === "atlas" || c.slug === "atlas2" || c.slug === "fjord") ? "none" : undefined }}>
        <h2 className="font-serif text-4xl md:text-5xl mb-8 font-normal">{c.strategySectionTitle || ((c.slug === "atlas" || c.slug === "atlas2") ? "\n" : "Strategy")}</h2>
        {(c.slug !== "atlas" && c.slug !== "atlas2") && (
          <h3 className="font-serif text-3xl mb-6 font-medium">{c.slug === "solace" ? "Vision" : (c.strategySectionSubtitle || "Product + Design Strategy")}</h3>
        )}

        {(c.slug !== "atlas" && c.slug !== "atlas2") && (
          <p className="text-lg leading-relaxed text-foreground/85 mb-8 whitespace-pre-line">
            {c.slug === "affiliate-platform-redesign" 
              ? "This workshop was not a typical design thinking workshop. It was customized based on the project and the available information to make the most of the one and a half days we had.\nI designed and facilitated a 1.5-day workshop with 2 stakeholders and leadership, product, and engineering. Deliberately front-loading the survey data so we prioritized from evidence, not opinion.\u00a0"
              : (c.slug === "solace" ? "Building an efficient and automated PLM ecosystem that reduces operational expenses, builds standardized workflows, and improves margins.\n" : "This workshop was not a typical design thinking workshop. It was customized based on the project and the available information to make the most of the one and a half days we had. I made sure to schedule the survey beforehand so we had the survey data before we conducted the workshop, and also made sure we had all the supplies needed for the workshop.")
            }
          </p>
        )}

        {c.slug === "solace" && (
          <div className="dark:bg-white rounded-sm p-6 md:p-10 flex justify-center mt-12">
            <img
              src={uxStrategyImg.url}
              alt="UX Strategy diagram showing Business Goals and User Goals converging into UX Strategy: Centralize, Connect, Collaborate"
              className="w-[50.78%] h-auto"
            />
          </div>
        )}

        {c.slug === "solace" && (
          <>
            <div className="my-12">
              <h4 className="font-serif text-2xl md:text-3xl mb-6 font-normal">Goals</h4>
              <div className="overflow-hidden rounded-sm border border-foreground/20">
                <Table>
                  <TableHeader>
                    <TableRow className="border-b border-foreground/20 hover:bg-transparent">
                      <TableHead className="text-foreground font-semibold">User Goals&nbsp;</TableHead>
                      <TableHead className="text-foreground font-semibold">Business Goals</TableHead>
                      <TableHead className="text-foreground font-semibold">Expected Result</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow className="border-b border-foreground/10 hover:bg-table-hover">
                      <TableCell className="text-foreground/90">Stop hunting for details across scattered files.</TableCell>
                      <TableCell className="text-foreground/90">Reduce rework and manual error/data entry</TableCell>
                      <TableCell className="text-foreground/90">Lower accounting errors, automation</TableCell>
                    </TableRow>
                    <TableRow className="border-b border-foreground/10 hover:bg-table-hover">
                      <TableCell className="text-foreground/90">Change something once, not in ten documents.</TableCell>
                      <TableCell className="text-foreground/90">Cut cycle time.</TableCell>
                      <TableCell className="text-foreground/90">Reduced time on task,{"\n"}automation</TableCell>
                    </TableRow>
                    <TableRow className="border-b border-foreground/10 hover:bg-table-hover">
                      <TableCell className="text-foreground/90">Keep clients/factories current in real time.</TableCell>
                      <TableCell className="text-foreground/90">Real-time collaboration, communication & updates</TableCell>
                      <TableCell className="text-foreground/90">Increased speed{"\n"}& workflow efficiency</TableCell>
                    </TableRow>
                    <TableRow className="border-b border-foreground/10 hover:bg-table-hover">
                      <TableCell className="text-foreground/90">Repurpose & reuse existing designs (CAD, tech pack files)&nbsp;</TableCell>
                      <TableCell className="text-foreground/90">Reduce OpEx and time.</TableCell>
                      <TableCell className="text-foreground/90">Increased speed,{"\n"}reduced expenses&nbsp;</TableCell>
                    </TableRow>
                    <TableRow className="border-b border-foreground/10 hover:bg-table-hover">
                      <TableCell className="text-foreground/90">Track all changes easily&nbsp;</TableCell>
                      <TableCell className="text-foreground/90">Provide transparency and traceability in PLM&nbsp;</TableCell>
                      <TableCell className="text-foreground/90">Trust, User satisfaction&nbsp;</TableCell>
                    </TableRow>
                    <TableRow className="border-b border-foreground/10 hover:bg-table-hover">
                      <TableCell className="text-foreground/90">Share finalized product documents with factories and clients</TableCell>
                      <TableCell className="text-foreground/90">Standardize the process&nbsp;&nbsp;</TableCell>
                      <TableCell className="text-foreground/90">User satisfaction, Client retention{"\u00a0"}</TableCell>
                    </TableRow>
                    <TableRow className="border-b border-foreground/10 hover:bg-table-hover">
                      <TableCell className="text-foreground/90">Modify CAD and tech pack files in the platform&nbsp;&nbsp;</TableCell>
                      <TableCell className="text-foreground/90">Users don't leave the platform, Differentiator from the competitors</TableCell>
                      <TableCell className="text-foreground/90">Time spent on the platform,{"\n"}retain & attract new clients{"\u00a0"}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </div>
            <h4 className="font-serif text-2xl md:text-3xl mb-6 font-normal">Plan</h4>
            <p className="text-lg leading-relaxed text-foreground/85 whitespace-pre-line">
              <strong>1. Centralize</strong>{"\n"}
              <strong>Building Libraries (Quick Win) -</strong>{"\u00a0"}To show the collection of all the Tech Pack and CAD files which get added to individual products already available on the platform,{"\u00a0"}Build the Material & Trims library so it can be added to products directly and eliminate related manual data entry and paperwork.{"\n"}
              {"\u00a0"}{"\n"}
              <strong>2. Connect</strong>{"\u00a0"}{"\u00a0"}{"\n"}
              <strong>Automation -</strong> Transition from pre-production to production stage came with a lot of manual work entering the material and trims details manually. In addition to that, you have to add the costs for the product and create a bill of materials, which was a time-consuming task and calculation errors occurred frequently.{"\u00a0"}{"\u00a0"}{"\u00a0"}{"\n"}
              Connecting all the different parts of the platform to talk to each other and connect the workflow from pre-production to production stage, enabling ease of handling the process, documents, cost sheet, changes in product, and collaboration with clients, factories, and internally to make the workflow better and efficient.{"\n"}
              {"\u00a0"}{"\u00a0"}{"\n"}
              <strong>3. Collaboration</strong>{"\u00a0"}{"\n"}
              <strong>Standardization -</strong> Bridge the gap between pre-production and production stage of a product lifecycle. There is a need for a standardized document that will contain all the details of the product, like designs, materials, trims, and detailed instructions, which can be sent to the manufacturing factory. If there are modifications to the details, then a new version of the document will be created and sent to the factories, making it easier to track changes and communicate them to the factories.{"\u00a0"}
              {"\n\n"}
              Design ran ahead of engineering. Each work stream was researched, designed, and reviewed to sign-off, then handed to development{"\u00a0"} and while it was being built, I designed the next one. The eight weeks below are a single pipeline, not sequential phases; design and build overlap throughout.Following is the Build & release sequence.
            </p>
            <div className="mt-12">
              <Accordion type="single" collapsible className="w-full">
                {[
                  {
                    id: "work-stream-1",
                    title: "CAD & Techpack Library",
                    pillar: "Centralize",
                    timing: "Week 1",
                    quickWin: "Yes",
                    objective:
                      "To bring all the CAD & Tech pack files used for products on the platform at one place so it can be reused and repurposed for other projects.",
                    why: "The foundation of this project is CAD & Tech Pack as they play a crucial part in garment manufacturing and data already being present on the platform was a logical first step to start with building libraries. The Tech pack Editor tool is dependent on the data of the library.",
                  },
                  {
                    id: "work-stream-2",
                    title: "Materials & Trims Library",
                    pillar: "Centralize",
                    timing: "Week 2nd",
                    quickWin: "Partially",
                    objective:
                      "Adding the details of the Material and trims from the catalog manually to the excel sheets and then uploading the document on the platform for the respective product.",
                    why: "As CAD & Tech pack libraries were ready, it just used the same UI structure for the Library just with the difference of details form. This completes the Centralization part which is the foundation of the whole project and the Bill of material part has dependency on this one as well as the Tech pack Editor tool.",
                  },
                  {
                    id: "work-stream-3",
                    title: "Bill of Materials",
                    pillar: "Connect",
                    timing: "Week 3rd",
                    quickWin: "No",
                    objective:
                      "Getting rid of manual calculations and data updates and the excel sheets, modifying any details needed to be updated and uploaded in the platform each time.",
                    why: "The Bill of Materials details comes from Material & Trims library so we have data to build the costsheet for a product.",
                  },
                  {
                    id: "work-stream-4",
                    title: "Tech Pack Editor Tool",
                    pillar: "Connect & Collaborate",
                    timing: "Week 4th to 7th",
                    quickWin: "No",
                    objective:
                      "Keeping users in the platform, Not having to gather multiple documents scattered around to get the product ready for the production.",
                    why: "This part/tool brings everything together, at this point all the information is available and the ability to create a standardized document for the factories.",
                  },
                  {
                    id: "work-stream-5",
                    title: "Standardized Document & Comments",
                    pillar: "Connect & Collaborate",
                    timing: "Week 8th",
                    quickWin: "No",
                    objective:
                      "Create a standardized production document with all the details required for the factories to manufacture which can be updated & shared. Adding communication layer for the document and the updation of document.",
                    why: "The last piece was taking all the information from CAD, Tech pack, Material and trims details, BOM and creating an output file using the techpack tool and version if there are any revisions to keep everyone updated files and the comments. Comments functionality existed on the platform, the communication part is needed around the standardized document part of the tool so it was enabled at this point.",
                  },
                ].map((ws) => (
                  <AccordionItem key={ws.id} value={ws.id}>
                    <AccordionTrigger className="text-lg leading-relaxed text-foreground/85 font-bold">{ws.title}</AccordionTrigger>
                    <AccordionContent>
                      <div className="overflow-hidden rounded-md border border-border">
                        <table className="w-full text-sm">
                          <tbody>
                            {[
                              ["Pillar", ws.pillar],
                              ["Timing", ws.timing],
                              ["Quick win?", ws.quickWin],
                              ["Objective", ws.objective],
                              ["Why now & Dependency", ws.why],
                            ].map(([label, value]) => (
                              <tr key={label} className="border-b border-border last:border-b-0 align-top">
                                <th className="w-1/3 md:w-1/4 bg-muted/40 text-left font-semibold text-foreground p-3 border-r border-border">
                                  {label}
                                </th>
                                <td className="p-3 text-foreground/80 leading-relaxed">{value}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </>
        )}

        {c.strategy.productGoals.workshopAttendees?.trim() && c.strategy.productGoals.workshopSchedule?.trim() ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            <div>
              <h4 className="font-serif text-2xl mb-4 font-medium">{"\n"}</h4>
              <p
                className="text-lg leading-relaxed text-foreground/85 whitespace-pre-line [&_strong]:font-semibold [&_strong]:text-foreground"
                dangerouslySetInnerHTML={{ __html: c.strategy.productGoals.workshopAttendees }}
              />
            </div>
            <div>
              <h4 className="font-serif text-2xl mb-4 font-medium">{"\n"}</h4>
              <p
                className="text-lg leading-relaxed text-foreground/85 whitespace-pre-line [&_strong]:font-semibold [&_strong]:text-foreground"
                dangerouslySetInnerHTML={{ __html: c.strategy.productGoals.workshopSchedule }}
              />
            </div>
          </div>
        ) : c.slug === "affiliate-platform-redesign" ? null : (
          <p
            className="text-lg leading-relaxed text-foreground/85 mb-12 [&_strong]:font-semibold [&_strong]:text-foreground whitespace-pre-line"
            dangerouslySetInnerHTML={{ __html: c.strategy.productGoals.intro }}
          />
        )}

        {c.slug === "fjord" && (
          <div className="bg-secondary rounded-sm p-6 md:p-10 flex justify-center">
            <img
              src={uxStrategyImg.url}
              alt="UX Strategy diagram showing Business Goals and User Goals converging into UX Strategy: Centralize, Connect, Collaborate"
              className="w-[50.78%] h-auto"
            />
          </div>
        )}



        {(c.slug === "affiliate-platform-redesign") && (
          <div className="contents">
            <div className="mt-[50px]">
              <h3 className="font-serif text-4xl md:text-5xl mb-8 font-normal">Empathize &{"\u00a0"}Define</h3>
              <p className="text-lg leading-relaxed text-foreground/85 mb-8">
                The workshop started with a walkthrough of the Affiliate website and{"\u00a0"}the problems with the site.{"\u00a0"}We defined the personas and went through survey responses.
              </p>
              <div className="overflow-hidden rounded-sm bg-secondary p-2 mb-[72px]">
                <img src={defineImg1.url} alt="Affiliate workshop define session reviewing survey results" className="w-full h-auto object-contain" />
              </div>
              <div>
                <h2 className="font-serif text-3xl mb-6 font-medium">Why redesign?</h2>
                <p className="text-lg leading-relaxed text-foreground/85 mb-6 whitespace-pre-line">
                  {"My first step before starting any project is to understand: why are we doing this project?\nSo I asked the same question to the Product Manager and the Stakeholders. The reasons the affiliate website needs to be redesigned are as follows.\n"}
                </p>
                <div className="text-lg leading-relaxed text-foreground/85 whitespace-pre-line mb-0">
                  <p>{c.goal}</p>
                </div>
              </div>
              <div className="mt-[15px] rounded-sm relative overflow-hidden px-6 md:px-16 py-16 text-foreground dark:text-primary">
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-50"
                  style={{ backgroundImage: `url(${ampBgPersona.url})` }}
                />
                <div className="absolute inset-0 bg-white/10 backdrop-blur-md" />
                <div className="relative z-10">
                  <h3 className="font-serif text-3xl mb-6 font-normal flex items-center gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-azure/85"><KeyRound className="h-5 w-5 text-azure-foreground" aria-hidden="true" /></span>Problems to Opportunity</h3>
                  <div className="border-l border-[#0068FF] dark:border-primary/70 pl-8 md:pl-12 max-w-3xl mx-auto">
                    <blockquote className="text-[18px] leading-relaxed text-left whitespace-pre-line">
                      {"The codebase was too old, no fix could ship without a full rebuild. That constraint reframed the brief: this wasn't a UI refresh, it was a chance to rethink workflows that had calcified around a broken tool for 25 years.\n\nThe rebuild tackled 6 things at once:"}
                    </blockquote>
                  </div>
                  <AffiliateProblemsOpportunityCards />
                </div>
              </div>

              <h3 className="font-serif text-2xl md:text-3xl mt-[100px] mb-6 font-normal">Understanding User Groups</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-[10px] mb-10">
                  {[
                    {
                      name: "Political Sales Manager / Sales Planner\n",
                      usage: 2,
                      dependency: 3,
                      goals: [
                        "Goal:\u00a0 Identify new business\u00a0\nFrustration:\u00a0Back to back order revisions, hard to track revision history \u0026 speed\u00a0\u00a0\nTasks:\n1. Track new orders\n2. Track revenue\n3. View order for oversight\n4. Quick identification of unaccepted orders",
                      ],
                    },
                    {
                      name: "Political Campaign Manager\n/ Support Specialist\u200b",
                      usage: 3,
                      dependency: 3,
                      goals: [
                        "Goal: Maintain makegoods business\u00a0\nFrustration:\u00a0Makegood Processing and Synchronization issue\nTasks:\n1. Review and Confirm\n2. orders in timely manner\n3. Create Makegoods\u200b\n4 .Accept orders",
                      ],
                    },
                    {
                      name: "Political & Markets Yield Team (ERC)",
                      usage: 4,
                      dependency: 4,
                      goals: [
                        "Goal: Maintaining Electronic Rate cards\nFrustration: Time consuming workarounds due to broken functionalities\nTasks:\n1. Upload, View, Download rates\n2. Keep rate cards up-to-date\n3. Report on gaps in rate cards\n4. Ensure downloaded exports and the upload template match",
                      ],

                    },
                    {
                      name: "Admin / Super User",
                      usage: 4,
                      dependency: 3,
                      goals: [
                        "Goal: Validate the affiliate site is running successfully\nFrustration: Manual account setup & updating\nTasks:\n1. Replicate all capabilities of an affiliate user\n2. Troubleshoot for affiliate user\n3. Identify discrepancies between Platform and affiliate site orders\n4. Test deployment of affiliate site changes",
                      ],

                    },
                    {
                      name: "Markets Campaign Manager",
                      usage: 4,
                      dependency: 4,
                      goals: [
                        "Goal:\u00a0Gather intel across both Linear and Digital orders\nFrustration: Version comparison broken, Exports format\n",
                        "Tasks:\n1.\u00a0 New & historical linear & digital orders\u200b\n2. Calculate Total investment/total impressions\u200b\n3.\u00a0Coordinate with AMP Account Executives\u00a0on orders/markets\u200b orders\u00a0\n4. \u200bOrder admin reference\u00a0\u00a0\n\n",
                      ],
                    },
                  ].map((persona, idx) => (
                    <div
                      key={`${persona.name}-${idx}`}
                      className="relative rounded-xl border border-azure shadow overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-white/10 backdrop-blur-md" />
                      <div className="relative p-6 text-foreground dark:text-primary">
                        <h4 className="font-semibold leading-none tracking-tight text-lg mb-4 whitespace-pre-line">
                          {persona.name}
                        </h4>
                        <div className="space-y-2 mb-5">
                          {[
                            { label: "Platform Usage", value: persona.usage },
                            { label: "Platform Dependency", value: persona.dependency },
                          ].map((bar) => (
                            <div key={bar.label}>
                              <div className="text-sm font-bold mb-2">{bar.label}</div>
                              <div className="w-[70%]">
                                <div className="grid grid-cols-4 gap-px">
                                  {Array.from({ length: 4 }).map((_, i) => (
                                    <div
                                      key={i}
                                      className={`h-2 border border-[#0068FF] dark:border-primary/70 ${
                                        i === 0
                                          ? "rounded-l-full rounded-r-none"
                                          : i === 3
                                            ? "rounded-r-full rounded-l-none"
                                            : "rounded-none"
                                      } ${
                                        i < bar.value ? "bg-[#0068FF] dark:bg-primary" : "bg-transparent"
                                      }`}
                                    />
                                  ))}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                        <ul className="text-sm text-foreground/85 dark:text-primary/85 space-y-2">
                          {persona.goals.filter((g) => g.trim()).map((goal, idx) => {
                            return (
                              <li key={idx} className="whitespace-pre-line">
                                {goal.split('\n').map((line, lIdx) => {
                                  const labelMatch = line.match(/^(Goal:|Frustration:|Tasks:|Platform Usage|Platform Dependency)\s*/);
                                  if (labelMatch) {
                                    const label = labelMatch[1];
                                    const rest = line.slice(labelMatch[0].length);
                                    return (
                                      <span key={lIdx} className="block mt-1">
                                        <span className="font-bold">{label}</span>
                                        {rest}
                                        {lIdx < goal.split('\n').length - 1 ? '\n' : ''}
                                      </span>
                                    );
                                  }
                                  return (
                                    <span key={lIdx} className="block mt-1">
                                      {line}
                                      {lIdx < goal.split('\n').length - 1 ? '\n' : ''}
                                    </span>
                                  );
                                })}
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>

              <AiPanelSurvey />

                <div className="overflow-hidden rounded-sm bg-secondary p-2">
                  <img src={defineImg2.url} alt="Affiliate workshop must have vs nice to have sticky notes" className="w-full h-auto object-contain" />
              </div>
              <p className="text-lg leading-relaxed text-foreground/85 mt-8">
                AI helped in creating clusters based on the survey data it was evaluated by the team we made sure it was covering everything and added and merged few of them together. At the end we made sure we have all the important clusters for the redesigning of the website and divided them into 2 parts 'Must have' and 'Nice to have'.
              </p>
            </div>

            <div className="mt-16">
              <h3 className="font-serif text-4xl md:text-5xl mb-8 font-normal">Ideate</h3>
              <p className="text-lg leading-relaxed text-foreground/85 mb-8">
                The second day of the workshop started with sketching. To know what ideas stakeholders have in their mind for the redesign, how do they envision the website I asked them to turn their ideas into sketches and explain their sketches to get a sense of what they consider important for redesign and also to understand the design expectations.
              </p>
              <div className="grid grid-cols-1 gap-6">
                <div className="overflow-hidden rounded-sm bg-secondary p-2">
                  <img src={ideateImg1.url} alt="Affiliate workshop participants sketching and presenting ideas" className="w-full h-auto" />
                </div>
                <div className="overflow-hidden rounded-sm bg-secondary p-2">
                  <img src={ideateImg2.url} alt="Hand-drawn UI sketches from the affiliate workshop" className="w-full h-auto" />
                </div>
              </div>
              <p className="text-lg leading-relaxed text-foreground/85 mt-8">
                {"\n"}
              </p>
            </div>

            <div className="mt-16">
              <h3 className="font-serif text-4xl md:text-5xl mb-8 font-normal">Prioritize</h3>
              <p className="text-lg leading-relaxed text-foreground/85 mb-8">
                All the attendees were given an opportunity to vote , limited to 5 votes each to get to the actually important themes. After everyone voted, I took all the sticky notes with votes and arranged them in descending order.{"\u00a0\u00a0"}
              </p>
              <div className="grid grid-cols-1 gap-6">
                <div className="overflow-hidden rounded-sm bg-secondary p-2">
                  <img src={prioritizeImg1.url} alt="Affiliate workshop voting session with sticky notes on glass wall" className="w-full h-auto object-contain" />
                </div>
                <div className="overflow-hidden rounded-sm bg-secondary p-2">
                  <img src={prioritizeImg2.url} alt="Affiliate workshop voting and prioritization matrix on glass wall" className="w-full h-auto object-contain" />
                </div>
              </div>
              <p className="text-lg leading-relaxed text-foreground/85 mt-8">
                The next step was to use the Prioritization Matrix to understand the level of effort and the impact of each card, so we had clarity about which things needed to be worked on for this project.{"\u00a0\u00a0"}
              </p>
            </div>

            <div className="mt-16">
              <h3 className="font-serif text-3xl mb-6 font-medium">Define Success Metrics{"\u00a0"}<br /></h3>
              <p className="text-lg leading-relaxed text-foreground/85 mb-8">
                {c.slug === "affiliate-platform-redesign"
                  ? "The final step was to define KPIs and how we would measure them. We converted themes into a prioritized, effort-vs-impact backlog and critically agreed on 5 success metrics before design started, so 'done' was defined up front."
                  : "The final step was to define KPIs and how we would measure them. We came up with 5 KPIs which cover all aspects of the project.\u00a0"}
              </p>
              <div className="flex justify-center">
                <div className="w-full max-w-2xl">
                  <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="font-semibold">KPIs</TableHead>
                      <TableHead className="font-semibold">How to measure</TableHead>
                      <TableHead className="font-semibold">Frequency</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>Table stakes</TableCell>
                      <TableCell>Feedback & Survey</TableCell>
                      <TableCell>Continuous&nbsp;</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Speed</TableCell>
                      <TableCell>Clarity, App Insight, Support</TableCell>
                      <TableCell>Continuous&nbsp;</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Efficiency</TableCell>
                      <TableCell>Clarity, App Insight, Support</TableCell>
                      <TableCell>Continuous&nbsp;</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Secured & less Technology Risks</TableCell>
                      <TableCell>Security Scan</TableCell>
                      <TableCell>Quarterly</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Performance Tracking</TableCell>
                      <TableCell>Power BI</TableCell>
                      <TableCell>Continuous&nbsp;</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
              </div>
            </div>

            <div className="mt-16">
              <h3 className="font-serif text-3xl mb-6 font-medium">The Team</h3>
              <p className="text-lg leading-relaxed text-foreground/85 mb-8">
                {"\n"}
              </p>
              <div className="overflow-hidden rounded-sm bg-secondary p-2">
                <img src={teamPhoto.url} alt="The project team" className="w-full h-auto object-contain" />
              </div>
              <p className="text-lg leading-relaxed text-foreground/85 mt-8">
                We wrapped up the one and a half day workshop with clear next steps and were ready to initiate the design phase.
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Hairline above the Design section on every case study. */}
      <div className="mx-auto max-w-[1080px] px-6 md:px-10"><div className="rule" /></div>

      {/* Initial Sketches */}
      <section id="design-process" className={`mx-auto max-w-[1080px] px-6 md:px-10 scroll-mt-24 ${c.slug === "solace" ? "pt-24 pb-0" : "py-24"}`}>
        <h2 className="font-serif text-4xl md:text-5xl mb-8 font-normal">Design</h2>
        {(c.slug === "atlas" || c.slug === "atlas2") && (
          <>
            <h3 className="font-serif text-3xl mb-6 font-medium">Mobile First Approach</h3>
            <p className="text-lg leading-relaxed text-foreground/85 mb-8 whitespace-pre-line">
              I always start with designing for the mobile as it really forces you to choose and prioritize the essential and core functionality. The problem here was related to one of the heuristic principle which is 'User Control and Freedom'.
Users needed an easy way to control and manage the notifications they want and should also be able to select which way they prefer to get the notifications is text or the email. 
            </p>
            <h3 className="font-serif text-3xl mt-12 mb-6 font-medium">Design Principle</h3>
            {/* Three principles as persona-style cards: the flat peach surface
                the flow band wears, with the site's amber drop. */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-[10px]">
              {[
                {
                  title: "1  Give users control",
                  body: "Users should decide what they receive and where.",
                },
                {
                  title: "2  Reduce cognitive load",
                  body: "Surface relevant notifications without forcing users through a long list.",
                },
                {
                  title: "3  Match notifications to responsibility",
                  body: "Different roles need different information.",
                },
              ].map((principle) => (
                <div
                  key={principle.title}
                  className={`${c.slug === "atlas2" ? "card-outline-orange" : "study-peach"} relative rounded-xl text-card-foreground shadow-amber-band p-6 overflow-hidden`}
                >
                  <div className="relative z-10">
                    <h4 className="font-semibold leading-none tracking-tight text-lg mb-4">
                      {principle.title}
                    </h4>
                    <p className="text-sm text-card-foreground">{principle.body}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-6">
              <div className="study-peach relative rounded-xl text-card-foreground shadow-amber-band px-6 py-5 overflow-hidden">
                <p className="statement-line relative z-10 text-center text-card-foreground">
                  {"Give Control to User = Make User Feel Empowered = Better User Experience"}
                </p>
              </div>
              {c.slug === "atlas2" && (
                <div className="mt-14 mb-4">
                  <h2 id="key-decision-heading" className="font-serif text-4xl md:text-5xl mb-8 font-normal scroll-mt-24">Key Decisions</h2>
                  <h3 className="h3 mb-6">
                    The choices that made control practical.
                  </h3>
                  <p className="text-lg leading-relaxed text-foreground/85 max-w-2xl">
                    From the structure of the settings to a navigation change prompted by engineering, these decisions shaped what users could do on mobile.
                  </p>
                  <hr className="border-foreground/15 my-10" />
                  <p className="eyebrow mb-4">Information Architecture</p>
                  <div className="flex items-baseline gap-4 mb-8">
                    <span className="font-serif text-3xl leading-none text-copy-orange-text">01</span>
                    <h4 className="font-serif text-3xl font-medium leading-tight">
                      Match the controls to the scope of the work.
                    </h4>
                  </div>
                  <p className="font-serif text-2xl leading-relaxed mb-8">
                    A company-wide setting alone could not cover someone following a few products—or one specific production stage.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                    <div>
                      <p className="eyebrow mb-3">The decision</p>
                      <p className="text-base leading-relaxed text-foreground/85">
                        I organized notification control at three levels: company, product, and lifecycle phase or stage. Users could manage a broad subscription, then narrow it to the work they needed to track.
                      </p>
                    </div>
                    <div>
                      <p className="eyebrow mb-3">The starting point</p>
                      <p className="text-base leading-relaxed text-foreground/85">
                        Users received updates across the product lifecycle without a way to choose the ones relevant to their responsibilities.
                      </p>
                    </div>
                    <div>
                      <p className="eyebrow mb-3">The trade-off</p>
                      <p className="text-base leading-relaxed text-foreground/85">
                        Granularity created more choices. Grouping notification types and reusing the same control pattern helped keep the structure understandable.
                      </p>
                    </div>
                    <div className="why-matters-highlight">
                      <p className="eyebrow mb-3 font-bold text-copy-orange-text">Why it matters</p>
                      <p className="text-base leading-relaxed text-foreground/85">
                        Control follows the user’s responsibility, from an organization down to a specific stage.
                      </p>
                    </div>
                  </div>
                </div>
              )}
              <div className="rounded-[8px] p-4 flex items-center justify-center">
                <img
                  src={atlasStrategyDiagram.url}
                  alt="Notification hierarchy diagram showing all notifications branching into company, product development, and general notifications"
                  className="w-full h-auto rounded-[8px]"
                />
              </div>
            </div>
          </>
        )}
        {c.slug !== "atlas2" && (<>
        <h3 className="font-serif text-3xl mt-12 mb-6 font-medium">
          {(c.slug === "affiliate-platform-redesign") ? "Sitemap" : (c.slug === "atlas") ? "Mid-Fidelity Wireframes" : (c.slug === "fjord" ? "Component Design\u00a0" : "Initial sketch")}
        </h3>
        <p className="text-lg leading-relaxed text-foreground/85 mb-4">
          {(c.slug === "affiliate-platform-redesign") 
            ? "The legacy site dropped users onto a bare navigation menu with too many options and numbers that were not useful. I introduced a dashboard as the new front door and mapped every screen to be sure nothing was lost in the rebuild with the limited amount of information I had from the survey data.\u00a0"
            : c.slug === "atlas"
            ? "To validate whether the design meets user needs, solves their pain points, and is usable, I made mid-fidelity wireframes."
            : (c.slug === "fjord")
            ? "This tool design demanded custom a few component and some were reused for this project . \u00a0 \u00a0"
            : "I procured the different files that the Fashion Designer/PDM used to send to the clients and the factory."
          }
        </p>
        </>)}
        {(c.slug === "fjord") && (
          <ul className="list-disc list-inside text-lg leading-relaxed text-foreground/85 mb-4 ml-1">
            <li>Segment Pill - was the main component designe apart from few more like logic switches, Include/ Exclude switch , bracket all are shown in the left side image.{"\u00a0"}{"\u00a0"}</li>
            <li>While the{"\u00a0"}Audience Segment Selector on the right side image is a reused component that adapted the requirement of the tool.{"\u00a0"}</li>
          </ul>
        )}
        {(c.slug === "solace") && (
          <ul className="list-disc list-inside text-lg leading-relaxed text-foreground/85 mb-4 ml-1">
            <li>Bill of Material (Material and trims costing file)</li>
            <li>Final CAD file</li>
            <li>Tech Pack file</li>
            <li>Fabric & Trims Catalogue&nbsp;</li>
          </ul>
        )}
        {c.slug !== "affiliate-platform-redesign" && c.slug !== "atlas" && c.slug !== "atlas2" && (
          <p className="text-lg leading-relaxed text-foreground/85 mb-10">
            {c.slug === "fjord"
              ? "The custom component built for the projects are shown below"
              : "To understand the details to get started with the initial sketches and get some inputs from users."
            }
          </p>
        )}
        {(c.slug === "affiliate-platform-redesign") && (
          <div className="mt-10 mb-10 rounded-sm relative overflow-hidden px-6 md:px-16 py-16 text-foreground dark:text-primary">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-50"
              style={{ backgroundImage: `url(${ampBgPersona.url})` }}
            />
            <div className="absolute inset-0 bg-white/10 backdrop-blur-md" />
            <div className="relative z-10">
              <h3 className="font-serif text-3xl mb-6 font-normal flex items-center gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-azure/85"><KeyRound className="h-5 w-5 text-azure-foreground" aria-hidden="true" /></span>Make the starting point useful</h3>
              <div className="border-l border-[#0068FF] dark:border-primary/70 pl-8 md:pl-12 max-w-3xl mx-auto">
                <blockquote className="text-[18px] leading-relaxed text-left whitespace-pre-line">
                  {"The legacy portal opened on a navigation menu with options and numbers that offered little value. I introduced a dashboard to give affiliates a clearer starting point, while mapping every existing screen to preserve access to their workflows.\u00a0I replaced the legacy navigation menu with a dashboard that surfaced order summaries at a glance. I mapped the existing screens to preserve access to the workflows affiliates relied on.\u00a0"}
                </blockquote>
              </div>
            </div>
          </div>
        )}
        {(c.slug === "affiliate-platform-redesign") ? (
          <button
            type="button"
            onClick={() => setZoomImg(affiliateSitemap.url)}
            className="group block w-full overflow-hidden rounded-sm bg-secondary p-2 transition-colors cursor-zoom-in"
          >
            <img
              src={affiliateSitemap.url}
              alt="Affiliate website sitemap"
              className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.01]"
              loading="lazy"
            />
          </button>
        ) : c.slug === "atlas" ? (
          <button
            type="button"
            onClick={() => setZoomImg(notificationsWireframe.url)}
            className="group block w-full overflow-hidden rounded-sm bg-secondary p-2 transition-colors cursor-zoom-in"
          >
            <img
              src={notificationsWireframe.url}
              alt="Notifications wireframe"
              className={(c.slug === "atlas" || c.slug === "atlas2") ? "w-[127.5%] mx-auto h-auto object-contain transition-transform duration-300 group-hover:scale-[1.01]" : "w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.01]"}
              loading="lazy"
            />
          </button>
        ) : c.slug === "atlas2" ? null : (
          <div className="flex flex-row gap-4 overflow-x-auto pb-2">
            {(c.slug === "fjord" ? [fjordComponentLeft, fjordComponent2] : [sketchImg1, sketchImg2, sketchImg3, sketchImg4]).map((s, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setZoomImg(s.url)}
                className={"group block flex-shrink-0 overflow-hidden rounded-sm bg-secondary p-2 transition-colors cursor-zoom-in " + (c.slug === "solace" ? "w-[24%] min-w-[196px]" : "w-[48.1%] min-w-[393px]")}
              >
                <img
                  src={s.url}
                  alt={`Initial sketch ${i + 1}`}
                  className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                  loading="lazy"
                />
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Atlas2 only: the "Scope & defaults" decision pair, placed above the
          Engineering collaboration section so the numbered decisions read
          01, 02, 03. Reference blues are converted to the copy page's orange. */}
      {c.slug === "atlas2" && (
        <section className="mx-auto max-w-[1080px] px-6 md:px-10 pt-0 pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
            <div>
              <p className="eyebrow mb-4">Scope &amp; defaults</p>
              <div className="flex items-baseline gap-4 mb-6">
                <span className="font-serif text-3xl leading-none text-copy-orange-text">02</span>
                <h3 className="font-serif text-3xl font-medium leading-tight">
                  Start with the role.
                  <br />
                  Let the person fine-tune.
                </h3>
              </div>
              <p className="font-serif text-xl leading-relaxed mb-8">
                Giving users every toggle was not enough. Configuring them all could become another job.
              </p>
              <div className="space-y-6">
                <div>
                  <p className="eyebrow mb-2">The constraint</p>
                  <p className="text-base leading-relaxed text-foreground/85">
                    The product requirements included notification templates for different user types. Template creation was part of the web experience and outside the mobile scope.
                  </p>
                </div>
                <div>
                  <p className="eyebrow mb-2">The decision</p>
                  <p className="text-base leading-relaxed text-foreground/85">
                    I designed the mobile experience around the user’s assigned role template. Users could see and adjust those preferences, rather than having to build their notification setup from scratch.
                  </p>
                </div>
                <div>
                  <p className="eyebrow mb-2">The trade-off</p>
                  <p className="text-base leading-relaxed text-foreground/85">
                    Mobile would not have full administrative parity with web. It focused on the day-to-day need: receiving relevant notifications and changing personal preferences.
                  </p>
                </div>
              </div>
            </div>
            <div className="scope-panel rounded-xl p-6 md:p-8">
              <p className="eyebrow mb-6 text-center">How the settings fit together</p>
              <div>
                {[
                  { n: "01", title: "Role template", body: "A starting set for each user type.", tag: "Created on web", active: false },
                  { n: "02", title: "Personal preferences", body: "View and adjust the assigned settings.", tag: "Available on mobile", active: true },
                  { n: "03", title: "Delivery channel", body: "Choose email or text for relevant alerts.", tag: "Available on mobile", active: false },
                ].map((step, i) => (
                  <div key={step.n}>
                    <div className={`rounded-lg p-5 ${step.active ? "scope-card-active" : "scope-card"}`}>
                      <div className="flex items-baseline gap-3">
                        <span className="font-serif text-lg leading-none text-copy-orange-text">{step.n}</span>
                        <h4 className="font-serif text-lg font-medium">{step.title}</h4>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                      <p className="eyebrow mt-3">{step.tag}</p>
                    </div>
                    {i < 2 && (
                      <div className="flex justify-center py-2 text-copy-orange-text" aria-hidden>
                        <span className="text-xl leading-none">↓</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <p className="mt-8 text-center font-serif text-xl leading-relaxed">
                Defaults establish relevance.
                <br />
                Preferences make it personal.
              </p>
            </div>
          </div>
          <div className="why-matters-highlight mt-10">
            <p className="eyebrow mb-3 font-bold text-copy-orange-text">Why it matters</p>
            <p className="text-base leading-relaxed text-foreground/85">
              A useful default reduces setup effort. Personal control remains available when responsibilities change.
            </p>
          </div>
        </section>
      )}

      {(c.slug === "atlas" || c.slug === "atlas2") && (
        <section className="mx-auto max-w-[1080px] px-6 md:px-10 pb-20">
          <p className="eyebrow mb-4">Engineering collaboration</p>
          <div className="flex items-baseline gap-4 mb-6">
            <span className="font-serif text-3xl leading-none text-copy-orange-text">03</span>
            <h3 className="font-serif text-3xl font-medium leading-tight">
              Change the navigation
              <br />
              before it becomes rework.
            </h3>
          </div>
          {c.slug === "atlas2" ? (
            /* Atlas2 only: the reference lays the two paragraphs around the
               phone screens — the serif statement on the left, the review
               note on the right, screens between them. */
            <div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-16 items-start">
                <p className="font-serif text-xl leading-relaxed">
                  The first version used tabs. An early review with the <strong><em>mobile developers</em></strong> exposed a problem with the nested pages inside them.
                </p>
                <p className="text-base leading-relaxed text-muted-foreground">
                  I reviewed the design with the developers and CTO, replaced the tabs with two entry buttons on the profile, and returned for a feasibility review before moving into usability testing.
                </p>
              </div>
              <div className="mt-10 mx-auto w-fit grid grid-cols-2 gap-10 justify-center items-start">
                <div className="w-[190px]">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <p className="eyebrow">Before / Initial direction</p>
                    <span className="eyebrow rounded-sm border border-foreground/30 px-1.5 py-0.5">V1</span>
                  </div>
                  <button type="button" onClick={() => setZoomImg(atlasTabsChanges.url)} className="group block overflow-hidden rounded-sm bg-secondary p-2 cursor-zoom-in border-0 w-full">
                    <img src={atlasTabsChanges.url} alt="Mobile notifications tab changes" className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.01]" loading="lazy" />
                  </button>
                  <p className="mt-3 font-serif text-lg font-medium leading-snug">Tabs with nested pages</p>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">The mobile developers flagged the navigation structure as a feasibility concern.</p>
                </div>
                <div className="w-[190px]">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <p className="eyebrow">After / Revised direction</p>
                    <span className="eyebrow rounded-sm border border-foreground/30 px-1.5 py-0.5">V2 ✓</span>
                  </div>
                  <button type="button" onClick={() => setZoomImg(atlasNotificationChanges.url)} className="group block overflow-hidden rounded-sm bg-secondary p-2 cursor-zoom-in border-0 w-full">
                    <img src={atlasNotificationChanges.url} alt="Mobile notification settings changes" className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.01]" loading="lazy" />
                  </button>
                  <p className="mt-3 font-serif text-lg font-medium leading-snug">Two entry points on the profile</p>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">The revised option received developer and CTO approval to proceed to testing.</p>
                </div>
              </div>
              <div className="mt-14 border-y border-foreground/20 py-6 flex flex-col md:flex-row md:items-baseline gap-3 md:gap-10">
                <p className="eyebrow shrink-0 md:w-[180px]">The trade-off</p>
                <p className="text-lg leading-relaxed text-foreground/85">
                  I moved away from the original tab structure to an approach the mobile team confirmed was feasible, while keeping both notification functions accessible.
                </p>
              </div>
            </div>
          ) : (
            <>
              <p className="text-lg leading-relaxed text-foreground/85 mb-4">
                The first version used tabs. An early review with the <strong><em>mobile developers</em></strong> exposed a problem with the nested pages inside them.
              </p>
              <p className="text-lg leading-relaxed text-foreground/85">
                I reviewed the design with the developers and CTO, replaced the tabs with two entry buttons on the profile, and returned for a feasibility review before moving into usability testing.
              </p>
              <div className="mt-10 max-w-[510px] mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-[243px_243px] sm:justify-center items-start gap-6">
                  <button type="button" onClick={() => setZoomImg(atlasTabsChanges.url)} className="group block overflow-hidden rounded-sm bg-secondary p-2 cursor-zoom-in border-0">
                    <img src={atlasTabsChanges.url} alt="Mobile notifications tab changes" className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.01]" loading="lazy" />
                  </button>
                  <button type="button" onClick={() => setZoomImg(atlasNotificationChanges.url)} className="group block overflow-hidden rounded-sm bg-secondary p-2 cursor-zoom-in border-0">
                    <img src={atlasNotificationChanges.url} alt="Mobile notification settings changes" className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.01]" loading="lazy" />
                  </button>
                </div>
              </div>
              <p className="mt-4 text-sm text-muted-foreground text-center">Iterated tab structure and profile-level notification controls based on mobile developer feedback.</p>
            </>
          )}
        </section>
      )}

      {/* AI for Ideation sits directly above Initial Design, Affiliate only. */}
      {c.slug === "affiliate-platform-redesign" && (
        <section className="mx-auto max-w-[1080px] px-6 md:px-10 scroll-mt-24">
          <AiPanelIdeation />
        </section>
      )}

      {/* Brainstorming */}
      <section className={`mx-auto max-w-[1080px] px-6 md:px-10 ${c.slug === "solace" ? "pt-[100px] pb-0" : c.slug === "affiliate-platform-redesign" ? "pt-[50px] pb-24" : c.slug === "atlas" || c.slug === "atlas2" ? "pt-0 pb-24" : "py-24"}`}>
        {c.slug === "atlas2" && (
          <p className="eyebrow mb-4">Supporting artifact</p>
        )}
        <h2 className={`font-serif mb-8 ${c.slug === "solace" ? "text-3xl font-medium" : c.slug === "affiliate-platform-redesign" ? "font-serif text-3xl mb-6 font-medium" : c.slug === "fjord" ? "font-serif text-3xl mt-12 mb-6 font-medium" : c.slug === "atlas" || c.slug === "atlas2" ? "font-serif text-3xl mb-6 font-medium" : "text-4xl md:text-5xl font-normal"}`}>{(c.slug === "affiliate-platform-redesign") ? "Initial Design" : (c.slug === "atlas2") ? "User flow: company, product, and lifecycle stage" : (c.slug === "atlas") ? "User Flow" : (c.slug === "fjord") ? "Wire-framing & Feedback" : "Brainstorming Session With Product Team"}</h2>
        {c.slug === "atlas2" && (
          <p className="text-lg leading-relaxed text-foreground/85 mb-10">The flow maps notification subscription and management across company, product, and lifecycle stage.</p>
        )}
        {(c.slug === "atlas" || c.slug === "atlas2") && (
          <>
            <h3 className="font-serif text-3xl mt-12 mb-6 font-medium">Three levels of control</h3>
            {/* Three levels as persona-style cards, matching the Design Principle
                cards: the flat peach surface and the site's amber drop. */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-[10px]">
              {[
                {
                  title: "Company",
                  body: "Control notifications across an organization.",
                },
                {
                  title: "Product",
                  body: "Subscribe to notifications for specific products.",
                },
                {
                  title: "Lifecycle",
                  body: "Control notifications by phase/stage.",
                },
              ].map((level) => (
                <div
                  key={level.title}
                  className={`${c.slug === "atlas2" ? "card-outline-orange" : "study-peach"} relative rounded-xl text-card-foreground shadow-amber-band p-6 overflow-hidden`}
                >
                  <div className="relative z-10">
                    <h4 className="font-semibold leading-none tracking-tight text-lg mb-4">
                      {level.title}
                    </h4>
                    <p className="text-sm text-card-foreground">{level.body}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* The flow band wears the flat peach sampled from the swatch, so the
                surface reads as one colour: no frosted backdrop or veil under the
                ink, just the amber rim the sample carries. */}
            <div className="mt-[10px] mb-[30px]">
              <div className="flow-band relative max-w-full overflow-hidden rounded-xl text-card-foreground shadow-amber-band px-6 py-5">
                <div className="statement-line relative z-10 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-card-foreground">
                  {[
                    "Role",
                    "Notification Template",
                    "User Preferences",
                    "Delivery Channel",
                  ].map((step, i) => (
                    <span key={step} className="flex items-center gap-x-3">
                      {i > 0 && (
                        <span aria-hidden className="text-muted-foreground">
                          →
                        </span>
                      )}
                      <span>{step}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        <p className="text-lg leading-relaxed text-foreground/85 mb-10 whitespace-pre-line">
          {(c.slug === "atlas" || c.slug === "atlas2") 
            ? "Following are the three different user flows for managing notifications for different levels Company,Product and Stage.\u00a0\u00a0" 


            : (c.slug === "affiliate-platform-redesign") 
              ? "I presented wireframes to Stakeholders, Engineering, and the PM. We discussed the assumptions the stakeholders had. I had multiple questions about the workflow of the users regarding what is crucial for them to perform their day-to-day jobs on the website.\u00a0" 
              : (c.slug === "fjord")
                ? "The reference point of the design was the tool which we are trying to replace. Some parts felt complicated specifically for the first-time users, as observed during the research phase. The process of building a segment and grouping felt complex for them. I wanted to simplify that part for both new and experienced users, so they could understand and adopt it quickly. I took the drag-and-drop approach, which was best suited for this tool."
                : "I presented my sketches to the product team using a whiteboard, as the possible solution for the feature we were building. After the feedback and discussion about the design requirements from an engineering standpoint, the concept design was good enough to kickstart the mid-fidelity wireframes and gather some user feedback."
          }
        </p>
        {c.slug === "affiliate-platform-redesign" && (
          <div className="mt-[15px] mb-10 rounded-sm relative overflow-hidden px-6 md:px-16 py-16 text-foreground dark:text-primary">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-50"
              style={{ backgroundImage: `url(${ampBgPersona.url})` }}
            />
            <div className="absolute inset-0 bg-white/10 backdrop-blur-md" />
            <div className="relative z-10">
              <h3 className="font-serif text-3xl mb-6 font-normal flex items-center gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-azure/85"><KeyRound className="h-5 w-5 text-azure-foreground" aria-hidden="true" /></span>Making the case for affiliate focus groups</h3>
              <div className="border-l border-[#0068FF] dark:border-primary/70 pl-8 md:pl-12 max-w-3xl mx-auto">
                <blockquote className="text-[18px] leading-relaxed text-left whitespace-pre-line">
                  {"The stakeholders did not have answers to many of my questions as well as they had some of their own question, so I pushed for a session with all the main affiliates to understand their workflow, which would provide insights and avoid any assumption-based decisions that might affect their workflow negatively or create obstacles for them."}
                </blockquote>
              </div>
            </div>
          </div>
        )}
        {(c.slug === "affiliate-platform-redesign") ? (
          <button
            type="button"
            onClick={() => setZoomImg(fjord2InitialDesign.url)}
            className="group block w-full overflow-hidden rounded-sm bg-secondary p-2 cursor-zoom-in border-0"
          >
            <img src={fjord2InitialDesign.url} alt="Initial design" className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.01]" loading="lazy" />
          </button>
        ) : (c.slug === "atlas" || c.slug === "atlas2") ? (
          <>
            <button
              type="button"
              onClick={() => setZoomImg(atlasTaskFlow.url)}
              className="group block w-full overflow-hidden rounded-sm p-2 cursor-zoom-in border-0"
            >
              <img src={atlasTaskFlow.url} alt="User task flow for notification subscription and management" className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.01]" loading="lazy" />
            </button>
          </>
        ) : (
          <>
            {c.slug !== "fjord" && (
              <button
                type="button"
                onClick={() => setZoomImg(brainstormingImg)}
                className="group block w-full overflow-hidden rounded-sm border-border bg-secondary p-4 transition-colors hover:border-foreground/40 cursor-zoom-in border-orange-200 border-0"
              >
                <img
                  src={brainstormingImg}
                  alt="Whiteboard from brainstorming session with the product team"
                  className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                  loading="lazy"
                />
              </button>
            )}
            {c.slug === "fjord" && (
              <button
                type="button"
                onClick={() => setZoomImg(brainstormingAudienceBuilder.url)}
                className="group block w-full overflow-hidden rounded-sm border-border bg-secondary p-4 transition-colors hover:border-foreground/40 cursor-zoom-in border-0"
              >
                <img
                  src={brainstormingAudienceBuilder.url}
                  alt="Audience builder brainstorming screens"
                  className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                  loading="lazy"
                />
              </button>
            )}
          </>
        )}
        {c.slug === "affiliate-platform-redesign" && (
          <AiPanelTestingInitialCopy />
        )}
        {c.slug === "solace" && (
          <>
            <h3 className="font-serif text-3xl mt-[100px] mb-6 font-medium">Low Fidelity Wireframes</h3>
            <p className="text-lg leading-relaxed text-foreground/85 whitespace-pre-line mb-[50px]">Creating low fidelity wireframes helps me focus on the visual consistency and hierarchy before applying styles. In these wireframes, I tried to incorporate common design patterns that have been tested on our competitors' product, or included elements that directly address users' goals, needs, and frustrations. Once I had a visual direction of the layout, I started to add more details and precisions to the sketches by turning them into mid-fidelity wireframes.</p>
          </>
        )}
      </section>
      {c.slug === "fjord" && (
        <>
          {/* User Flow */}
          <section className="mx-auto max-w-[1080px] px-6 md:px-10 py-24">
            <h2 className="font-serif text-4xl mb-8 md:text-3xl font-normal">User flow</h2>
            <p className="text-lg leading-relaxed text-foreground/85 mb-10">
              There were 2 main flow of users which I needed to design for. By creating task flows that center on the key functions of the Audience builder tool — First, to generate a custom segment for client and use the created segment to 4 different flows as per requirement on for building a schedule for their campaign, create a Container, use it for Addressable campaign or Audience guaruntee.Second one is to search for the existing list of custom build audience copy the segment and modify it to use it. Below is the flow for 2 tasks.
            </p>
            <Carousel opts={{ loop: true }} className="relative group">
              <CarouselContent>
                {[audienceFlowCreateNew, audienceFlowCopyModify].map((img, i) => (
                  <CarouselItem key={i}>
                    <button
                      type="button"
                      onClick={() => setZoomImg(img.url)}
                      className="block w-full overflow-hidden rounded-sm border border-border bg-secondary cursor-zoom-in"
                    >
                      <img
                        src={img.url}
                        alt={`User flow ${i + 1}`}
                        className="w-full h-auto object-contain"
                        loading="lazy"
                      />
                    </button>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CarouselNext className="right-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CarouselDots />
            </Carousel>
          </section>
        </>
      )}

      {(c.slug !== "atlas" && c.slug !== "atlas2" && c.slug !== "solace" && c.slug !== "fjord") && (
        <div className="mx-auto max-w-[1080px] px-6 md:px-10"><div className="rule" /></div>
      )}


      {(c.slug === "affiliate-platform-redesign") && (
        <section id="qualitative-research" className="mx-auto max-w-[1080px] px-6 md:px-10 py-24 scroll-mt-24">
              <h3 className="font-serif text-3xl mb-6 font-medium">Qualitative Research – Focus Groups</h3>
              <p className="text-lg leading-relaxed text-foreground/85 mb-4 whitespace-pre-wrap">
                I was able to get stakeholders to arrange meetings with 5 different affiliates,{"\u00A0"}each with 5–10 people from their organization. We collectively came up with the questions we wanted to ask affiliates.{"\u00A0"}
                <a href="https://docs.google.com/document/d/1QNgsJY8tiK6sr_Hl4HzbIyaKk_U5N01bvP8huFwtLsI/edit?usp=sharing" target="_blank" rel="noopener noreferrer" className="font-bold underline">Click here</a>{"\u00A0"}
                to see the list of questions for the focus group.{"\u00A0"}

                {"\n\n"}Watching the work overturned assumptions we'd carried into the project.
              </p>
              <ul className="list-disc list-outside pl-6 text-lg leading-relaxed text-foreground/85 mb-6 space-y-3">
                <li>Stakeholders assumed affiliates did not need the D, V, P, and C symbols, but in session after session these proved very important for identifying whether someone was working on an order.</li>
                <li>The sessions surfaced the real cost of the old system. Over recent years, affiliates had lost roughly <strong>around $2.5M in business to orders that slipped through unnoticed</strong>{"\u00A0"}there was no clear way to see whether someone was already working an order, so orders were dropped.</li>
                <li>Order revisions from the Ampersand side - staff sending revision after revision before affiliates could open them caused problems for affiliates in understanding what had changed, and needed to be restricted.</li>
              </ul>
              <div className="relative overflow-hidden rounded-sm px-6 md:px-16 py-16 text-foreground dark:text-primary mx-auto my-[50px]">
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-50"
                  style={{ backgroundImage: `url(${ampBgPersona.url})` }}
                />
                <div className="absolute inset-0 bg-white/10 backdrop-blur-md" />
                <blockquote className="relative z-10 max-w-3xl mx-auto text-[18px] leading-relaxed text-left whitespace-pre-line">
                  <div className="border-l border-[#0068FF] dark:border-primary/70 pl-8 md:pl-12">
                    {"The survey results surprised us that, the most respondents were satisfied, and some answered as very satisfied. During a session with one of the affiliates, they said,\n\n"}<strong><em>&quot;We like it as it is, we don't want it to change.&quot;</em></strong>{"\n\n\nBecause the site is very old, the users are so used to it ; even with the workarounds. Change is very hard for them after learning to operate with all the workarounds turned into user habits built over years of using the website\n\n\n"}<span className="flex items-center gap-3 font-serif text-3xl mb-[30px] font-medium"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-azure/85"><KeyRound className="h-5 w-5 text-azure-foreground" aria-hidden="true" /></span>The Real Problem</span>{"\nThe hardest constraint wasn't technical. Users were satisfied because they'd normalized the workarounds, so the risk wasn't a worse tool ; it was rejection of a better one."}
                  </div>
                  <AffiliateRealProblemCards />
                  <strong className="block pl-8 md:pl-12">So, I designed for a gradual adoption rather than dramatic change.</strong>
                </blockquote>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="overflow-hidden rounded-sm bg-secondary p-2">
                  <img src={focusGroupScreenshot.url} alt="Focus group video call session" className="w-full h-auto object-contain" />
                </div>
                <div className="overflow-hidden rounded-sm bg-secondary p-2 flex items-center">
                  <img src={focusGroupScreenshot2.url} alt="Affiliate site discussion focus group" className="w-full h-auto object-contain" />
                </div>
              </div>
              <div className="mt-10 mb-10 rounded-sm relative overflow-hidden px-6 md:px-16 py-16 text-foreground dark:text-primary">
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-50"
                  style={{ backgroundImage: `url(${ampBgPersona.url})` }}
                />
                <div className="absolute inset-0 bg-white/10 backdrop-blur-md" />
                <div className="relative z-10">
                  <h3 className="font-serif text-3xl mb-6 font-normal flex items-center gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-azure/85"><KeyRound className="h-5 w-5 text-azure-foreground" aria-hidden="true" /></span>Prioritize familiarity during the transition</h3>
                  <div className="border-l border-[#0068FF] dark:border-primary/70 pl-8 md:pl-12 max-w-3xl mx-auto">
                    <blockquote className="text-[18px] leading-relaxed text-left whitespace-pre-line">
                      {"Focus groups revealed that users depended on familiar conventions, even when the underlying workflows were inefficient. I preserved cues such as D/V/P/C indicators and 24-hour time while prioritizing broken workflows and order visibility. This balanced meaningful improvements with the effort required to adopt the rebuilt portal."}
                    </blockquote>
                  </div>
                </div>
              </div>
              <p className="mt-[30px] text-lg leading-relaxed text-foreground/85 mb-8">Research directly drove these decisions.</p>
              <div className="overflow-hidden rounded-sm border border-foreground/20 mb-8">
                <Table className="min-w-[820px]">
                  <TableHeader>
                    <TableRow className="border-b border-foreground/20 hover:bg-transparent">
                      <TableHead className="text-foreground font-semibold">What we learned</TableHead>
                      <TableHead className="text-foreground font-semibold">Design implication</TableHead>
                      <TableHead className="text-foreground font-semibold">Why this mattered</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[
                      {
                        learned: "Dollars lost due to missed orders\u00a0",
                        implication: "Visually indicate the last touched date\u00a0\u00a0",
                        why: "Help affiliates identify orders needing attention",
                      },
                      {
                        learned: "D/V/P/C indicators were important",
                        implication: "Preserve familiar status cues",
                        why: "Retain signals affiliates used to understand order activity",
                      },
                      {
                        learned: "Users were resistant to major change",
                        implication: "Design for gradual adoption",
                        why: "Reduce relearning during business-critical work",
                      },
                      {
                        learned: "Affiliates preferred the 24-hour clock",
                        implication: "Keep the military time as it is\u00a0",
                        why: "Respect an established workflow preference",
                      },
                      {
                        learned: "Filters are not holding after they go to search results\u00a0",
                        implication: "Create views, search results needs to hold",
                        why: "Avoid repeatedly rebuilding the same working context",
                      },
                      {
                        learned: "Users had normalized workarounds",
                        implication: "Fix the highest-impact broken workflows first",
                        why: "Address critical pain points without disrupting established workflows.",
                      },
                      {
                        learned: "Affiliates manually refreshed constantly",
                        implication: "Introduce live updates",
                        why: "Reduce repetitive effort and ensure timely visibility into order changes.",
                      },
                      {
                        learned: "Order revisions were difficult to track",
                        implication: "Improve revision visibility",
                        why: "Help affiliates identify changes quickly and avoid missed or incorrect updates.",
                      },
                      {
                        learned: "Language and naming is confusing\u00a0",
                        implication: "Clear naming for CTA's, Pages,Sections etc.\u00a0",
                        why: "Reduce ambiguity and help users navigate and complete tasks confidently.",
                      },
                    ].map((row, i) => (
                      <TableRow
                        key={`${row.learned}-${i}`}
                        className="border-b border-foreground/10 hover:bg-table-hover"
                      >
                        <TableCell className="text-foreground/90">{row.learned}</TableCell>
                        <TableCell className="text-foreground/90">{row.implication}</TableCell>
                        <TableCell className="text-foreground/90">{row.why ? row.why : <span className="text-foreground/40">—</span>}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <AiPanelFocusGroup />
              <div className="mt-8 flex items-baseline gap-4">
                <p className="text-3xl md:text-4xl font-normal mb-1">{"\n"}</p>
              </div>
              <div className="mt-8">
                <Table className="table-fixed">
                  <TableHeader>
                    <TableRow>
                      <TableHead>Phase 1</TableHead>
                      <TableHead>Phase 2</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>Orders and Event log</TableCell>
                      <TableCell>{"\u00a0"}Makegood{"\u00a0"}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>{c.slug === "affiliate-platform-redesign" ? "Views, Search, Filters" : "Views and  Search "}</TableCell>
                      <TableCell className="bg-cell-highlight">Order Revision</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="bg-cell-highlight">Compare Order Version</TableCell>
                      <TableCell>Platform Notifications</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Internal & External Rate Cards</TableCell>
                      <TableCell>Super User Profile</TableCell>
                    </TableRow>

                    <TableRow>
                      <TableCell>Speed & Efficiency</TableCell>
                      <TableCell>Messaging</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="bg-cell-highlight">Contacts & Resources,Email Notifications{"\u00a0"}</TableCell>
                      <TableCell>Collaterals{"\u00a0"}</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>{c.slug === "affiliate-platform-redesign" ? "Auto Refresh\u00a0" : "Search , Auto refresh"}</TableCell>
                      <TableCell>Exports</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>{c.slug === "affiliate-platform-redesign" ? "Fix Broken Functionalities\u00a0" : "\u00a0"}</TableCell>
                      <TableCell>Automation{"\u00a0"}</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
              <p className="mt-8 text-lg leading-relaxed text-foreground/85">
                After the focus groups, I reprioritized the rollout. Phase 1 restored core order workflows and introduced auto-refresh. Phase 2 deferred larger changes such as messaging and in-platform notifications
              </p>
        </section>
      )}

      {(c.slug !== "atlas" && c.slug !== "atlas2" && c.slug !== "affiliate-platform-redesign" && c.slug !== "solace" && c.slug !== "fjord") && (
      <div className="mx-auto max-w-[1080px] px-6 md:px-10"><div className="rule" /></div>
      )}

      {/* Challenges */}
      {(c.slug !== "atlas" && c.slug !== "atlas2" && c.slug !== "affiliate-platform-redesign" && c.slug !== "fjord") && (
      <section className={`mx-auto max-w-[1080px] px-6 md:px-10 ${c.slug === "solace" ? "pt-0 pb-0" : "py-24"}`}>
        {c.slug !== "solace" && (
          <>
            <h2 className="font-serif text-4xl mb-8 md:text-3xl font-normal">{"\n"}</h2>
            <p className="text-lg leading-relaxed text-foreground/85 mb-10 whitespace-pre-line">
              {"\n"}
            </p>
            <h3 className="font-serif text-2xl md:text-3xl mb-6 font-normal mt-16">{"\n"}</h3>
            <p className="text-lg leading-relaxed text-foreground/85 mb-10">
              {"\n"}
            </p>
          </>
        )}
        <div className="flex flex-row gap-4 overflow-x-auto pb-2">
          {[wireframeImg1, wireframeImg2].map((img, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setZoomImg(img)}
              className={"group flex-shrink-0 " + (c.slug === "solace" ? "w-[51.75%] min-w-[207px]" : "w-[45%] min-w-[180px]") + " overflow-hidden rounded-sm border-border bg-secondary p-3 transition-colors hover:border-foreground/40 cursor-zoom-in border-orange-300 border-0"}
            >
              <img
                src={img}
                alt={`Mid fidelity wireframe ${i + 1}`}
                className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      </section>
      )}

      {(c.slug !== "affiliate-platform-redesign") && (
        <>
      {/* Workflow */}
      <section className={`mx-auto max-w-[1080px] px-6 md:px-10 ${c.slug === "solace" ? "pt-[100px] pb-0" : "pt-24 pb-0"}`} style={{ display: (c.slug === "atlas" || c.slug === "atlas2" || c.slug === "fjord") ? "none" : undefined }}>
        <h2 className="font-serif text-4xl mb-8 font-medium md:text-3xl">
          {c.slug === "solace" ? "Workflow" : "User Groups"}
        </h2>
        {(c.slug !== "atlas" && c.slug !== "atlas2") && (
          <button
            type="button"
            onClick={() => setZoomImg(userGroupsImg)}
            className={`group block w-[60%] mx-auto overflow-hidden rounded-sm border-border ${c.slug === "solace" ? "dark:bg-white" : "bg-secondary"} p-4 transition-colors hover:border-foreground/40 cursor-zoom-in mb-10 border-orange-300 border-0`}
          >
            <img
              src={userGroupsImg}
              alt="Diagram showing user groups connected to the Techpack Editor feature"
              className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.01]"
              loading="lazy"
            />
          </button>
        )}
        <div className="text-lg leading-relaxed text-foreground/85 whitespace-pre-line">
          {c.slug === "solace"
            ? "Alignment of user goals and business goals to benefit both is important. Helping users achieve their goals helps in user retention and hence profitable for business."
            : ((c.slug === "atlas" || c.slug === "atlas2") 
                ? "\n\n\n"
                : "Throughout the product lifecycle process there are different types of notifications received by clients and the staff handling the project — via email, push notification, or text message. Currently there is no way to manage the different types of notifications clients and staff receive, as users may or may not want to receive certain notifications\n\nBroad notification categories for users are as follows \n1.     Comments posted by different user types (Client, Factory, Staff, Finance )\n2.    Files - Uploads ,Approval, Rejection\n3.    PLM Stage Activities\n4.    Timeline/ETA Changes\n5.    Chat messages ,Tagged Comment in the product or in the chat\n6.    Finance - Costing, invoicing, PO updates  \n7.    Product level notifications \n8.    Company level notifications \n\n")
          }
        </div>
      </section>

      {/* User Flow */}
      <section className="mx-auto max-w-[1080px] px-6 md:px-10 pt-[100px] pb-24" style={{ display: (c.slug === "atlas" || c.slug === "atlas2" || c.slug === "fjord") ? "none" : undefined }}>
        <h2 className="font-serif text-4xl mb-8 md:text-3xl font-normal">{(c.slug === "atlas" || c.slug === "atlas2") ? "\n" : "User flow"}</h2>
        <p className="text-lg leading-relaxed text-foreground/85 mb-10">
          {c.slug === "solace" ? "To decide what I am designing, identifying the main flow of users when completing a task helps me to direct my focus on designing specific pages. By creating task flows that center on key functions of the Design studio , I was able to think through the necessary steps and examine the user experience in detail. Below is the flow showing the various places from which you can start and access the design studio and edit the Tech Pack." : (c.slug === "atlas" || c.slug === "atlas2") ? "\n" : "To decide what I am designing, identifying the main flow of users when completing a task helps me to direct my focus on designing specific pages. By creating task flows that center on the key functions of the Techpack tool — to generate a techpack, export it to a PDF, and share it — I was able to think through the necessary steps and examine the user experience in detail. Below is the flow for 2 tasks."}
        </p>

        {(c.slug !== "atlas" && c.slug !== "atlas2") && (
          <Carousel opts={{ loop: true }} className="relative">
            <CarouselContent>
              {(c.slug === "fjord" ? [audienceSegmentFlow] : c.slug === "solace" ? [userFlow1, userFlowSolace2, userFlowSolace3] : [userFlow1, userFlow2, userFlow3]).map((img, i) => (
                <CarouselItem key={i}>
                  <button
                    type="button"
                    onClick={() => setZoomImg(img.url)}
                    className="block w-full overflow-hidden rounded-sm border border-border bg-secondary cursor-zoom-in"
                  >
                    <img
                      src={img.url}
                      alt={`User flow ${i + 1}`}
                      className="w-full h-auto object-contain"
                      loading="lazy"
                    />
                  </button>
                </CarouselItem>
              ))}
            </CarouselContent>
            {c.slug === "solace" && (
              <>
                <CarouselPrevious />
                <CarouselNext />
              </>
            )}
          </Carousel>
        )}
      </section>
      {(c.slug !== "atlas" && c.slug !== "atlas2") && (
      <div className="mx-auto max-w-[1080px] px-6 md:px-10"><div className="rule" /></div>
      )}
      {c.slug === "solace" && (
        <section className="mx-auto max-w-[1080px] px-6 md:px-10 py-24">
          <h2 className="font-serif text-4xl mb-8 font-medium md:text-3xl">Review with Users, Product &amp; Engineering Team</h2>
          <ul className="space-y-6 text-lg leading-relaxed text-foreground/85">
            <li className="flex gap-4">
              <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/60" aria-hidden />
              <span>Reviewed the initial low-fidelity clickable wireframes with users to gather feedback on functionality and usability. After observing how they interacted with the wireframes and noting what could be added, I created a second iteration and shared it with them again.</span>
            </li>
            <li className="flex gap-4">
              <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/60" aria-hidden />
              <span>After the second iteration, I reviewed the wireframes with the VP of Product to confirm they met all requirements. I communicated user needs and observations from interviews including items I had added that were not in the product requirements document and updated the team to keep Engineering in the loop.</span>
            </li>
            <li className="flex gap-4">
              <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/60" aria-hidden />
              <span>To confirm technical feasibility and software architecture, and to understand the development effort and time required, I reviewed the designs with the CTO and received engineering feedback and inputs for improvement.</span>
            </li>
            <li className="flex gap-4">
              <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/60" aria-hidden />
              <span>I reviewed designs with the developers and confirmed the new UI components I would need for this feature, whether they could build them, and the effort and time required.</span>
            </li>
            <li className="flex gap-4">
              <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/60" aria-hidden />
              <span>After taking inputs from users, Product, and Engineering, I started putting together high-fidelity wireframes to improve the design in a third iteration.</span>
            </li>
          </ul>
        </section>
      )}

        </>
      )}

      {(c.slug !== "atlas" && c.slug !== "atlas2") && (
      <>
      <div className="mx-auto max-w-[1080px] px-6 md:px-10"><div className="rule" /></div>

      <div className="mx-auto max-w-[1080px] px-6 md:px-10"><div className="rule" /></div>
      </>
      )}

      {(c.slug === "atlas" || c.slug === "atlas2") && (
        <div className="mx-auto max-w-[1080px] px-6 md:px-10"><div className="rule" /></div>
      )}

      {(c.slug === "affiliate-platform-redesign") && (
        <section id="testing" className="mx-auto max-w-[1080px] px-6 md:px-10 py-24 pb-0 scroll-mt-24">
          <h2 className="font-serif text-4xl md:text-5xl mb-8 font-normal">Testing</h2>
          <h3 className="font-serif text-2xl md:text-3xl mb-6 font-normal">Usability Testing&nbsp;</h3>
          <div className="mt-[15px] mb-10 rounded-sm relative overflow-hidden px-6 md:px-16 py-16 text-foreground dark:text-primary">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-50"
              style={{ backgroundImage: `url(${ampBgPersona.url})` }}
            />
            <div className="absolute inset-0 bg-white/10 backdrop-blur-md" />
            <div className="relative z-10">
              <h3 className="font-serif text-3xl mb-6 font-normal flex items-center gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-azure/85"><KeyRound className="h-5 w-5 text-azure-foreground" aria-hidden="true" /></span>Validate Through Real-World Usage</h3>
              <div className="border-l border-[#0068FF] dark:border-primary/70 pl-8 md:pl-12 max-w-3xl mx-auto">
                <blockquote className="text-[18px] leading-relaxed text-left whitespace-pre-line">
                  {"Formal moderated testing wasn't viable as affiliates are external and we'd already spent their goodwill on the survey and sessions.\nRather than asking external affiliates to participate in another round of moderated testing after already completing surveys and focus groups, I chose a low-friction, post-launch validation approach.\n"}
                </blockquote>
              </div>
            </div>
          </div>
          <ul className="mb-10 space-y-6 text-lg leading-relaxed text-foreground/85">
            <li className="flex gap-4">
              <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/60" aria-hidden />
              <span>I validated adoption behaviorally with Microsoft Clarity session analysis and an in-product feedback survey after the first 3 months of live use.</span>
            </li>
            <li className="flex gap-4">
              <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/60" aria-hidden />
              <span>
                <strong>Why this approach:</strong> It allowed me to validate the experience with real user behavior without adding research fatigue or disrupting affiliates' work.
              </span>
            </li>
            <li className="flex gap-4">
              <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/60" aria-hidden />
              <span>
                <p>
                  <strong>Outcome:</strong> Positive user feedback and observed behavior indicated that the redesigned workflows were being adopted and used as intended.
                </p>
              </span>
            </li>
          </ul>
          <AiPanelTesting />
          <h3 className="font-serif text-2xl md:text-3xl mb-6 mt-16 font-normal">Adoption</h3>
          <p className="text-lg leading-relaxed text-foreground/85">
            As for this redesign I and the product manager made the 'Help &amp; Documentation' before the release with the help of AI. We made sure to have the help resources ready such as short how to videos/tutorials showing how to perform all the tasks, a list of possible FAQs, and a place where users can send feedback and report any bugs or errors they encounter.&nbsp;&nbsp;
          </p>
          <div className="rule mt-16" />
        </section>
      )}
      {(c.slug === "affiliate-platform-redesign") && (
        <section id="ai-impact" className="mx-auto max-w-[1080px] px-6 md:px-10 pt-[80px] pb-24 scroll-mt-24">
          <h2 className="font-serif text-4xl md:text-5xl mb-8 font-normal">AI Impact</h2>
          <h4 className="h4 mb-6">{"\n"}</h4>
          <p className="text-lg leading-relaxed text-foreground/85 mb-8">
            As the only designer on the product, I had to move between research, synthesis, ideation, UX writing, prototyping, testing, and stakeholder collaboration. AI helped reduce the repetitive parts of that workload so I could maintain depth across the process without adding another layer of overhead.
            <br /><br />
            AI reduced repetitive work and accelerated exploration, allowing me to spend more time on validation, design judgment, and higher-value product decisions.
            <br /><br /><strong>AI assists → Human validates → Evidence informs → Designer decides</strong>
          </p>
          <div className="overflow-hidden rounded-sm border border-foreground/20">
            <Table className="min-w-[820px]">
              <TableHeader>
                <TableRow className="border-b border-foreground/20 hover:bg-transparent">
                  <TableHead className="text-foreground font-semibold" />
                  {["Research", "Ideation", "UX Writing", "Testing"].map((h) => (
                    <TableHead key={h} className="text-foreground font-semibold">
                      {h}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  {
                    label: "AI contribution",
                    cells: [
                      "Synthesize & identify patterns",
                      "Explore possibilities",
                      "Generate variations",
                      "Surface behavioral patterns",
                    ],
                  },
                  {
                    label: "Human contribution",
                    cells: [
                      "Validate & prioritize",
                      "Evaluate & refine",
                      "Select & refine",
                      "Verify against evidence",
                    ],
                  },
                  {
                    label: "Impact",
                    cells: [
                      "Faster synthesis",
                      "More concepts explored",
                      "Faster iteration",
                      "More focused analysis",
                    ],
                  },
                  {
                    label: "Capacity unlocked",
                    cells: [
                      "More time for research interpretation",
                      "More iterations before converging",
                      "More time for content refinement",
                      "More time for deeper validation",
                    ],
                  },
                  {
                    label: "Time saved*",
                    cells: ["~30–50%", "~40–60%", "~30–50%", "~20–30%"],
                  },
                ].map((row) => (
                  <TableRow
                    key={row.label}
                    className="border-b border-foreground/10 hover:bg-table-hover"
                  >
                    <TableCell className="font-semibold text-foreground">
                      {row.label}
                    </TableCell>
                    {row.cells.map((cell, i) => (
                      <TableCell key={i} className="text-foreground/90">
                        {cell}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </section>
      )}


      {(c.slug !== "affiliate-platform-redesign") && (
        <section id="testing" className={`mx-auto max-w-[1080px] px-6 md:px-10 scroll-mt-24 ${c.slug === "solace" ? "pt-24 pb-[80px]" : "py-24"}`}>
          {c.slug === "atlas2" ? (
            <>
            <h2 className="font-serif text-4xl md:text-5xl mb-8 font-normal">Testing</h2>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:items-end mb-12">
              <div>
                <p className="eyebrow mb-4">VALIDATION &amp; ITERATION</p>
                <h2 className="h3">
                  The concept worked.
                  <br />
                  The details needed another pass.
                </h2>
              </div>
              <p className="text-base leading-relaxed text-foreground/70">
                Five participants tested six tasks covering subscription and unsubscription at company, product, phase, and stage levels. I tracked task completion and the time required.
              </p>
            </div>
            </>
          ) : (
            <h2 className="font-serif text-4xl md:text-5xl mb-8 font-normal">Testing</h2>
          )}

          {(c.slug !== "atlas" && c.slug !== "atlas2") && (
            <>
              <h3 className="font-serif text-2xl md:text-3xl mb-6 font-normal">{"\n"}</h3>
              <p className="text-lg leading-relaxed text-foreground/85 mb-6">
                {"\n"}
              </p>
            </>
          )}

          {c.slug !== "atlas2" && (<>
          <h3 className="font-serif text-2xl md:text-3xl mb-6 font-normal">Usability Testing&nbsp;</h3>
          <ul className="space-y-6 text-lg leading-relaxed text-foreground/85">
            <li className="flex gap-4">
              <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/60" aria-hidden />
              <span>{c.slug === "fjord" ? "I did remote testing with 6 users 3 of each user group." : c.slug === "atlas" ? "For usability testing, I recruited 5 participants to test the prototype. The objective of the test was to identify how easily users are able to subscribe and unsubscribe from a particular product, company, stage, or phase of the product lifecycle." : "As testing started from the early stage with the initial wireframes, It was quite helpful in finding user needs and expectations and setting up for the right direction for design to fill the gaps in the functionality.\u00a0I recruited 5 participants to test the prototype."}</span>
            </li>
            <li className="flex gap-4">
              <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/60" aria-hidden />
              <span>
                {c.slug === "fjord" 
                  ? "I divided functionality in 6\u00a0tasks to check the task completion rate and time required to complete those tasks."
                  : <>I divided functionality into <strong className="font-semibold">6 different tasks</strong> to check the task completion rate and time required to complete those tasks <span className="underline hover:text-link-hover"><a href="https://drive.google.com/file/d/1m5iAAkk5dO8wLx-q7ffIzm1X_uVUhUe3/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="font-semibold">Usability test questions</a></span>&nbsp;.</>}
              </span>
            </li>
            {c.slug === "fjord" && (
              <p className="text-lg leading-relaxed text-foreground/85 mt-4 mb-2 whitespace-pre-line">
                {"\u00a01.\u00a0 Search an audience segment.\n\u00a02. Drag and Drop it to the build area.\u00a0\n\u00a03. Create a group of segments.\u00a0\n\u00a04. Switch between OR & AND, Include and exclude.\u00a0\n\u00a05. Name and save a segment.\u00a0\n\u00a06. Use the created segment in either of the 4 workflows.\n\n"}
              </p>
            )}
            <li className="flex gap-4">
              <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/60" aria-hidden />
              <span className="font-semibold">{c.slug === "fjord" ? "\u00a0The objective of the test was to identify how easily users are able to understand usability and how intuitive it is for users to complete the given task." : "Usability Test Findings\u00a0\u00a0"}</span>
            </li>
            {c.slug !== "atlas" && c.slug !== "solace" && (
            <li className="flex gap-4">
              <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/60" aria-hidden />
              <span>{c.slug === "fjord" ? "Based on the test result data, not all users had knowledge of AND/OR logic, so I added a help section to help them understand how it works, so they can create segments with a clear understanding and more precisely.\u00a0\u00a0" : "Based on the test result data some changes were made to fix issues faced by the users."}</span>
            </li>
            )}
          </ul>
          </>)}

          {/* Tech Pack Tool: the usability findings now read as a Usability
              finding / Evidence / Design decision / Intended impact table,
              wearing the shared table treatment. */}
          {c.slug === "solace" && (<>
            <div className="mt-6 overflow-hidden rounded-sm border border-foreground/20">
              <Table className="min-w-[820px]">
                <TableHeader>
                  <TableRow className="border-b border-foreground/20 hover:bg-transparent">
                    {["Usability finding", "Evidence", "Design decision", "Intended impact"].map((h) => (
                      <TableHead key={h} className="text-foreground font-semibold">
                        {h}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    {
                      finding: "Users wanted labels on the Detailed Sketch page.",
                      evidence: "2 of 5 participants (40%)",
                      decision: "Improve labeling and information clarity.",
                      impact: "Help users identify details more easily.",
                    },
                    {
                      finding: "Users wanted to save progress before navigating elsewhere.",
                      evidence: "3 of 5 participants (60%)",
                      decision: "Introduce a Save option to preserve work in progress.",
                      impact: "Reduce the risk of losing work and support interrupted workflows.",
                    },
                    {
                      finding: "Users expected the details drawer to open on the Bill of Material page.",
                      evidence: "3 of 5 participants (60%)",
                      decision: "Clarify the drawer's interaction and make it easier to discover.",
                      impact: "Reduce confusion and make the interaction more predictable.",
                    },
                    {
                      finding: "Participants felt the design addressed their pain points.",
                      evidence: "5 of 5 participants (100%)",
                      decision: "Retain the core direction while addressing the usability issues identified.",
                      impact: "Preserve what worked while refining specific friction points.",
                    },
                  ].map((row) => (
                    <TableRow
                      key={row.finding}
                      className="border-b border-foreground/10 hover:bg-table-hover"
                    >
                      <TableCell className="text-foreground/90">
                        {row.finding}
                      </TableCell>
                      <TableCell className="text-foreground/90">
                        {row.evidence}
                      </TableCell>
                      <TableCell className="text-foreground/90">
                        {row.decision}
                      </TableCell>
                      <TableCell className="text-foreground/90">
                        {row.impact}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <ul className="space-y-6 text-lg leading-relaxed text-foreground/85 mt-10">
              <li className="flex gap-4">
                <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/60" aria-hidden />
                <span>Based on the test result data some changes were made to fix issues faced by the users.</span>
              </li>
            </ul>
          </>)}

          {/* Notifications Management: usability findings as a Finding / Impact /
              Design response table, wearing the shared table treatment. */}
          {(c.slug === "atlas" || c.slug === "atlas2") && (<>
            {c.slug === "atlas2" && (
              <div className="mb-12 border-y border-foreground/20 py-8 grid grid-cols-2 md:grid-cols-4 gap-y-8">
                {[
                  { value: "5", label: "Participants" },
                  { value: "6", label: "Tasks" },
                  { value: "100", suffix: "%", label: "Task completion" },
                  { value: "85", suffix: "%", label: "Error-free rate" },
                ].map((s, i) => (
                  <div key={s.label} className={i > 0 ? "md:border-l md:border-foreground/20 md:pl-8" : ""}>
                    <p className="font-serif text-5xl leading-none">
                      {s.value}
                      {s.suffix && <span className="text-3xl">{s.suffix}</span>}
                    </p>
                    <p className="mt-3 text-sm text-muted-foreground">{s.label}</p>
                  </div>
                ))}
              </div>
            )}
            {c.slug === "atlas2" && (
              <p className="mb-6 text-lg leading-relaxed text-foreground/85">
                I divided functionality into <strong className="font-semibold">6 different tasks</strong> to check the task completion rate and time required to complete those tasks <span className="underline hover:text-link-hover"><a href="https://drive.google.com/file/d/1m5iAAkk5dO8wLx-q7ffIzm1X_uVUhUe3/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="font-semibold">Usability test questions</a></span>.
              </p>
            )}
            <div className="mt-10 overflow-hidden rounded-sm border border-foreground/20">
              <Table className="min-w-[820px]">
                <TableHeader>
                  <TableRow className="border-b border-foreground/20 hover:bg-transparent">
                    {["Finding", "Impact", "Design response"].map((h) => (
                      <TableHead key={h} className="text-foreground font-semibold">
                        {h}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    {
                      finding: "4/5 confused by edit icon",
                      impact: "High",
                      response: "Clarified interaction",
                    },
                    {
                      finding: "3/5 confused by search icon",
                      impact: "Medium",
                      response: "Improved search affordance",
                    },
                    {
                      finding: "3/5 confused by categories",
                      impact: "High",
                      response: "Refined naming",
                    },
                    {
                      finding: "5/5 found solution useful",
                      impact: "\u2014",
                      response: "Validated core concept",
                    },
                  ].map((row) => (
                    <TableRow
                      key={row.finding}
                      className="border-b border-foreground/10 hover:bg-table-hover"
                    >
                      <TableCell className="text-foreground/90">
                        {row.finding}
                      </TableCell>
                      <TableCell className="text-foreground/90">
                        {row.impact}
                      </TableCell>
                      <TableCell className="text-foreground/90">
                        {row.response}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {c.slug === "atlas2" ? (
              <p className="mt-6 text-sm text-muted-foreground">
                Task completion did not mean an issue-free experience. The observed confusion shaped the next iteration.
              </p>
            ) : (
            <ul className="space-y-6 text-lg leading-relaxed text-foreground/85 mt-10">
              <li className="flex gap-4">
                <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/60" aria-hidden />
                <span>Based on the test result data some changes were made to fix issues faced by the users.</span>
              </li>
            </ul>
            )}
          </>)}



          {c.slug === "fjord" && (
            <p className="text-lg leading-relaxed text-foreground/85 mb-16">
              For testing, we decided to release it in the beta environment as the functionality was drag and drop. I connected with users, asking them to share their screens, and observed how they were using the tool. It was working for them.
            </p>
          )}

          {c.slug !== "solace" && c.slug !== "fjord" && c.slug !== "atlas2" && (
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: "Test Completion Rate", value: "100%" },
                { label: "Error-free rate", value: "85%" },
                { label: "Solving the problem?", value: "Yes" },
              ].map((s) => (
                <div
                  key={s.label}
                  className={`relative overflow-hidden rounded-lg px-8 py-10 text-center shadow-amber-band flex items-center justify-center ${
                    c.slug === "atlas" || c.slug === "atlas2" ? "study-peach" : "bg-card"
                  }`}
                >
                  <p
                    className={`relative z-10 text-lg font-bold text-foreground ${
                      c.slug === "atlas" || c.slug === "atlas2" ? "font-serif" : ""
                    }`}
                  >
                    {s.label}: <span>{s.value}</span>
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Atlas2 only: the mid-fidelity wireframe archive, placed below the
          05 / Validation & Iteration section. */}
      {c.slug === "atlas2" && (
        <section className="mx-auto max-w-[1080px] px-6 md:px-10 pt-0 pb-24 scroll-mt-24">
          <p className="eyebrow mt-12 mb-4">Iteration archive</p>
          <h3 className="font-serif text-3xl mb-6 font-medium">Mid-Fidelity Wireframes</h3>
          <p className="text-lg leading-relaxed text-foreground/85 mb-4">
            I used mid-fidelity wireframes to gather early user feedback, then reviewed the mobile interactions with developers before usability testing.
          </p>
          <button
            type="button"
            onClick={() => setZoomImg(notificationsWireframe.url)}
            className="group block w-full overflow-hidden rounded-sm bg-secondary p-2 transition-colors cursor-zoom-in"
          >
            <img
              src={notificationsWireframe.url}
              alt="Notifications wireframe"
              className="w-[127.5%] mx-auto h-auto object-contain transition-transform duration-300 group-hover:scale-[1.01]"
              loading="lazy"
            />
          </button>
        </section>
      )}

      {(c.slug === "atlas" || c.slug === "atlas2") && (
        <div className="mx-auto max-w-[1080px] px-6 md:px-10"><div className="rule" /></div>
      )}

      {(c.slug !== "atlas" && c.slug !== "atlas2" && c.slug !== "solace") && (
      <div className="mx-auto max-w-[1080px] px-6 md:px-10"><div className="rule" /></div>
      )}

      {c.slug === "solace" && (
        <div className="mx-auto max-w-[1080px] px-6 md:px-10"><div className="rule" /></div>
      )}

      {c.slug !== "atlas2" && finalDesignsSection}


      {c.slug !== "affiliate-platform-redesign" && (
        <div className="mx-auto max-w-[1080px] px-6 md:px-10"><div className="rule" /></div>
      )}

      {/* Atlas2 only: the outcomes band, sitting above Reflection. Its accent
          marks read in the copy page's orange instead of the reference's teal,
          and the four stats stand on their own top rules with no vertical
          dividers between them. */}
      {c.slug === "atlas2" && (
        <section id="outcomes" className="mx-auto max-w-[1080px] px-6 md:px-10 pt-24 pb-0 scroll-mt-24">
          <p className="eyebrow mb-5">OUTCOMES</p>
          <h2 className="font-serif text-4xl md:text-5xl font-normal mb-6">
            Less searching.
            <br />
            Fewer things slipping through.
          </h2>
          <p className="max-w-[620px] text-lg leading-relaxed text-foreground/85 mb-14">
            The project's reported outcomes connected notification relevance to the work it supported.
          </p>
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-4 md:gap-10">
            {[
              {
                value: "84",
                accent: "% ↓",
                label: "Fewer missed alerts",
                note: "Critical updates were less likely to get lost in the noise.",
              },
              {
                value: "38",
                accent: "% ↓",
                label: "Fewer missed deadlines",
                note: "Fewer missed updates supported more timely action in production workflows.",
              },
              {
                value: "68%",
                accent: "→ 7%",
                label: "Irrelevant notifications",
                note: "A smaller share of notifications fell outside what users needed for their work.",
              },
              {
                value: "+6",
                accent: "",
                label: "User satisfaction",
                note: "Improvement in user satisfaction reported in the original case study.",
              },
            ].map((o) => (
              <div key={o.label} className="border-t border-border pt-6">
                <p className="display mb-3 whitespace-nowrap text-4xl md:text-5xl text-accent">
                  {o.value}
                  {o.accent && <span>{o.accent}</span>}
                </p>
                <p className="mb-1 font-bold">{o.label}</p>
                <p className="text-sm text-muted-foreground">{o.note}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 border-t border-border pt-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_2fr] md:gap-12">
              <p className="eyebrow">Qualitative validation</p>
              <p className="text-base leading-relaxed text-foreground/85">
                All five usability participants found the solution useful. The study also exposed
                interaction issues, which I addressed through another design iteration.
              </p>
            </div>
            <div className="rule mt-8" />
          </div>
        </section>
      )}

      {/* Reflection */}
      <section id={topOutcomeSlugs.has(c.slug) ? "reflection" : "impact"} className={cn("mx-auto max-w-[1080px] px-6 md:px-10 pb-0 scroll-mt-24", c.slug === "affiliate-platform-redesign" ? "pt-[80px]" : "pt-24")}>
        <h2 className="font-serif text-4xl md:text-5xl mb-8 font-normal">
          Reflection
        </h2>
      </section>

      {/* Surbhi's reflection block: one column — the headline first, then the
          lesson and the next validation below it. It spans the full page width
          on the plain page background, and every blue from her reference reads
          in the copy page's orange instead. */}
      <div className="mx-auto max-w-[1080px] px-6 md:px-10 pt-2 pb-14">
        <p className="eyebrow mb-5">{"\n"}</p>
        <h3 className="h3 mb-6">
          Control should reduce the burden. Not become it.
        </h3>
        <p className="text-lg leading-relaxed text-foreground/85">
          The hardest lesson was that giving people more control can also
          give them more work.
        </p>
        <p className="mt-5 text-base leading-relaxed text-foreground/70">
          Preferences across companies, products, and lifecycle stages
          could become as overwhelming as the notification feed itself.
          Role-based defaults gave users a useful starting point, with
          customization available when they needed it.
        </p>
        <p className="mt-4 text-base leading-relaxed text-foreground/70">
          Early engineering conversations mattered just as much. The
          navigation change happened while the design was still easy to
          revise, before it became a development problem.{"\n"}Notification
          Templates: each user group starts with a default set mapped to
          their job and validated against my research. Template creation
          lives on web; on mobile, users inherit their role's template and
          fine-tune it if they want. Most people get the right notifications
          without ever opening settings control is there for the ones who
          need it.{"\n\n\n\n"}
        </p>
        <div className="rule my-6" />
        <p className="eyebrow mb-3 text-copy-orange-text">
          What I would validate next
        </p>
        <p className="text-base leading-relaxed text-foreground/70">
          How well do the role defaults continue to fit as
          responsibilities change? I would test whether users can
          understand and update their preferences across a growing set of
          products.
        </p>
      </div>

      <section className="mx-auto max-w-[1080px] px-6 md:px-10 pb-0">
        <p className="text-lg leading-relaxed text-foreground/85 mb-20">
          {c.slug === "affiliate-platform-redesign" 
            ? <>
                This project was more than a redesign. We tackled the pain points that had shaped how affiliates worked for years; speed, stability, broken functionality, redundancy, and the constant manual refreshing{"\u00A0"} and rebuilt the platform on a foundation that can finally evolve.{"\u00A0"}
                The results I'm proudest of: a <strong>92%</strong> task success rate, the near-elimination of manual refreshing, and zero business lost since launch against the <strong>~$2.5 Million</strong> the old system had been quietly bleeding.Designing that visibility into the new platform is precisely what the "<strong>$0</strong> lost since launch" result protects.The biggest lesson wasn't about the interface; it was about restraint. For an entrenched user base that had normalized every workaround, the real risk wasn't building a worse tool; it was building a better one they'd reject. Designing for gradual adoption meant deliberately deferring improvements I'd have liked to ship on day one.{"\u00A0"}
                <strong>The redesign taught me to preserve the cues people relied on and phase in changes that required them to learn new ways of working.</strong>{"\u00A0"}
                Phase two, now in development, including a major shift in how affiliates communicate on the platform.
              </>

            : c.slug === "fjord"
            ? "We successfully deployed the tool, and it significantly reduced the time for creating a custom audience, as users no longer had to wait for the Data team to make it for them — including those who did not have access to the paid tool. We saved a good amount for the company and were also able to provide a few more features than the existing tool by making it more intuitive. I learned to make sure all possible resources are available for users, for learning and smoother adoption."
            : c.slug === "atlas2"
            ? "\n"
            : c.slug === "atlas"
            ? <>
                <strong>The design did what it set out to do:</strong> users could finally control notifications at the level that matched their work{"\u00A0"} company, product, and lifecycle stage and the critical alerts stopped drowning in the noise. That fed directly into fewer missed deadlines and a better client experience, which mattered for retention. But the harder lesson was that giving users control is not the same as reducing their burden. Preferences across that many levels can quietly become their own kind of overwhelm a settings screen as noisy as the feed it was meant to fix. So rather than hand users a blank grid of toggles, I leaned on role-based<br /><strong>Notification Templates:</strong> each user group starts with a default set mapped to their job and validated against my research. Template creation lives on web; on mobile, users inherit their role's template and fine-tune it if they want. Most people get the right notifications without ever opening settings{"\u00A0"} control is there for the ones who need it.
              </>
            : "This was a big project and turned out to be a good selling point for the company. Apart from that,\u00a0it was a great workflow improvement, which eliminated accounting errors that happen due to manual workflow. Thanks to the libraries built,\u00a0it sped up the workflow through reuse and repurposing. Because of the editor tool, users didn't have to go outside the platform to do all the editing for the manufacturing phase. Overall, the project was a great success."}
        </p>
      </section>

      {c.slug === "solace" && (
        <div className="mx-auto max-w-[1080px] px-6 md:px-10 mt-[50px] mb-[80px]">
          <div className="rounded-sm dark:bg-white p-6 md:p-10 flex justify-center">
            <img
              src={techpackOutcomeImg.url}
              alt="Techpack outcome UX strategy diagram showing Centralize, Connect, and Collaborate pillars"
              className="w-[63.375%] h-auto"
            />
          </div>
        </div>
      )}

      {/* Outcomes for case studies without top metrics */}
      {!topOutcomeSlugs.has(c.slug) && <OutcomeMetrics c={c} />}

      <section className="mx-auto max-w-[1080px] px-6 md:px-10 pb-10">
        <p className="text-lg leading-relaxed text-foreground/85">
          {(c.slug === "fjord" || c.slug === "affiliate-platform-redesign" || c.slug === "atlas" || c.slug === "atlas2" || c.slug === "solace") ? "\n" : (
            <>
              <strong className="font-semibold">With the final prototype created, I believe I met the goals that were outlined in the beginning of the design process.</strong> I successfully designed Techpack editor tool along with Material, CAD, Techpack Libraries.
            </>
          )}
        </p>
      </section>


      <div id="case-study-end" aria-hidden />

      {/* More case studies */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-[1080px] px-6 md:px-10 pt-20 pb-10">
          <p className="eyebrow mb-10">More case studies</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            {others.map((o, i) => {
              const copyPath = copyStudyPaths[o.slug];
              const className = `group block ${i > 0 ? 'md:border-l md:border-transparent md:pl-12' : ''} ${i < others.length - 1 ? 'pb-12 md:pb-0' : ''}`;
              const content = (
                <>
                  <h3 className="font-serif text-3xl md:text-4xl group-hover:text-accent transition-colors whitespace-nowrap">
                    {o.cardTitle ?? o.title}
                  </h3>
                  <span className="inline-block mt-4 text-sm border-b border-foreground/40 group-hover:border-foreground group-hover:font-bold transition-colors">
                    Read the case study →
                  </span>
                </>
              );
              return copyPath ? (
                <Link key={o.slug} to={copyPath} className={className}>
                  {content}
                </Link>
              ) : (
                <Link key={o.slug} to="/work/$slug" params={{ slug: o.slug }} className={className}>
                  {content}
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      </div>
    </SiteLayout>
  );
}
