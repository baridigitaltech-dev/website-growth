import type { FunnelConfig } from "../../lib/types";

export const productLaunch: FunnelConfig = {
  slug: "product-launch",
  trackingId: "product_launch",
  theme: "product-launch",
  name: "Product Launch",
  services: ["UI & UX Design", "App Development", "Software Development"],
  primaryService: "App Development",
  seoTitle: "App, MVP & Software Development for Startups | Bari Digital",
  seoDescription:
    "Turn your product idea into a usable digital product with Bari Digital's UI/UX, app and software development services. Book a product strategy call.",
  hero: {
    eyebrow: "From concept to working product",
    headline: "Stop Carrying Your Product Idea Around.\nStart Building It.",
    lede: "Turn your vision into a usable digital product with thoughtful UI/UX design, focused development and a practical roadmap from concept to launch.",
    note: "Discuss your idea, essential features and the most practical way to bring your product to life.",
    points: ["Scope Before Development", "User-Focused Product Design", "Milestone-Based Implementation"],
  },
  problemsTitle: "A Great Idea Is Only Valuable When It Becomes Something People Can Actually Use.",
  problemsLede:
    "The biggest challenge isn't always finding a good idea. It's deciding what to build, how to build it and how to avoid spending resources on the wrong features.",
  problems: [
    {
      title: "No Technical Execution Team",
      body: "You have a vision but lack the resources to implement it.",
    },
    {
      title: "Unclear Product Requirements",
      body: "There are too many ideas and no clear development scope.",
    },
    {
      title: "Expensive Internal Hiring",
      body: "Building a full-time team may not be appropriate at your current product stage.",
    },
    {
      title: "Overcomplicated First Versions",
      body: "Features multiply before the core problem is validated.",
    },
    {
      title: "Unfinished Development Projects",
      body: "Previous work may have stalled due to poor planning or unclear ownership.",
    },
    {
      title: "Confusing User Experiences",
      body: "A technically functional product may still be difficult for real users to understand.",
    },
  ],
  outcomesTitle: "Build What Matters First. Improve It With Real Feedback.",
  outcomes: [
    {
      title: "Turn Ideas Into a Clear Roadmap",
      body: "Identify essential features, user journeys and development priorities before committing to a large build.",
    },
    {
      title: "Visualize the Product Before Building",
      body: "Use wireframes and prototypes to explore how the product will look and work.",
    },
    {
      title: "Launch a Focused First Version",
      body: "Develop the agreed core functionality needed to test your product with its intended users.",
    },
    {
      title: "Create Room for Future Iteration",
      body: "Plan the product architecture around current requirements and realistic future development.",
    },
  ],
  solution: {
    eyebrow: "Product development",
    title: "From the Idea in Your Head to the Product in Your Users' Hands.",
    lede: "Every product begins with a problem worth solving. We start by understanding the intended users, the core functionality and the business objective.",
    journey: ["Discovery", "Scope", "UI/UX", "Development", "Testing", "Launch"],
    points: [
      {
        title: "Start with the problem worth solving",
        body: "The first step is the intended users, the core functionality, and the business objective. Features come after that is clear.",
      },
      {
        title: "Then organize the build",
        body: "Development is organized around agreed priorities, technical feasibility and milestones.",
      },
    ],
  },
  packagesTitle: "Choose the Right Starting Point for Your Product.",
  packagesLede: "Start with a plan, a focused first version, or a more advanced product. The right starting point depends on how defined the idea already is.",
  packageFootnote:
    "Product functionality, platforms, security requirements, third-party integrations and delivery milestones are determined through technical discovery.",
  footerNote:
    "We help founders turn a product idea into a usable application. Scope, platforms, and milestones are confirmed in your proposal before development begins.",
  packages: [
    {
      id: "product-blueprint",
      category: "01 / Validate",
      name: "Product Blueprint & UI/UX",
      service: "UI & UX Design",
      description: "Turn your concept into a clearer product plan before committing to development.",
      features: [
        "Product discovery",
        "Feature prioritization",
        "User journey mapping",
        "Wireframes",
        "High-fidelity UI design",
        "Interactive prototype",
        "Development scope and roadmap",
      ],
    },
    {
      id: "mvp-development",
      category: "02 / Build",
      name: "MVP Development",
      service: "App Development",
      recommended: true,
      description: "Build a focused working version of your product around the problem your users need solved.",
      features: [
        "Product discovery and MVP scoping",
        "Custom UI/UX design",
        "Core application development",
        "Essential backend functionality",
        "User authentication where required",
        "Agreed integrations",
        "Functional testing",
        "Deployment and handover planning",
      ],
    },
    {
      id: "custom-product",
      category: "03 / Scale",
      name: "Custom Product Development",
      service: "Software Development",
      description: "Build a more advanced application or software platform with functionality matched to business requirements.",
      features: [
        "Detailed technical discovery",
        "Custom product architecture",
        "Advanced application functionality",
        "Database and API integrations",
        "Role-based user experiences",
        "Custom management dashboards",
        "Testing and documentation",
        "Product iteration and support planning",
      ],
    },
  ],
  showcase: {
    title: "See the Product Before You Commit to the Full Build.",
    note: "These screens are illustrative concepts for the kinds of products this work can cover. They are not Bari Digital client projects and they are not results.",
    items: [
      {
        title: "Mobile app interface",
        detail: "A phone screen for the core task a user repeats.",
      },
      {
        title: "SaaS dashboard",
        detail: "A web view of the numbers and actions an operator needs.",
      },
      {
        title: "Customer portal",
        detail: "A signed-in place for a customer to see their own work.",
      },
      {
        title: "Booking application",
        detail: "A flow for choosing a time and confirming it.",
      },
      {
        title: "Internal business software",
        detail: "A tool the team uses, separate from a public marketing page.",
      },
      {
        title: "Interactive product prototype",
        detail: "A clickable version used to review the flow before development.",
      },
    ],
  },
  processTitle: "A Product Development Process Built Around Clarity.",
  processLede: "A delivery date is written in the proposal, after the first version is defined. It is not printed here.",
  process: [
    {
      title: "Understand the Problem",
      body: "Discuss the idea, user needs and business objective.",
    },
    {
      title: "Define the First Version",
      body: "Identify what belongs in the initial release and what can wait.",
    },
    {
      title: "Design the Experience",
      body: "Explore user flows, interfaces and prototypes.",
    },
    {
      title: "Build and Test",
      body: "Develop the agreed functionality and review milestones.",
    },
    {
      title: "Launch and Learn",
      body: "Prepare the product for its intended release and agree on the next iteration.",
    },
  ],
  strategyOffer: {
    title: "Before You Spend on Development, Get Clear on What to Build.",
    body: "Use the call to separate the idea from the first version. It is a scoping conversation, not a commitment to start development.",
    points: [
      "Your product idea and target users",
      "The core problem your product will solve",
      "MVP features and priorities",
      "Technical approach and feasibility considerations",
      "Development scope and next steps",
    ],
  },
  faqs: [
    {
      question: "Can you help if I only have an idea?",
      answer:
        "Yes. Product discovery can start from the idea: who it is for, which problem it addresses, and which features belong in a first version. Development is a later decision, after that scope is written down.",
    },
    {
      question: "What is an MVP?",
      answer:
        "An MVP is the smallest working version that lets the intended users try the core function. It is not a sketch of every feature you might add later. What belongs in it is agreed before development starts.",
    },
    {
      question: "Can you design and develop the complete product?",
      answer:
        "Design and development can both be part of the work when they are named in the proposal. A first release and a larger platform are different scopes. The proposal says which one you are buying.",
    },
    {
      question: "Should I build a web app or mobile app?",
      answer:
        "That depends on where the intended users will actually use the product. The strategy call looks at the task and the device. The proposal names the platform. This page does not choose one for every idea.",
    },
    {
      question: "Can you continue an existing development project?",
      answer:
        "Sometimes. We look at the current code, what is finished, and who can still access it. If that foundation can support the agreed next step, the proposal says so. If it cannot, we explain why a new build is the practical path.",
    },
    {
      question: "How long does product development take?",
      answer:
        "We do not quote a delivery date before the features, platforms, and review process are agreed. Timing is written in the proposal, not on this page.",
    },
    {
      question: "Who owns the source code?",
      answer:
        "Ownership, licensing, and repository access are written into the proposal before work starts. This page does not set those terms.",
    },
    {
      question: "Can the product be maintained after launch?",
      answer:
        "Ongoing maintenance is a separate agreement. It is not assumed by these packages. A support plan can be included in the proposal when you want one.",
    },
    {
      question: "How are development costs determined?",
      answer:
        "There are no prices on this page. Cost follows the agreed scope: platforms, features, integrations, and the review process. That figure is in the proposal, after discovery.",
    },
  ],
  proof: [],
  whatsappMessage:
    "Hi Bari Digital, I have a digital product or application idea and would like to discuss its design and development.",
  mockup: {
    variant: "product",
    kicker: "Illustrative concept",
    title: "From idea to a working first version",
    rows: [
      { label: "App", value: "The core task on a phone" },
      { label: "Dashboard", value: "The operator view" },
      { label: "Roadmap", value: "Idea, build, launch" },
    ],
  },
  midCta: {
    title: "Agree the first version before development starts.",
    body: "Book a strategy call to talk through the users, the core functionality, and the practical next step.",
  },
  finalCta: {
    title: "Your Idea Deserves More Than Another Unfinished Plan.",
    body: "Let's discuss the practical steps needed to turn your concept into a working digital product.",
  },
};
