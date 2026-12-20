import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useId, useState } from "react";
import { Phone, Mail, Linkedin, Download, Camera, UtensilsCrossed, Coffee, Footprints, GraduationCap, HeartHandshake, Music, ArrowLeft, ArrowRight, type LucideIcon } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext, CarouselDots, type CarouselApi } from "@/components/ui/carousel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProtectedImage } from "@/components/ProtectedImage";
import portrait from "@/assets/about-portrait.jpg";
import g7 from "@/assets/gallery-7.jpg";
import g8 from "@/assets/gallery-8.webp";
import g9 from "@/assets/gallery-9.jpg";
import g10 from "@/assets/gallery-10.jpg";
import g11 from "@/assets/gallery-11.jpg";
import g12 from "@/assets/gallery-12.jpg";
import nycStreetTaxi from "@/assets/nyc-street-taxi.jpg.asset.json";
import ramenKaraage from "@/assets/ramen-karaage.jpg.asset.json";
import mountainAerial from "@/assets/mountain-aerial.jpg.asset.json";
import curryBasil from "@/assets/curry-basil.jpg.asset.json";
import fishWildRice from "@/assets/fish-wild-rice.jpg.asset.json";
import cheesecakeBerries from "@/assets/cheesecake-berries.jpg.asset.json";
import crescentMoon from "@/assets/crescent-moon.jpg.asset.json";
import kayakFjord from "@/assets/kayak-fjord.jpg.asset.json";
import nycRiverMural from "@/assets/nyc-river-mural.jpg.asset.json";
import roadSunsetStorm from "@/assets/road-sunset-storm.jpg.asset.json";
import forestTreeRoots from "@/assets/forest-tree-roots.jpg.asset.json";
import concertGuitarist from "@/assets/concert-guitarist.jpg.asset.json";
import mountainOverlookSelfie from "@/assets/mountain-overlook-selfie.jpg.asset.json";
import graniteValleyOverlook from "@/assets/granite-valley-overlook.jpg.asset.json";
import concertArenaScreen from "@/assets/concert-arena-screen.jpg.asset.json";
import chickenCurryBungalow from "@/assets/chicken-curry-bungalow.jpg.asset.json";
import seaKayak from "@/assets/sea-kayak.jpg.asset.json";
import skylineEqualizer from "@/assets/skyline-equalizer.png.asset.json";
import vanGoghBrooklynBridge from "@/assets/van-gogh-brooklyn-bridge.png.asset.json";
import ampersandLogo from "@/assets/clients/ampersand.webp";
import suuchiLogo from "@/assets/clients/suuchi.png";
import spacewoodLogo from "@/assets/clients/spacewood.png";
import madLogo from "@/assets/clients/mad.png";


export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | Surbhi Hote, Lead Product Designer" },
      { name: "description", content: "Surbhi Hote is a Lead Product Designer specializing in complex B2B and enterprise products. Background in computer science, research-led process, and end-to-end ownership from problem to launch." },
      { property: "og:title", content: "About | Surbhi Hote, Lead Product Designer" },
      { property: "og:description", content: "Surbhi Hote is a Lead Product Designer specializing in complex B2B and enterprise products. Background in computer science, research-led process, and end-to-end ownership from problem to launch." },
      { name: "twitter:title", content: "About | Surbhi Hote, Lead Product Designer" },
      { name: "twitter:description", content: "Surbhi Hote is a Lead Product Designer specializing in complex B2B and enterprise products. Background in computer science, research-led process, and end-to-end ownership from problem to launch." },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "https://surbhihote.com/about" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://surbhihote.com/about" }],

    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        mainEntity: {
          "@type": "Person",
          name: "Surbhi Hote",
          jobTitle: "Lead Product Designer",
          url: "https://surbhihote.com",
          image: "https://surbhihote.com/assets/about-portrait-T_FOZJXe.jpg",
          email: "surbhihote@gmail.com",
          description: "Lead Product Designer specializing in complex B2B, enterprise, and ad-tech products, with a computer science background and a research-led, outcome-driven process.",
          worksFor: { "@type": "Organization", name: "Ampersand" },
          alumniOf: { "@type": "CollegeOrUniversity", name: "Texas A & M University" },
          knowsAbout: [
            "Product Design", "UX Design", "UI Design", "Design Systems",
            "B2B Enterprise Software", "Ad Tech", "User Research",
            "0-to-1 Product Design", "AI-assisted Design",
          ],
          address: {
            "@type": "PostalAddress",
            addressLocality: "New York",
            addressRegion: "NY",
            addressCountry: "US",
          },
          sameAs: ["https://www.linkedin.com/in/surbhihote/"],
        },
      }),
    }],
  }),
  component: AboutPage,
});

