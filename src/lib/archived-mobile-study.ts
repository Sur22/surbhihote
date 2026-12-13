// Historical snapshot; do not share its copy with current studies.
import affiliateDashboard from "@/assets/affiliate-dashboard-orders.png.asset.json";
import solace from "@/assets/techpack-monitor-mockup.png.asset.json";
import atlas from "@/assets/case-atlas.png.asset.json";
import notificationBanner from "@/assets/notification-banner.png.asset.json";
import notificationBannerTilted from "@/assets/notification-banner-tilted.png";
import audienceBuilderMockup from "@/assets/audience-builder-mockup.png.asset.json";

export type CaseStudy = {
  slug: "fjord" | "solace" | "solace2" | "atlas" | "atlas2" | "affiliate-platform-redesign" | "affiliate2";
  index: string;
  title: string;
  subtitle: string;
  /* Homepage card copy. Falls back to `subtitle` when absent, so a study whose
     page subtitle is intentionally blank can still carry its own card line. */
  cardSubtitle?: string;
  /* Homepage card heading. Falls back to `title` when absent, so a study can
     carry a longer page heading without it reaching the card. */
  cardTitle?: string;
  client: string;
  year: string;
  role: string;
  timeframe: string;
  tools: string;
  tasksPerformed: string;
  overview: string;
  goal: string;
  research: {
    stakeholderInterview: string;
    userInterview: string;
    userInterviewInsights: { quote: string; author: string }[];
  };
  survey: string;
  strategySectionTitle?: string;
  strategySectionSubtitle?: string;
  strategy: {
    productGoals: {
      intro: string;
      businessGoals: string[];
      userGoals: string[];
      sharedGoals: string[];
      workshopAttendees?: string;
      workshopSchedule?: string;
    };
  };
  brainstorming: string;
  tags: string[];
  cover: string;
  summary: string;
  keywords: string;
  problem: string;
  opportunity?: string;
  approach: string[];
  outcome: { label: string; value: string }[];
  sections: { heading: string; body: string }[];
  hidden?: boolean;
};

