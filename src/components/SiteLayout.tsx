import { Link, useRouterState } from "@tanstack/react-router";
import { Sun, Moon, Linkedin, Mail, Menu, Sparkle, Github } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { ScrollToTop } from "@/components/ScrollToTop";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";

const RESUME_URL =
  "https://docs.google.com/document/d/18LdfBEqmdi4HAGj1VbHkW_BTY7UHecJ5/edit?usp=sharing&ouid=115603348250759583791&rtpof=true&sd=true";

const nav = [
  { to: "/", label: "Case Studies", hash: "case-studies" as const },
  { to: "/ai", label: "AI" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about", label: "About" },
] as const;

/* Nav items hover in the accent colour: a soft blue tint behind the word and
   the accent colour on the text, instead of the text thickening. The padding
   that makes the tint room to breathe is offset by an equal negative margin,
   so the words themselves never shift. The hover colour itself comes from
   navHoverClass, so a single page can lift to orange instead. */
const navBaseClass = "-mx-2 rounded-md px-2 py-1 hover:bg-accent/10 transition-colors";
const navIdleTextClass = "text-nav-footer";

/* Only the Notifications copy page hovers its links orange; every other page
   keeps the blue accent hover. */
const ORANGE_HOVER_PATH = "/work/atlas2";
const navHoverClass = (pathname: string) =>
  pathname.startsWith(ORANGE_HOVER_PATH) ? "hover:text-link-hover" : "hover:text-accent";

/* The selected page's nav item wears a soft blue tint (the site's clay
   accent at low strength) plus a 1px accent line down its left edge, so it
   reads apart from the grey hover state. The line is an inset shadow so it
   never shifts the layout. */
const navActiveProps = {
  className: "text-accent bg-accent/10 shadow-[inset_1px_0_0_0_var(--accent)]",
} as const;

/* The three design case studies live under /work/... and the AI studies
   under /ai/... plus a few top-level AI study pages; a nav item counts as
   selected on any of those pages, not just its own exact path. */
const AI_STUDY_PATHS = [
  "/creator-hub-ai-product-design-case-study",
  "/designing-ai-for-real-work",
  "/vibe-coding-my-portfolio-lovable",
];

function navIsActive(to: string, pathname: string): boolean {
  if (to === "/") return pathname === "/" || pathname.startsWith("/work");
  if (to === "/ai")
    return (
      pathname === "/ai" ||
      pathname.startsWith("/ai/") ||
      AI_STUDY_PATHS.some((p) => pathname.startsWith(p))
    );
  return pathname === to || pathname.startsWith(`${to}/`);
}

function ThemeToggle({ hoverClass }: { hoverClass: string }) {
  const { resolved, toggle } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <button
      onClick={toggle}
      className={`group inline-flex h-8 w-8 -mx-[7px] items-center justify-center rounded-md ${navIdleTextClass} ${hoverClass} hover:bg-accent/10 transition-colors`}
      aria-label="Toggle theme"
    >
      {mounted && resolved === "dark" ? (
        <Sun size={18} strokeWidth={1.6} className="transition-[stroke-width] group-hover:stroke-[2.08]" />
      ) : (
        <Moon size={18} strokeWidth={1.6} className="transition-[stroke-width] group-hover:stroke-[2.08]" />
      )}
    </button>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const hoverClass = navHoverClass(pathname);
  const itemClass = (to: string) =>
    `${navBaseClass} ${navIsActive(to, pathname) ? navActiveProps.className : navIdleTextClass} ${hoverClass}`;
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header className="sticky top-0 z-40 backdrop-blur bg-background/80 border-b border-border">
        <div className="mx-auto max-w-[1100px] px-6 md:px-10 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-baseline gap-2" aria-label="Surbhi Hote — home">
            <svg
              viewBox="0 0 10.38 12.7"
              className="h-5 w-auto opacity-45"
              fill="currentColor"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M9.44,2.13c-.36-.72-.94-1.18-1.43-1.48.63.27,1.25.54,1.88.81-.02,2.19-.04,2.73-.06,2.73-.03,0,.12-1.05-.38-2.05Z" />
              <path d="M.97,10.63c.38.71.98,1.15,1.48,1.43-.63-.25-1.27-.49-1.9-.74-.05-2.19-.05-2.73-.03-2.73.03,0-.08,1.06.45,2.04Z" />
              <path d="M9.82,7.74c-2.6-.81-5.2-1.61-7.8-2.42-.26-.1-.7-.32-.99-.79-.52-.83-.23-1.94.25-2.55.2-.26.52-.49,1.15-.94.33-.24.62-.42.82-.54,0,0,0,0,0,0,0,0-.77.39-1.34.69-.35.18-.82.43-1.39.75,0,1.06,0,2.12,0,3.18l6.75,2.06c.48.17,1.34.55,1.81,1.19.06.08.13.19.18.31.08.27.25.95-.03,1.65-.03.06-.14.35-.39.65-.08.1-.23.27-.7.61-.54.39-.95.61-.94.62,0,.01.35-.16.73-.38.2-.11.43-.25,1.01-.62.22-.14.52-.34.87-.57,0-.96,0-1.92,0-2.88Z" />
            </svg>
          </Link>
          <nav className="hidden md:flex items-center gap-[35px] text-sm">
            <Link to="/" hash="case-studies" className={itemClass("/")}>Case Studies</Link>
            <Link to="/ai" className={`group inline-flex items-center gap-1 ${itemClass("/ai")}`}>
              AI <Sparkle size={10.5} className="text-accent transition-opacity group-hover:opacity-100" fill="currentColor" strokeWidth={0} aria-hidden="true" />
            </Link>
            <Link to="/gallery" className={itemClass("/gallery")}>Gallery</Link>
            <Link to="/about" className={itemClass("/about")}>About</Link>
            <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className={`${navBaseClass} ${navIdleTextClass} ${hoverClass}`}>Resume</a>
            <ThemeToggle hoverClass={hoverClass} />
          </nav>

          {/* Mobile hamburger menu */}
          <Sheet>
            <SheetTrigger asChild>
              <button
                className="inline-flex items-center justify-center rounded-md p-2 text-nav-footer hover:text-hover hover:bg-foreground/10 transition-colors md:hidden"
                aria-label="Open menu"
              >
                <Menu size={20} strokeWidth={1.6} />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] sm:w-[320px]">
              <div className="flex flex-col gap-8 mt-8">
                <div className="flex flex-col gap-6 text-lg">
                  {nav.map((item) => (
                    <SheetClose asChild key={item.to}>
                      <Link
                        to={item.to}
                        hash={"hash" in item ? item.hash : undefined}
                        className={`inline-flex items-center gap-1.5 ${itemClass(item.to)}`}
                      >
                        {item.label}
                        {item.label === "AI" && (
                          <Sparkle size={12} className="text-accent" fill="currentColor" strokeWidth={0} aria-hidden="true" />
                        )}
                      </Link>
                    </SheetClose>
                  ))}
                  <SheetClose asChild>
                    <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1.5 ${navBaseClass} ${navIdleTextClass} ${hoverClass}`}>
                      Resume
                    </a>
                  </SheetClose>
                </div>
                <div className="flex items-center gap-5 pt-6 border-t border-border">
                  <ThemeToggle hoverClass={hoverClass} />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-border mt-8">
        <div className="mx-auto max-w-[1100px] px-6 md:px-10 py-8 flex flex-col items-center gap-y-5 lg:grid lg:grid-cols-3 lg:gap-6 lg:items-center">
          {/* Left: copyright */}
          <p className="order-last lg:order-none lg:justify-self-start text-sm text-nav-footer whitespace-pre">
            © 2026 SH.   All rights reserved.
          </p>

          {/* Middle: nav links */}
          <div className="order-1 lg:order-none lg:justify-self-center flex items-center gap-6 text-sm">
            <Link to="/" hash="case-studies" className="text-nav-footer hover:text-hover transition-colors">Case Studies</Link>
            <Link to="/ai" className="text-nav-footer hover:text-hover transition-colors">AI</Link>
            <Link to="/gallery" className="text-nav-footer hover:text-hover transition-colors">Gallery</Link>
            <Link to="/about" className="text-nav-footer hover:text-hover transition-colors">About</Link>
          </div>

          {/* Right: social icons */}
          <div className="order-2 lg:order-none lg:justify-self-end flex items-center gap-5">
            <a href="mailto:surbhihote@gmail.com" className="text-nav-footer hover:text-hover transition-colors" aria-label="Email">
              <Mail size={18} strokeWidth={1.6} />
            </a>
            <a href="https://www.linkedin.com/in/surbhihote/" target="_blank" rel="noopener noreferrer" className="text-nav-footer hover:text-hover transition-colors" aria-label="LinkedIn">
              <Linkedin size={18} strokeWidth={1.6} />
            </a>
            <a href="https://github.com/Sur22" target="_blank" rel="noopener noreferrer" className="text-nav-footer hover:text-hover transition-colors" aria-label="GitHub">
              <Github size={18} strokeWidth={1.6} />
            </a>
          </div>

          {/* Vibe line — hidden at user request */}
          <p className="hidden p text-accent flex items-center gap-1.5">
            Made with <span className="text-red-500">❤️</span> <span className="text-amber-600">🍜</span> <span className="text-emerald-600">🍵</span> and vibe coding
          </p>
        </div>
      </footer>
      <ScrollToTop />
    </div>
  );
}