type CarouselPhoto = { src: string; alt: string; caption?: string };

const galleryImages: CarouselPhoto[] = [
  { src: g7, alt: "City skyline at night with full moon", caption: "Times Square, NYC 🌃🌕" },
  { src: g8, alt: "Skyscrapers from below against blue sky", caption: "Midtown Manhattan 🏙️☁️" },
  { src: g9, alt: "Black-and-white photograph of a New York City subway platform with a train and station signs", caption: "NYC, Subway 🚇" },
  { src: g10, alt: "Geodesic sphere facade glowing at sunset with palm tree silhouettes", caption: "Epcot Disneyland ,Florida 🌐🌴" },
  { src: g11, alt: "Aerial view of a bright sunset above layered clouds", caption: "sunset from the air 🌅✈️" },
  { src: nycStreetTaxi.url, alt: "New York City street with glass skyscrapers and a yellow taxi" },
  { src: g12, alt: "Dramatic sunset with the sun peeking through dark clouds above a city skyline", caption: "Sunset from my rooftop 🌇☁️" },
  { src: ramenKaraage.url, alt: "Bowl of ramen topped with fried chicken, a soft-boiled egg and scallions", caption: "Muteki Ramen- My fav Japanese Spot 🍜🥢" },
  { src: mountainAerial.url, alt: "Aerial view of snow-dusted mountain ridges from an airplane window" },
  { src: curryBasil.url, alt: "Metal bowl of orange curry noodle soup garnished with basil and lime", caption: "Elephant Ear, NYC my fav Thai place 🍜🫖" },
  { src: crescentMoon.url, alt: "Crescent moon showing lunar surface texture against a dark night sky" },
  { src: fishWildRice.url, alt: "Plated fish fillet with herbs and cherry tomatoes, served with wild rice and a green salad", caption: "Local Food - Gaspe, Canada 🇨🇦\nFresh cod with wild rice 🐟🍚" },
  { src: kayakFjord.url, alt: "Bow of a yellow kayak with a red dry bag, paddling on a fjord" },
  { src: cheesecakeBerries.url, alt: "Slice of cheesecake with berry compote, blueberries and mint", caption: "Homemade Greek Yogurt Cheese cake, Ask me for the healthy dessert recipes if you have a sweet tooth 🍰🫐" },
  { src: nycRiverMural.url, alt: "Illustrated waterfall and greenery painted across a New York City pedestrian plaza between skyscrapers", caption: "NYC with my perspective 🎨🏙️" },
  { src: roadSunsetStorm.url, alt: "Sunset glow behind towering storm clouds over a two-lane road lined with tree silhouettes", caption: "Sunset in Quebec, Canada 🌅🇨🇦" },
];

const upperGalleryImages: CarouselPhoto[] = [
  ...galleryImages.slice(0, 8),
  { src: forestTreeRoots.url, alt: "Surbhi standing beside the sprawling roots of a fallen tree in a forest", caption: "Sequia National Park 🌲🥾" },
  { src: mountainOverlookSelfie.url, alt: "Surbhi wearing sunglasses at a mountain overlook beneath a blue sky" },
  { src: concertArenaScreen.url, alt: "Concert arena with a performer displayed on a brightly lit stage screen" },
  { src: chickenCurryBungalow.url, alt: "Chicken curry garnished with herbs and a green pepper at Bungalow", caption: "Chicken Curry at Bungalow 🍛" },
  { src: seaKayak.url, alt: "View from the cockpit of a kayak paddling on open water with other kayakers ahead along a forested coastline", caption: "Sea kayak 🛶" },
  { src: skylineEqualizer.url, alt: "Music player screen showing Empire State of Mind over a city skyline at sunset reflected in water", caption: "Skyline equalizer 🎧🌆" },
];