const defaultMeta = {
  role: "UI/UX Designer",
  timeframe: "2 Months",
  tools: "Sketchbook & Pencil, Whiteboard, Adobe XD, Miro, Balsamiq\u00a0",
  tasksPerformed:
    "0→1\u00a0Design,User Research, UI/UX Design, Component Design,Interaction Design,\u00a0 User Flows, Wire-framing, Prototyping, Usability Testing, Design Handoff",
  overview:
    "Ampersand is a multiscreen advanced TV advertising company empowering brands to reach audiences with precision at scale. Ampersand is jointly owned by the largest cable operators in the US — Comcast, COX, and Charter. The cross-screen, data-driven solutions, powered by America’s largest TV inventory and largest set of data viewership insights, are revolutionizing TV planning, buying, and measurement. There are three lines of business: National, Local, and Addressable.",
  goal:
    "As a solution to this problem, we wanted to build a tool where\u00a0\n1. Account Executives and Account Directors could build the custom audience without depending on the Data Team.\n2.\u00a0 Cut the waiting time for Account Executives & Account Directors\n\u00a0 \u00a0 \u00a0-The Data team took on average a week of turnaround time to fulfill a custom audience creation.\n3. Take this responsibility off the Data team shoulders.\n4. Cut down the cost of the external tool used to build custom audiences.\u00a0",
  research: {
    stakeholderInterview:
      "After I get a brief from the product team about the new feature and receive the product requirements document (PRD) and competitive analysis, I gain a holistic view of the feature and functionality we are thinking of developing.\nThe stakeholder I interviewed for this feature was the 'Head of Product Development'. It gave me a better understanding of the problem we are trying to solve.\nAs there are many phases and stages in PLM, Product Development Managers were having a hard time managing all the product-related files and data. They had to use multiple tools to manage communication with the factory and the client whenever any change or update was made to the product.",
    userInterview:
      "I went to 5 users for the desk interviews\u00a0and asking them the set of questions; a lean sampling.\u00a0I chose guerrilla, in-context research to get signal fast without derailing a fast-moving team. Everyone gets the notifications but the main issues was the users who handle the PLM and depend on the notifications to track the process and do the next steps\u00a0 'Product Development Managers' Product Managers, also the one who are the account managers has to keep tabs on the process from Sourcing, Pre production and production.\n",
    userInterviewInsights: [
      {
        quote: "\n",
        author: "",
      },
      {
        quote: "",
        author: "",
      },
      {
        quote: "",
        author: "",
      },
      {
        quote: "",
        author: "",
      },
    ],
  },
  survey:
    '\n\n',
  strategy: {
    productGoals: {
      intro:
        "\n",
      businessGoals: [
        "Provide a feature to stand out amongst competitors",
        "Make product strong",
        "Provide solution for user problems",
        "Improve Sales",
      ],
      userGoals: [
        "To work Efficiently",
        "Managing all project related things at one place",
        "Communicate changes to clients & factories",
        "Add material, Trims, Label from directly from library",
        "Ability to reuse existing CAD and Techpack",
      ],
      sharedGoals: [
        "Adding libraries for Techpack, CAD & Materials",
        "Make it easy to communication to client and the factory",
        "Streamline the workflow for users",
      ],
    },
  },
  brainstorming:
    "I had a brainstorming session with the Product team after conducting the user interviews. It was helpful for kickstarting the design phase. With the help of a whiteboard, I showed the product team what design I had in mind as a possible solution for the feature we were building.",
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "atlas2",
    index: "05",
    hidden: true,
    title: "Redesign Product Page\u00a0",
    subtitle: "Organizing and managing notifications to granular level",
    client: "Atlas, NYC",
    year: "2024",
    ...defaultMeta,
    overview:
      "Ampersand is a multiscreen advanced TV advertising company empowering brands to reach audiences with precision at scale. Ampersand is jointly owned by the largest cable operators in the US — Comcast, COX, and Charter. The cross-screen, data-driven solutions, powered by America’s largest TV inventory and largest set of data viewership insights, are revolutionizing TV planning, buying, and measurement. There are three lines of business: National, Local, and Addressable.",
    goal:
      "As a solution to this problem, we wanted to build a tool where\u00a0\n1. Account Executives and Account Directors could build the custom audience without depending on the Data Team.\n2.\u00a0 Cut the waiting time for Account Executives & Account Directors\n\u00a0 \u00a0 \u00a0-The Data team took on average a week of turnaround time to fulfill a custom audience creation.\n3. Take this responsibility off the Data team shoulders.\n4. Cut down the cost of the external tool used to build custom audiences.\u00a0",
    research: {
      ...defaultMeta.research,
      userInterviewInsights: [
        {
          quote: '"Only few notifications are really important to me, I should be able to control which notifications I want to see and which one I don\'t."',
          author: "Client",
        },
        {
          quote: '"Once I missed out on an important notification and as a result the product got delayed."',
          author: "Production Manager",
        },
        {
          quote: '"Every time I have to scroll through notifications to find notifications I need to see, which is very time consuming."',
          author: "Product Development Manager",
        },
        {
          quote: '"Managing more than 40+ products for a client company is pretty hectic and notifications are a mess"',
          author: "Company Account Manager",
        },
      ],
    },
    role: "Founding UI UX Designer (Sole)",
    tags: ["mobile", "iOS", "Android", "PLM", "ERP"],
    cover: atlas.url,
    summary:
      "Product page redesign for a supply-chain PLM web app — restructuring layout and information density to reduce clutter and speed up findability.",
    keywords:
      "product page redesign UX, supply chain PLM design, enterprise product page UI, PLM web app design, information density UX, B2B product page design", 
    problem:
      "Atlas had a beautiful map and a separate, ugly itinerary. Users were copying place names between the two all day. Conversion to paid was stuck at 1.8% because the free product never felt finished.",
    approach: [
      "Killed the two-panel layout. Map and list now share one scroll surface that responds to zoom.",
      "Designed 'pinch-to-day' — a gesture that collapses the map to a calendar strip and back.",
      "Built a kit of 9 itinerary blocks (meal, transit, stay, note…) that snap to the map.",
      "Shipped a public beta to the existing power-user community in week 7 — their feedback shaped v1.",
    ],
    outcome: [
      { label: "Reduction in Missed Deadlines", value: "-48%" },
      { label: "Client Satisfaction Rate Increased ", value: "43 → 52" },
      { label: "Reduced Missed Notifications", value: "87%" },
      { label: "User Satisfaction\u00a0\u00a0", value: "+9" },
    ],
    sections: [
      {
        heading: "One surface",
        body: "The single biggest fix was geometric. Map and itinerary had been two panels arguing for attention. We collapsed them into one continuous canvas — the map IS the document, the pins ARE the list. Suddenly planning felt like sketching on a napkin again.",
      },
      {
        heading: "Pinch-to-day",
        body: "A single gesture switches the canvas between geographic and chronological views. Pinch in: you see the trip on a map. Pinch out: you see it on a calendar. Same content, two lenses. We prototyped this in Origami before committing — gesture work doesn't survive being mocked up in Figma.",
      },
      {
        heading: "Snap blocks",
        body: "9 itinerary block types — meal, stay, transit, note, photo, link, ticket, day-header, free-time. Each snaps to a pin and inherits its color. The constraint kept the surface clean and let us avoid building a form-builder.",
      },
    ],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
