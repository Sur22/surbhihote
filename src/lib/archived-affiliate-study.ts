// Historical snapshot; do not share its copy with current studies.
import fjord from "@/assets/case-fjord.png.asset.json";
import solace from "@/assets/case-solace.png.asset.json";
import atlas from "@/assets/case-atlas.png.asset.json";

export type CaseStudy = {
  slug: "fjord" | "solace" | "atlas" | "atlas2" | "fjord2" | "fjord3";
  index: string;
  title: string;
  subtitle: string;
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
  problem: string;
  approach: string[];
  outcome: { label: string; value: string }[];
  sections: { heading: string; body: string }[];
};

const defaultMeta = {
  role: "UI/UX Designer",
  timeframe: "1 Weeks",
  tools: "Adobe XD, Miro, Confluence, JIRA",
  tasksPerformed:
    "End to End Design, User Research, UI Design, User Flows, Wire-framing, Prototyping, Usability Testing, Design Handoff, Collaborate with Product, Engineering and QA teams.",
  overview:
    "The GRID enables real-time collaboration through the supply chain providing users visibility into the manufacturing process as well as keeping the stakeholders informed about all the processes within their supply chain. GRID serves as a communication tool where the all active users within the supply chain can interact throughout the manufacturing process while allowing the client to request changes, share & update documents, and leave comments.\n",
  goal:
    "The goal is to give users \u00a0flexibility and control on subscribing to the notifications which are useful and specific to\u00a0 their job profile\u00a0\n1.\u00a0 Provide different user types ability to pick and choose the notifications that are important to get there job done\n2. Serve users ability to choose the notifications that they would like to receive per company/product/stage\n3.\u00a0 Allow users ability to switch on/off notifications at any point of time\n4. Ability to create a notification template (for web only)\n\n\n",
  research: {
    stakeholderInterview:
      "After I get a brief from product team about the new feature and receive the product requirement document(PRD) and comitative analysis to get holistic idea of the feature and the functionality we are thinking of developing.\nI interviewed stakeholder of this feature was the 'Head of Product Development' team. It gave me better understanding of the problem we are trying to solve.\nAs there are many phases and stages of PLM Product Development Managers were having hard time managing all the product related files and data. They had to use multiple tools to manage the communication with the factory and the client when any change/ update was made for the product",
    userInterview:
      "As there are multiple user types I recruited 5 different type of users; which included users who requested the feature to get sense of what kind of notifications are important to which type of users and conducted user interview.\nAfter talking to all the users I understood their frustration and the pain points. Following are some of the things which users said during the user interview.\nAs a fast growing startup environment and everyone is being busy I carried out the users interview by going to their desks and asking them the set of questions.\u00a0\n\n",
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
    "I  had a brainstorming session with the Product team after conducting the user interviews. It was helpful for kickstarting the design phase. with the help of whiteboard I showed product team what design I  have in my mind as a possible solution for the feature we are building.",
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "fjord3",
    index: "05",
    title: "Affiliates Website Redesign (Copy)",
    subtitle: "Redesigning a legacy application\u00a0",
    client: "Fjord, Oslo",
    year: "2025",
    ...defaultMeta,
    strategySectionTitle: "Design Thinking Workshop",
    strategySectionSubtitle: "Planning",
    strategy: {
      ...defaultMeta.strategy,
      productGoals: {
        ...defaultMeta.strategy.productGoals,
        intro: "",
        workshopAttendees: "<strong>Stakeholders</strong>\u00a0\n1.Sr. Mgr, Affiliate Relations & Agency ops\n2.VP of Political Ops\n3.Director Of Billing Ops Markets and Political\n4.User Administration Manager\n\n<strong>Product</strong>\u00a0\n5.Senior Product Manager\n6. UI UX Designer (Me as a Facilitator)\n\n<strong>Engineering</strong>\u00a0\n7.Director, QA Software Engineering\n8.Senior Director, Software Engineering",
        workshopSchedule: "<strong>Day 1</strong>\n1.Applications Walk through\n2.Defining The Scope\n3.Defining Personas\n4.Survey Feedback Analysis\n5.Card sorting\u00a0\n\n<strong>Day 2</strong>\u00a0\n1. Themes /Cluster\x03Voting\n2.Prioritization\n3.Sketching & Presenting\n4. Defining Success Metrics \x03\n5. Define Next steps\n"
      }
    },
    timeframe: "8 Weeks",
    tools: "Survey Monkey,\u00a0Claude ,\nMicrosoft Clarity, Power BI,Microsoft Azure,Teams,\nAdobe XD",
    tasksPerformed: "End to End Design, User Research, Workshop Facilitation, Wire-framing, Prototyping, Stakeholder buy-in, Collaboration with PM, QA and Engineering team.\u00a0",
    overview: "A multiscreen advanced TV advertising company empowering brands to reach audiences with precision at scale.Ampersand is jointly owned by the largest cable operators in the US which are Comcast,COX, Charter.The cross-screen, data-driven solutions, powered by America’s largest TV inventory and largest set of data viewership insights, are revolutionizing TV planning, buying and measurement. There three lines of business National, Local and Addrasable.\n\n",
    goal: "All the affiliates working with the company has been using the 20 years old site which has many things which is not working.Some things are not used anymore, speed is slow, cannot add new functionality because of old codebase.To get updated data user has to keep on refreshing manually after every few minutes so they don’t miss any of the orders or the order revisions.Some functionalities are broken and need to be fixed and dated UI/UX.\n",
    research: {
      ...defaultMeta.research,
      userInterview: "A Survey was sent to all the affiliates which included the questions about the Old application they are using to understand how critical it is for different job profile, how do they rate the current website and to know their pain points to know the area of improvements.\u00a0\nOpen Ended Questions\n1. Do you use workarounds to get your job done?\n2. What new features would make the site more valuable\n3. Please share your feedback, Additional comments or suggestions\n\u00a0\nThe total responses we got for the survey was 128.\n\n",
    },
    role: "Lead Product Designer",
    tags: ["AD-TECH · ADVERTISING · ENTERPRISE · MEDIA\u00a0· DATA\u00a0"],
    cover: fjord.url,
    summary:
      "A complete redesign of the Fjord mobile app — from rigid ledger to a calm, glanceable surface that prioritizes the three things customers do 92% of the time.",
    problem:
      "Fjord had grown a feature graveyard. The home screen hid the user's balance behind four taps; settings buried bill-pay; and the brand voice — warm in print, cold on screen — never carried into the product.",
    approach: [
      "30 in-context interviews across three customer segments to map the real Sunday-morning use cases.",
      "Stripped the IA from 11 tabs to 3, defending the cut in a workshop with leadership and compliance.",
      "Authored a 64-token design system in Figma — type, spacing, motion, and a single primary action per screen.",
      "Shipped iteratively behind a feature flag; ran a 6-week A/B against the legacy app before flipping the switch.",
    ],
    outcome: [
      { label: "Missed Important Notification Rate Reduced", value: "-71%" },
      { label: "Missed Deadline/Delays For Product Lifecycle Reduced", value: "−41%" },
      { label: "Increase in speed and Efficiency", value: "26%" },
      { label: "User Satisfaction", value: "+29%" },
    ],
    sections: [
      {
        heading: "Discovery",
        body: "We spent four weeks with real customers — at kitchen tables, not in labs. The pattern was immediate: people opened the app to do one of three things, and every one of them took too long. We catalogued every screen, every tap, every dead end, and built a 'minutes-of-friction' map that became the team's north star.",
      },
      {
        heading: "Foundations",
        body: "Before pixels, tokens. We rebuilt the system from a single 8-point grid, three type sizes, and a motion language tuned to the rhythm of pulling out a wallet. Every component was documented with a 'why', not just a 'how' — so the next designer wouldn't have to guess.",
      },
      {
        heading: "Launch",
        body: "We rolled out to 5% of users on a Tuesday morning. By Friday, the support team noticed something strange: silence. The new home screen — balance, recent activity, and a single 'Send' button — had absorbed the noise. We expanded to 100% three weeks later.",
      },
    ],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