const lowerGalleryImages: CarouselPhoto[] = [
  ...galleryImages.slice(8),
  { src: concertGuitarist.url, alt: "Guitarist in a red outfit performing under colorful concert lights" },
  { src: graniteValleyOverlook.url, alt: "Surbhi sitting on rocks above a valley framed by granite cliffs", caption: "Yosemite National Park 🏞️🥾" },
  { src: vanGoghBrooklynBridge.url, alt: "Brooklyn Bridge beneath a swirling orange and purple sky in Van Gogh style", caption: "Van Gogh style Brooklyn Bridge" },
];

function CaptionedPhoto({ photo }: { photo: CarouselPhoto }) {
  const [open, setOpen] = useState(false);
  const captionId = useId();
  const image = <ProtectedImage src={photo.src} alt={photo.alt} className="rounded-[8px]" wrapperClassName="rounded-[8px] aspect-[4/5] dark:border-[0.2px] dark:border-foreground" />;

  if (!photo.caption) return image;

  return (
    <div className="relative" dir="ltr">
      <button
        type="button"
        aria-label={photo.alt}
        aria-describedby={open ? captionId : undefined}
        className="block w-full rounded-[8px] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={(event) => { if (event.detail > 0) setOpen(true); }}
        onKeyDown={(event) => { if (event.key === "Escape") setOpen(false); }}
      >
        {image}
      </button>
      {open && (
        <div id={captionId} role="tooltip" className="pointer-events-none absolute left-1/2 top-1/2 z-10 w-max max-w-[calc(100%-16px)] -translate-x-1/2 -translate-y-1/2 rounded-[28px] bg-band/50 px-5 py-3 whitespace-pre-line text-center text-[10px] leading-relaxed text-band-foreground shadow-sm">
          {photo.caption}
        </div>
      )}
    </div>
  );
}

const services = [
  { n: "01", t: "Systems-Level Thinking", d: "I don't just design screens; I design scalable systems that bridge the gap between technical complexity and user needs." },
  { n: "02", t: "Absolute Learner", d: "My endless curiosity of learning about design, new technology, business, different perspective, anything and everything which interests me, I try to learn about it." },
  { n: "03", t: "Outcome-Driven", d: "Focusing on tangible business and user outcomes over mere outputs, ensuring design directly contributes to success." },
  { n: "04", t: "Technical Grounding", d: "My background in Information Technology Engineering and Master's in Computer Science ensures designs are not only beautiful but also technically robust and feasible." },
  { n: "05", t: "Data Driven Design", d: "My design decisions are informed by research and numbers rather than depending on just assumptions.I see the pattern in the data which helps the product and users." },
  { n: "06", t: "AI Forward Design", d: "I embrace and adapt quickly to the changing technology and to the environment.I integrated AI in design process involving,Research, Writing, Prototyping, Testing and subsequent Design Iterations keeping human judgment at the center." },
];

const testimonials = [
  {
    paragraphs: [
      "I’ve had the pleasure of working with Surbhi for five years. She is a highly dependable designer who brings a strong focus on user needs to every project. She understands complex workflows, turns requirements into clear and effective designs, and consistently delivers excellent work under tight deadlines. Her attention to detail and commitment to the team make her an invaluable partner.",
      "Surbhi also brings genuine thoughtfulness to the people she works with. She pays attention to how her colleagues are doing and takes the time to offer support and encouragement when it matters.",
    ],
    name: "Kyle Hustek",
    role: "Sr. Product Manager, Ampersand",
  },
  {
    paragraphs: [
      "I worked with Surbhi at Suuchi Inc.",
      "Surbhi was an exceptionally collaborative design partner who understood both user workflows and technical constraints. She worked closely with engineering throughout the process from prototypes and handoff through implementation and release to ensure designs were feasible, clear, and high quality. Her reusable patterns and design-system contributions improved consistency across our web and mobile product. I would be happy to work with her again.She would be a great asset to any team she works with.",
    ],
    name: "Sweta Bhatt",
    role: "Sr. Software Engineer | Software Engineering Manager, Suuchi Inc.",
  },
  {
    paragraphs: [
      "I had the pleasure of having Surbhi in my engineering organization at Ampersand, where she was the sole UX designer on our AND platform. Surbhi owned design end to end, from user research all the way through implementation, and she did it with real ownership.",
      "What stood out most was the impact of her research. Her findings showed that platform stability was hurting the customer experience, which led to the formation of our Stability Taskforce and helped improve the AND platform’s NPS score. That is UX research changing what the organization chose to work on.",
      "Surbhi also worked closely with our engineering and QA teams every day. She understood technical constraints, was pragmatic about trade-offs, and was a true partner to the engineers building her designs.",
      "Any team would benefit from having Surbhi on board, and I recommend her without hesitation",
    ],
    name: "Gerrit Niemeijer",
    role: "CTO, Ampersand",
  },
];

const moreAboutMeTabs = [
  { id: "got-into-design", label: "How I got into design" },
  { id: "idea-to-build", label: "From idea to build" },
  { id: "best-work", label: "Where I do my best work" },
  { id: "not-a-match", label: "Probably not a match if..." },
  { id: "take-on-ai", label: "AI" },
  { id: "outside-work", label: "Outside work" },
];

const moreAboutMeTabClass = "min-h-10 whitespace-normal rounded-sm border border-border px-4 py-3 text-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-none";

const outsideWorkItems = [
  { t: "Mentoring", d: "I mentor early-career designers, design students and career changers.", icon: GraduationCap },
  { t: "Volunteering", d: "I've volunteered with Make A Difference (Non-profit), teaching under privileged children and served as Secretary of Javelina Students Sustainability during my master's.", icon: HeartHandshake },
  { t: "Tea, always", d: "An even bigger tea lover. Conversations go better over a cup, and it is the reason I know the tea shops near me.", icon: Coffee },
  { t: "Travel", d: "I love traveling, hiking, kayaking being close to the nature by visiting national parks, apart from going to various cities, museums, art exhibits , mountains, beaches and much more. ", icon: Footprints },
  { t: "Behind the camera", d: "I click the city ,subway platforms, food, sunsets, moon rise and anything and everything which my eyes find beautiful.", icon: Camera },
  { t: "Music", d: "My day feels incomplete without music. Jazz, indie, Bollywood, Indian classical, R&B, instrumental: my playlist has no single genre, and neither do I. I catch three or four concerts a year.", icon: Music },
  { t: "Food first", d: "I'm a big foodie and love cooking. I believe you only really know a place once you've explored its regional food. I take my research seriously.", icon: UtensilsCrossed },
];

function OutsideWorkItem({ item }: { item: { t: string; d: string; icon: LucideIcon } }) {
  const Icon = item.icon;
  return (
    <div className="flex gap-5">
      <Icon size={26} strokeWidth={1.5} className="text-accent shrink-0 mt-1" aria-hidden />
      <div>
        <h3 className="font-serif text-2xl mb-2">{item.t}</h3>
        <p className="text-base leading-relaxed text-foreground/75">{item.d}</p>
      </div>
    </div>
  );
}

function AboutPage() {
  const [upperPhotoApi, setUpperPhotoApi] = useState<CarouselApi>();
  const [lowerPhotoApi, setLowerPhotoApi] = useState<CarouselApi>();
  const [photosPlaying, setPhotosPlaying] = useState(false);
  const [photosHovered, setPhotosHovered] = useState(false);
  const [photosFocused, setPhotosFocused] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPhotosPlaying(!motion.matches);
    update();
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!photosPlaying || photosHovered || photosFocused || !upperPhotoApi || !lowerPhotoApi) return;
    const timer = window.setInterval(() => {
      upperPhotoApi.scrollNext();
      lowerPhotoApi.scrollNext();
    }, 2500);
    return () => window.clearInterval(timer);
  }, [photosPlaying, photosHovered, photosFocused, upperPhotoApi, lowerPhotoApi]);

  return (
    <SiteLayout>
      <section className="mx-auto max-w-[1100px] px-6 md:px-10 pt-16 md:pt-24 pb-16 md:pb-24">
        <div className="mb-10 md:mb-14">
          <p className="eyebrow mb-3 text-accent">The Impact-Driven Value Creator</p>
          <h1 className="font-serif text-[clamp(2rem,6vw,5.5rem)] leading-[1.1]">
            <span className="text-foreground not-italic">Surbhi Hote</span><br />
            <em className="text-accent italic">Senior Product Designer</em>
          </h1>
        </div>

        <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-start">
          <div className="md:col-span-5 order-1">
            <div className="relative">
              <div
                aria-hidden
                className="absolute inset-0 rounded-[5%] border-2 border-foreground/20"
                style={{ transform: "rotate(6deg)" }}
              />
              <div className="relative overflow-hidden rounded-[5%] aspect-[4/5]">
                <img src={portrait} alt="Surbhi Hote at her studio desk" width={1000} height={1300} loading="lazy" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
          <div className="md:col-span-7 order-2">
            <div className="prose max-w-none space-y-6 text-base md:text-lg leading-relaxed text-foreground/80">
              <p>
                Hi again! I am currently working at Ampersand, a B2B&nbsp; Enterprise Ad-Tech Company in New York.I am leading end to end design process and have been the sole product designer for the last four years. I blend tech, design and strategy, to solve complex problems. I care most about outcomes that hold up after launch, not just screens that look good in a portfolio.
              </p>
              <p>
                Before Ampersand, I was the founding designer at Suuchi Inc., where I built a B2B supply-chain platform from zero to one. I hold a Master's in Computer Science and started my career as a developer, which shapes how I design: I can sit with engineering in the details and still keep the whole system in view.
              </p>
              <p>
                For me, it's all about creating tangible value and outcomes that stick. I am a curious creative who likes to explore and learn about what could be and a critical thinker who likes to evaluate what works best for now and the applicable steps needed to move forward. Through my work, I want to help create useful, engaging, and intuitive solutions that help people improve their lives.
              </p>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button asChild size="lg">
                <Link to="/" hash="case-studies">
                  See my work
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="https://docs.google.com/document/d/18LdfBEqmdi4HAGj1VbHkW_BTY7UHecJ5/edit?usp=sharing&ouid=115603348250759583791&rtpof=true&sd=true" target="_blank" rel="noopener noreferrer">
                  <Download className="mr-2 h-4 w-4" />
                  Resume
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-6 md:px-10"><div className="rule" /></div>

      {/* Services */}
      <section className="mx-auto max-w-[1100px] px-6 md:px-10 py-16 md:py-24">
        <p className="eyebrow mb-10">Design values</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {services.map((s) => (
            <div key={s.n}>
              <h3 className="font-serif text-2xl mb-3">{s.t}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-6 md:px-10"><div className="rule" /></div>

      {/* How I Work */}
      <section id="how-i-work" className="mx-auto max-w-[1100px] px-6 md:px-10 py-16 md:py-24">
        <div className="mb-12">
          <p className="eyebrow mb-4">Approach</p>
          <h2 className="font-serif" style={{ fontSize: '62px' }}>{"\n"}</h2>
          <p className="text-base leading-relaxed text-foreground/75">
            My values show up in how I work. Every problem is different, so I adapt these steps to fit it.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
          {[
            { n: "01", t: "Frame the problem", d: "Turn ambiguous business challenges into clear product opportunities.Start with the why: the problem, the business metric we want to move, who we're designing for." },
            { n: "02", t: "Find the signal", d: "Combine research, behavioral data, and business context." },
            { n: "03", t: "Align the team", d: "Bring Product, Engineering, leadership, and users into the decision." },
            { n: "04", t: "Design the system", d: "Create scalable workflows rather than isolated screens." },
            { n: "05", t: "Validate and ship", d: "Test assumptions early and partner closely with engineering." },
            { n: "06", t: "Measure the outcome", d: "Track whether the product actually improved the business or user experience." },
          ].map((item) => (
            <div key={item.n} className="flex gap-5">
              <span className="font-serif text-2xl text-accent shrink-0">{item.n}</span>
              <div>
                <h3 className="font-serif text-2xl mb-2">{item.t}</h3>
                <p className="text-base leading-relaxed text-foreground/75">{item.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-6 md:px-10"><div className="rule" /></div>

      {/* Testimonials */}
      <section className="mx-auto max-w-[1100px] px-6 md:px-10 py-16 md:py-24">
        <p className="eyebrow mb-8">Testimonials</p>
        <Carousel opts={{ loop: true }} className="relative group">
          <CarouselContent>
            {testimonials.map((t) => (
              <CarouselItem key={t.name + t.role} className="flex items-center justify-center">
                <figure className="flex h-full w-full flex-col border border-border rounded-sm p-6 md:p-10">
                  <blockquote className="max-w-[860px] font-serif text-xl leading-relaxed text-foreground/90">
                    {t.paragraphs.map((p, i) => (
                      <p key={p} className={i > 0 ? "mt-5" : undefined}>
                        {i === 0 ? "\u201C" : ""}
                        {p}
                        {i === t.paragraphs.length - 1 ? "\u201D" : ""}
                      </p>
                    ))}
                  </blockquote>
                  <figcaption className="mt-auto pt-8">
                    <div className="rule mb-4" />
                    <p className="font-serif text-lg">{t.name}</p>
                    <p className="text-sm text-foreground/60">{t.role}</p>
                  </figcaption>
                </figure>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="-left-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <CarouselNext className="-right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <CarouselDots />
        </Carousel>
      </section>

      <div className="mx-auto max-w-[1100px] px-6 md:px-10"><div className="rule" /></div>

      {/* Clients */}
      <section className="mx-auto max-w-[1100px] px-6 md:px-10 py-16 md:py-24">
        <div className="flex flex-col gap-8 md:gap-10">
          <p className="eyebrow">Trusted by</p>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 md:gap-8">
            {[
              { name: "Ampersand", src: ampersandLogo, dark: false },
              { name: "Suuchi Inc.", src: suuchiLogo, dark: false },
              { name: "Spacewood", src: spacewoodLogo, dark: true },
              { name: "Make a Difference", src: madLogo, dark: false },
              { name: "G.N. Computing", src: undefined, dark: false },
            ].map((c) => (
              <div
                key={c.name}
                className={`shrink-0 flex items-center justify-center h-14 md:h-16 px-3 rounded-sm ${c.dark ? "bg-black" : ""}`}
              >
                {c.src ? (
                  <img
                    src={c.src}
                    alt={c.name}
                    loading="lazy"
                    className={`h-10 md:h-12 w-auto object-contain opacity-90 hover:opacity-100 transition-opacity ${c.name === "Spacewood" ? "scale-[0.8]" : ""}`}
                  />
                ) : (
                  <span className="font-serif font-bold text-[1.875rem] md:text-[2.125rem] whitespace-nowrap opacity-90 hover:opacity-100 transition-opacity" style={{ color: "#4a6079" }}>
                    {c.name}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-6 md:px-10"><div className="rule" /></div>

      {/* More about me */}
      <section id="more-about-me" className="mx-auto max-w-[1100px] px-6 md:px-10 py-16 md:py-24">
        <div className="mb-12">
          <p className="eyebrow mb-4">More about me</p>
          <h2 className="font-serif" style={{ fontSize: '62px' }}>{"\n"}</h2>
        </div>

        <Tabs defaultValue="got-into-design">
          <div className="border-b border-border pb-4">
            <TabsList aria-label="More about me" className="h-auto w-full flex flex-wrap justify-start gap-2 rounded-none bg-transparent p-0">
              {moreAboutMeTabs.map((tab) => (
                <TabsTrigger key={tab.id} value={tab.id} className={moreAboutMeTabClass}>
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          <TabsContent value="got-into-design" className="mt-7">
            <div className="max-w-3xl">
              <h3 className="h3 mb-6">I started as a developer and <span className="md:whitespace-nowrap">followed the question before the code.</span></h3>
              <p className="text-lg leading-relaxed text-foreground/85">
                I was always drawing, painting or taking photos as a kid. After studying engineering and working as a developer, I found design was where my technical and creative sides finally fit together. I used to write the code. Now I'm the designer asking engineers to move something two pixels to the left. I understand both sides of that conversation.
              </p>
            </div>
          </TabsContent>

          <TabsContent value="idea-to-build" className="mt-7">
            <div className="max-w-3xl">
              <h3 className="h3 mb-6">The eureka moment</h3>
              <p className="text-lg leading-relaxed text-foreground/85">
                I'll brainstorm, dig through the research, sometimes sleep on it, and then I finally find a clear answer at the random time of the day. I love digging into research data until real insights come out of it, and I love the product thinking and design strategy that shape where a product goes.
              </p>
              <h3 className="h3 mt-10 mb-6">Building with engineers</h3>
              <p className="text-lg leading-relaxed text-foreground/85">
                At Suuchi I coded the front end of the product I was designing, so I design with feasibility in mind. At Ampersand I work with engineers, PMs and QA every day. I prototype in Figma Make, Claude Code, Cursor, Lovable etc. and I built this site myself.
              </p>
            </div>
          </TabsContent>

          <TabsContent value="best-work" className="mt-7">
            <div className="max-w-3xl">
              <h3 className="h3 mb-6">Complex systems and constraints that are real.</h3>
              <p className="whitespace-pre-line text-lg leading-relaxed text-foreground/85">
                {`• Complex B2B products where several roles share one workflow
• Data-heavy platforms that need to feel simple
• Products still taking shape, whether that's 0 to 1 or a full redesign
• Collaborative teams. I work closely with PMs, engineers, QA, sales and leadership to get things built.
• New industries - I learned supply chain and TV advertising from scratch`}
              </p>
            </div>
          </TabsContent>

          <TabsContent value="not-a-match" className="mt-7">
            <div className="max-w-3xl">
              <h3 className="h3 mb-6">It is worth being honest about the fit.</h3>
              <p className="whitespace-pre-line text-lg leading-relaxed text-foreground/85">
                {`• Teams only talk to each other through tickets
• Decisions are made by who's loudest in the room
• Being right matters more than getting it right
• Design gets called in at the end to "make it look nice"
• Research gets skipped because "we already know what users want"
• Success means shipping features, not solving problems`}
              </p>
            </div>
          </TabsContent>

          <TabsContent value="take-on-ai" className="mt-7">
            <div className="max-w-3xl">
              <h3 className="h3 mb-6">Practical AI</h3>
              <p className="whitespace-pre-line text-lg leading-relaxed text-foreground/85">
                {`Not everything needs AI. It's only worth it when you can measure what it delivers against what it costs. When it does earn its place, I use it to speed up the work, not to make the decisions. I structure the data before I hand it over, check what it tells me against real sources, and keep the judgment calls with me.\n\n\nP.S. - Put guardrails in place before you bring AI into your design process. `}
                <Link
                  to="/ai/$slug"
                  params={{ slug: "resources" }}
                  hash="ai-guardrails-for-design"
                  className="font-medium text-foreground underline decoration-foreground/25 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent/60"
                >
                  {"\nHere's how I do it →"}
                </Link>
              </p>
            </div>
          </TabsContent>

          <TabsContent value="outside-work" className="mt-7">
            <h3 className="h3 mb-6">A few things that fill the rest of my week.</h3>
            <div className="flex flex-col gap-6 md:hidden">
              {outsideWorkItems.map((item) => (
                <OutsideWorkItem key={item.t} item={item} />
              ))}
            </div>
            <div className="hidden grid-cols-2 gap-x-12 md:grid">
              {[0, 1].map((column) => (
                <div key={column} className="flex flex-col gap-6">
                  {outsideWorkItems
                    .filter((_, i) => i % 2 === column)
                    .map((item) => (
                      <OutsideWorkItem key={item.t} item={item} />
                    ))}
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </section>

      <div className="mx-auto max-w-[1100px] px-6 md:px-10"><div className="rule" /></div>

      {/* Image Carousel */}
      <section className="mx-auto max-w-[1100px] px-6 md:px-10 py-16 md:py-24">
        <p className="eyebrow mb-8">OTHER THAN DESIGN - PHOTOGRAPHY | FOOD | TRAVEL I POV-ILLUSTRATIONS&nbsp;</p>
        <div
          onMouseEnter={() => setPhotosHovered(true)}
          onMouseLeave={() => setPhotosHovered(false)}
          onFocusCapture={() => setPhotosFocused(true)}
          onClickCapture={() => setPhotosPlaying(false)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setPhotosFocused(false);
          }}
        >
        <Carousel
          opts={{ loop: true, align: "start" }}
          setApi={setUpperPhotoApi}
          className="w-full"
          aria-label="Photo row scrolling left"
        >
          <CarouselContent>
            {upperGalleryImages.map((g) => (
              <CarouselItem key={g.src} className="basis-[calc(37.2614375%+10.0382px)] sm:basis-[calc(18.63071875%+10.0382px)] lg:basis-[calc(12.420479%+10.0382px)]">
                <CaptionedPhoto photo={g} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
        <Carousel
          opts={{ loop: true, align: "start", direction: "rtl" }}
          setApi={setLowerPhotoApi}
          dir="rtl"
          className="mt-6 w-full"
          aria-label="Photo row scrolling right"
        >
          <CarouselContent className="ml-0 -mr-4">
            {lowerGalleryImages.map((g) => (
              <CarouselItem key={g.src} className="pl-0 pr-4 basis-[calc(37.2614375%+10.0382px)] sm:basis-[calc(18.63071875%+10.0382px)] lg:basis-[calc(12.420479%+10.0382px)]">
                <CaptionedPhoto photo={g} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
        <div className="hidden">
          <Button type="button" variant="ghost" size="icon" aria-label="Previous photos" onClick={() => {
            setPhotosPlaying(false);
            upperPhotoApi?.scrollPrev();
            lowerPhotoApi?.scrollPrev();
          }}><ArrowLeft className="size-4" /></Button>
          <Button type="button" variant="ghost" size="icon" aria-label="Next photos" onClick={() => {
            setPhotosPlaying(false);
            upperPhotoApi?.scrollNext();
            lowerPhotoApi?.scrollNext();
          }}><ArrowRight className="size-4" /></Button>
        </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-6 md:px-10"><div className="rule" /></div>



      {/* Get in Touch */}
      <section className="mx-auto max-w-[1100px] px-6 md:px-10 py-16 md:py-24">
        <p className="eyebrow mb-6 text-accent">Let's connect</p>
        <h2 className="display text-[clamp(2.25rem,6vw,5rem)] mb-6">Get in Touch</h2>
        <p className="text-base md:text-lg text-foreground/70 max-w-xl mb-12">
          Have a role in mind, a project idea, or just want to talk design over tea? I'd love to hear from you. Also up for a food and photo walk around the city.
        </p>
        <div className="grid sm:grid-cols-2 gap-6 contact-discs">
          <a href="tel:+17134807041" className="hidden group border border-border rounded-sm p-6 md:p-8 hover:border-foreground transition-colors">
            <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mb-8">
              <Phone size={18} className="text-muted-foreground" />
            </div>
            <p className="eyebrow mb-3">Phone</p>
            <p className="font-serif text-2xl">+1 713 480 7041</p>
          </a>
          <a href="mailto:surbhihote@gmail.com" className="group border border-border rounded-sm p-6 md:p-8 hover:border-foreground transition-colors">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 shrink-0 rounded-full bg-secondary flex items-center justify-center">
                <Mail size={18} className="text-muted-foreground" />
              </div>
              <p className="eyebrow">Email</p>
            </div>
            <p className="font-serif text-2xl break-all">surbhihote@gmail.com</p>
          </a>
          <a href="https://www.linkedin.com/in/surbhihote/" target="_blank" rel="noopener noreferrer" className="group border border-border rounded-sm p-6 md:p-8 hover:border-foreground transition-colors">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 shrink-0 rounded-full bg-secondary flex items-center justify-center">
                <Linkedin size={18} className="text-muted-foreground" />
              </div>
              <p className="eyebrow">LinkedIn</p>
            </div>
            <p className="font-serif text-2xl inline-flex items-center gap-2">Connect with me <span aria-hidden>↗</span></p>
          </a>
        </div>
      </section>

    </SiteLayout>
  );
}
