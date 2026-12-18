import type { FunnelConfig } from "../lib/types";
import { productLaunch } from "./funnels/product-launch";
import { websiteGrowth } from "./funnels/website-growth";

const sharedProcess = [
  {
    title: "Strategy call",
    body: "We look at the offer, the buyer, and what is already in place. You leave with a recommended direction, even if we are not the right team.",
  },
  {
    title: "Written scope",
    body: "If we proceed, you receive a proposal that names the deliverables, what is out of scope, and how feedback rounds work. Work starts after that is agreed.",
  },
  {
    title: "Build and review",
    body: "You see the work in stages and comment on the parts that affect the business, not only the finishing details.",
  },
  {
    title: "Handover",
    body: "You receive the files, access notes, and a short guide for the people who will run the work after launch.",
  },
];

const coreFunnels: FunnelConfig[] = [
  {
    slug: "web-development",
    name: "Web Development",
    services: ["Web Development"],
    primaryService: "Web Development",
    seoTitle: "Web Development for Enquiries | Bari Digital",
    seoDescription:
      "Bari Digital plans and builds business websites that explain the offer and give serious buyers a clear way to enquire. Book a strategy call.",
    hero: {
      eyebrow: "Web Development",
      headline: "A website that makes the right people enquire.",
      lede: "Bari Digital plans and builds business websites around one job: help a buyer understand what you sell and take the next step. The work starts with a strategy call, not a template.",
      note: "For owners who already have an offer and need the site to explain it.",
    },
    problems: [
      {
        title: "The site looks finished, and still goes quiet",
        body: "Pages exist, but a visitor cannot tell what to do after reading the first screen.",
      },
      {
        title: "The offer is buried under a service list",
        body: "Everything the company can do is on one page, so the thing you most want to sell never gets a clear argument.",
      },
      {
        title: "Mobile is where enquiries go to stall",
        body: "The desktop layout was squeezed onto a phone. Forms, menus, and proof sit below a long scroll.",
      },
      {
        title: "You cannot see which pages create conversations",
        body: "Traffic and enquiries are not connected, so the next edit is a guess.",
      },
    ],
    outcomes: [
      {
        title: "One primary path",
        body: "Each important page has a job and a next step, instead of five competing buttons.",
      },
      {
        title: "Language a buyer can follow",
        body: "Headlines, sections, and forms use the words your customers already use.",
      },
      {
        title: "A site the team can keep",
        body: "Content structure and handover notes are part of the scope, so launch is not the end of access.",
      },
    ],
    solution: {
      eyebrow: "How the site is shaped",
      title: "Structure first. Then design. Then the build.",
      lede: "A new coat of paint on an unclear sitemap rarely creates enquiries. We agree the page jobs before visual design starts.",
      points: [
        {
          title: "Message map",
          body: "Who the page is for, what they need to believe, and the single action you want. This becomes the outline for the copy structure.",
        },
        {
          title: "Page system",
          body: "Home, offer, proof, and contact are designed as a sequence. Extra pages are added only when they help a real decision.",
        },
        {
          title: "Enquiry path",
          body: "Forms, WhatsApp, or a strategy-call link are placed where the question actually arises. We do not hide the next step in the footer.",
        },
        {
          title: "Foundations",
          body: "Mobile layout, on-page titles, descriptive alt text, and a performance pass are part of the build. Third-party tools are quoted separately.",
        },
      ],
    },
    packages: [
      {
        id: "clear-presence",
        category: "Starter",
        name: "Clear Presence",
        service: "Web Development",
        description: "A focused site for a business that needs one offer explained well.",
        features: [
          "Sitemap built around a single primary offer",
          "Mobile layout and readable type",
          "Enquiry form and WhatsApp path",
          "On-page titles and meta descriptions",
          "Launch checklist and handover notes",
        ],
      },
      {
        id: "enquiry-ready",
        category: "Growth",
        name: "Enquiry-Ready Site",
        service: "Web Development",
        recommended: true,
        description: "A multi-section website structured to turn the right visit into a conversation.",
        features: [
          "Messaging session before design",
          "Custom pages for services, proof, and contact",
          "Layouts aimed at a defined enquiry",
          "On-page SEO foundations",
          "Analytics-ready enquiry events, once your analytics is connected",
          "A structured review round before launch",
        ],
      },
      {
        id: "multi-offer",
        category: "Custom",
        name: "Multi-offer Website",
        service: "Web Development",
        description: "A broader site for businesses with several offers, locations, or campaign pages.",
        features: [
          "Information architecture for more than one offer",
          "Reusable layouts for campaign pages",
          "Content structure your team can extend",
          "Integrations named and priced in the proposal",
          "Performance pass before launch",
          "Handover for the people who will edit the site",
        ],
      },
    ],
    process: sharedProcess,
    faqs: [
      {
        question: "Do we need to rebuild the whole website?",
        answer:
          "Not always. On the strategy call we look at what already converts and what is in the way. Sometimes the right scope is a new offer page and a cleaner path to enquiry.",
      },
      {
        question: "How long does a website take?",
        answer:
          "We do not quote a delivery date before the pages, content, and feedback process are agreed. The proposal is where timing is written down.",
      },
      {
        question: "Will you write the claims on the site?",
        answer:
          "We shape the structure and the headlines with you. Statements about customers, results, or years in business are used only when you can stand behind them.",
      },
      {
        question: "Are hosting and the domain included?",
        answer:
          "Domain, hosting, and paid third-party tools are confirmed separately. They are not hidden inside a package name.",
      },
      {
        question: "What happens on the strategy call?",
        answer:
          "We review the current site, the offer, and the enquiry you want. You get a recommended scope. There is no obligation to continue.",
      },
    ],
    proof: [],
    whatsappMessage:
      "Hello Bari Digital, I am on the Web Development page and would like to talk about a website that creates enquiries.",
    mockup: {
      kicker: "Page plan",
      title: "Offer, proof, next step",
      rows: [
        { label: "First screen", value: "Who it is for and what to do" },
        { label: "Middle", value: "How the work happens" },
        { label: "Proof", value: "Only evidence you can verify" },
        { label: "Close", value: "One way to enquire" },
      ],
    },
    midCta: {
      title: "If the current site explains everything except the next step, start there.",
      body: "The strategy call is a working session on the offer and the page, not a tour of features.",
    },
    finalCta: {
      title: "Bring the current site. Leave with a clearer scope.",
      body: "Tell us what the website is supposed to make happen. We will tell you whether the fix is a page, a structure, or a rebuild.",
    },
  },
  {
    slug: "ui-ux-design",
    name: "UI & UX Design",
    services: ["UI & UX Design"],
    primaryService: "UI & UX Design",
    seoTitle: "UI & UX Design for Products | Bari Digital",
    seoDescription:
      "Bari Digital designs product interfaces people can understand without a walkthrough. Book a strategy call to review the flows that matter.",
    hero: {
      eyebrow: "UI & UX Design",
      headline: "An interface people can use without a walkthrough.",
      lede: "Bari Digital designs product screens for founders and teams whose software works, but is hard to learn, inconsistent, or losing people at the steps that matter.",
      note: "For product teams who need the experience designed before more features are added.",
    },
    problems: [
      {
        title: "New users need a person on a call",
        body: "The product can do the job, but only after someone explains the screen.",
      },
      {
        title: "Every feature has its own visual language",
        body: "Buttons, spacing, and labels drifted as the product grew. The interface feels assembled.",
      },
      {
        title: "The important step is easy to miss",
        body: "Sign-up, payment, or the core task is competing with secondary actions.",
      },
      {
        title: "Design files and the live product disagree",
        body: "The team cannot tell which version is the source of truth, so each release adds another exception.",
      },
    ],
    outcomes: [
      {
        title: "A task with a visible end",
        body: "The primary flow is drawn from the first action to a completed outcome.",
      },
      {
        title: "A shared interface system",
        body: "Type, spacing, and components are defined so the next screen does not start from zero.",
      },
      {
        title: "Files a developer can build from",
        body: "Screens, states, and notes are organized for implementation, not only for a presentation.",
      },
    ],
    solution: {
      eyebrow: "What the design engagement covers",
      title: "We design the path, then the parts that repeat.",
      lede: "A moodboard does not fix a confusing product. We start with the task your customer is trying to finish.",
      points: [
        {
          title: "Flow before decoration",
          body: "We map the steps, the decisions, and the empty, error, and success states for the flow you choose on the call.",
        },
        {
          title: "Screen structure",
          body: "Hierarchy, labels, and the primary action are settled before color and illustration.",
        },
        {
          title: "Interface system",
          body: "Core components are documented so later screens stay consistent with the ones we design now.",
        },
        {
          title: "Handoff",
          body: "You receive organized design files and notes a developer can implement. Build effort is scoped separately if you want Bari Digital to develop it.",
        },
      ],
    },
    packages: [
      {
        id: "key-screens",
        category: "Starter",
        name: "Key Screens",
        service: "UI & UX Design",
        description: "A focused pass on the one flow that is currently costing you users or explanations.",
        features: [
          "Review of the current flow",
          "Revised structure for the critical screens",
          "Empty, error, and success states",
          "Notes for the person who will build it",
          "One review round on the agreed screens",
        ],
      },
      {
        id: "product-experience",
        category: "Product",
        name: "Product Experience",
        service: "UI & UX Design",
        recommended: true,
        description: "A designed product slice with a component system your team can extend.",
        features: [
          "Task and audience workshop",
          "End-to-end flow for the core job",
          "High-fidelity screens",
          "Core component set",
          "Prototype of the primary path",
          "Developer handoff notes",
        ],
      },
      {
        id: "multi-flow",
        category: "Custom",
        name: "Multi-flow Design",
        service: "UI & UX Design",
        description: "Design for a product with several roles, or several jobs, that must feel like one system.",
        features: [
          "Information architecture across the agreed flows",
          "Role-based screen sets",
          "Shared component system",
          "Prototype for the priority paths",
          "Design documentation for the team",
          "Implementation support window named in the proposal",
        ],
      },
    ],
    process: sharedProcess,
    faqs: [
      {
        question: "Is this only visual design?",
        answer:
          "No. The work covers the flow and the interface. Visual polish is the last layer, after the task is clear.",
      },
      {
        question: "Do you also build the product?",
        answer:
          "This page is the design engagement. If you want Bari Digital to develop the screens, that is a separate scope discussed on the call.",
      },
      {
        question: "Can you redesign our whole product?",
        answer:
          "We would rather design the flows that change the business first. A full-product redesign is only proposed when the smaller scope cannot solve the problem.",
      },
      {
        question: "Will you user-test with our customers?",
        answer:
          "Research with real customers is included only when it is written into the proposal. We do not imply a research program that has not been scoped.",
      },
      {
        question: "What should we bring to the call?",
        answer:
          "The live product or prototype, and one task users struggle to finish. That is enough to recommend a scope.",
      },
    ],
    proof: [],
    whatsappMessage:
      "Hello Bari Digital, I am on the UI & UX Design page and would like to talk about a product flow that is hard for users.",
    mockup: {
      kicker: "Flow",
      title: "One task, finished",
      rows: [
        { label: "Start", value: "The user knows the job" },
        { label: "Middle", value: "One primary action" },
        { label: "Error", value: "A way to recover" },
        { label: "Done", value: "A visible completed state" },
      ],
    },
    midCta: {
      title: "Bring the screen where people get stuck.",
      body: "We will tell you whether it needs a clearer flow, a smaller release, or a wider design system.",
    },
    finalCta: {
      title: "Design the task before you add another feature.",
      body: "Book a strategy call and we will look at the flow that matters most to the business.",
    },
  },
  {
    slug: "app-development",
    name: "App Development",
    services: ["App Development"],
    primaryService: "App Development",
    seoTitle: "App Development for a Real First Release | Bari Digital",
    seoDescription:
      "Bari Digital designs and builds mobile and web apps around a job customers can finish. Book a strategy call to scope the first release.",
    hero: {
      eyebrow: "App Development",
      headline: "An app is useful when someone can finish the task.",
      lede: "Bari Digital designs and builds mobile and web apps around a job your customer is already trying to do. The strategy call decides the first release, and what can wait.",
      note: "For founders who need a working product, not a longer feature list.",
    },
    problems: [
      {
        title: "The idea is larger than the first version",
        body: "Every role, report, and exception is in the brief, so nothing is close to usable.",
      },
      {
        title: "The app repeats what a form already does",
        body: "Without a task that benefits from an installed product, the build becomes an expensive brochure.",
      },
      {
        title: "Accounts, data, and edge cases are unnamed",
        body: "Sign-in, permissions, and failure states appear late, when they are costly to add.",
      },
      {
        title: "No one owns the product after launch",
        body: "The build plan ends at the store listing, with no agreement on who maintains it.",
      },
    ],
    outcomes: [
      {
        title: "A first release with a boundary",
        body: "The version we propose can be demonstrated and used for one primary job.",
      },
      {
        title: "Screens tied to that job",
        body: "Design and engineering follow the same flow, including the states that are easy to forget.",
      },
      {
        title: "A handover your team can run",
        body: "Repositories, environments, and the next decisions are documented with the delivery.",
      },
    ],
    solution: {
      eyebrow: "How an app engagement works",
      title: "Choose the job. Cut the rest. Build that.",
      lede: "We would rather ship a smaller product people complete than a wide one they abandon. Platform, accounts, and integrations are decided in the proposal.",
      points: [
        {
          title: "Release cut",
          body: "Together we name the user, the completed task, and the features that are explicitly out of the first version.",
        },
        {
          title: "Product slice",
          body: "Interface, logic, and data are designed for that slice. Illustrative screens on this page are not a claim about a shipped app.",
        },
        {
          title: "Build",
          body: "The agreed platforms are developed with the accounts and error handling the task requires. Store accounts and paid services are separate.",
        },
        {
          title: "Release notes",
          body: "You get a build you can review, access to the work, and a list of what the next version would need.",
        },
      ],
    },
    packages: [
      {
        id: "first-release",
        category: "Starter",
        name: "First Release",
        service: "App Development",
        description: "A narrow app for one user type and one completed task.",
        features: [
          "Scope workshop and a written cut line",
          "Interface for the primary task",
          "One platform, named in the proposal",
          "Account or guest access as the task requires",
          "Review build and handover notes",
        ],
      },
      {
        id: "customer-app",
        category: "Product",
        name: "Customer App",
        service: "App Development",
        recommended: true,
        description: "A customer-facing app with the flow, data, and admin view the first release needs.",
        features: [
          "Product workshop and release plan",
          "Customer flow and an admin view",
          "Design and development of the agreed screens",
          "The integrations named in the proposal",
          "Staging review before release",
          "Handover for your technical owner",
        ],
      },
      {
        id: "product-platform",
        category: "Custom",
        name: "Product Platform",
        service: "App Development",
        description: "A wider product for more than one role, or more than one platform, still bounded by a written scope.",
        features: [
          "Architecture for the agreed roles",
          "Shared design system for the product",
          "Builds for the platforms named in the proposal",
          "Data model and permission notes",
          "Release checklist",
          "A support window defined before work starts",
        ],
      },
    ],
    process: sharedProcess,
    faqs: [
      {
        question: "Should this be a mobile app or a web app?",
        answer:
          "We decide that from the task. If the customer does not benefit from an installed app, we will say so and recommend a website or a web app instead.",
      },
      {
        question: "Can you give a fixed date before the call?",
        answer:
          "No. Timing depends on the release cut, the platforms, and how quickly feedback comes back. The proposal is where dates are committed.",
      },
      {
        question: "Do you publish the app to the stores?",
        answer:
          "Store submission can be part of the scope. Your company still owns the developer accounts, and store review is outside our control.",
      },
      {
        question: "Who owns the code?",
        answer:
          "Ownership and licensing are written into the proposal before work starts. We do not leave that as an assumption.",
      },
      {
        question: "What if we only have a rough idea?",
        answer:
          "That is a valid reason to book the call. We will help you find the first task worth building, or tell you it is too early.",
      },
    ],
    proof: [],
    whatsappMessage:
      "Hello Bari Digital, I am on the App Development page and would like to talk about a first release.",
    mockup: {
      kicker: "First release",
      title: "One job, on one screen path",
      rows: [
        { label: "User", value: "A single primary role" },
        { label: "Task", value: "Something they can finish" },
        { label: "Out", value: "The features that can wait" },
        { label: "Review", value: "A build you can try" },
      ],
    },
    midCta: {
      title: "If the brief keeps growing, the call is where it gets cut.",
      body: "Bring the job the customer must be able to finish. We will help you draw the line around version one.",
    },
    finalCta: {
      title: "Scope the first version before you fund the whole platform.",
      body: "Book a strategy call. We will tell you what belongs in the first release and what should wait.",
    },
  },
  {
    slug: "custom-systems",
    name: "Software, CRM & ERP",
    services: ["Software Development", "Custom CRM and ERP"],
    primaryService: "Software Development",
    seoTitle: "Custom Software, CRM and ERP | Bari Digital",
    seoDescription:
      "Bari Digital designs custom software, CRM, and ERP-style systems around the way your team already works. Book a strategy call.",
    hero: {
      eyebrow: "Software, CRM & ERP",
      headline: "Replace the spreadsheet that is quietly running the company.",
      lede: "When enquiries, jobs, and follow-ups live in inboxes and sheets, work slows down and things get missed. Bari Digital designs software around the way your operation already runs.",
      note: "For operators who need a system their team will actually open on Monday.",
    },
    problems: [
      {
        title: "The real process is not in the tool",
        body: "People export, retype, and chase updates because the current software does not match the work.",
      },
      {
        title: "Nobody owns the next step",
        body: "Leads, tickets, or orders move forward only when someone remembers to ask.",
      },
      {
        title: "Reports are assembled by hand",
        body: "Leadership asks for a number, and someone spends a day reconstructing it from several files.",
      },
      {
        title: "A generic CRM was installed and ignored",
        body: "The fields do not match the business, so the team went back to WhatsApp and spreadsheets.",
      },
    ],
    outcomes: [
      {
        title: "One place for the work",
        body: "The process you choose on the call has a record, an owner, and a status.",
      },
      {
        title: "Follow-up that does not depend on memory",
        body: "The next action is visible. We do not promise that software alone will change behavior.",
      },
      {
        title: "A system shaped to your terms",
        body: "Fields, stages, and roles use the language your team already uses.",
      },
    ],
    solution: {
      eyebrow: "Software, CRM, and ERP",
      title: "Start with one painful process. Widen only when it is working.",
      lede: "Custom software, a CRM, and an ERP-style system are different depths of the same decision. We recommend the smallest one that removes the operational pain.",
      points: [
        {
          title: "Process on paper",
          body: "We write the steps, the roles, and the exceptions before choosing screens or a database.",
        },
        {
          title: "The working record",
          body: "Each item has a status, an owner, and the fields required to move it forward. Extra fields are a reason to say no.",
        },
        {
          title: "The view each role needs",
          body: "An operator, a manager, and leadership do not need the same screen. We design the views the scope includes.",
        },
        {
          title: "Adoption",
          body: "Handover includes a short operating guide. A tool the team does not understand is not a finished system.",
        },
      ],
    },
    packages: [
      {
        id: "single-workflow",
        category: "Software",
        name: "Single Workflow",
        service: "Software Development",
        description: "One internal process taken out of spreadsheets and put into a tool the team can share.",
        features: [
          "Workshop for one operational process",
          "Roles, statuses, and required fields",
          "A focused internal tool for that process",
          "Basic filters and an export",
          "Operating notes for the team",
        ],
      },
      {
        id: "pipeline-crm",
        category: "CRM",
        name: "Pipeline & CRM",
        service: "Custom CRM and ERP",
        recommended: true,
        description: "A customer system for enquiries, ownership, and the next follow-up.",
        features: [
          "Pipeline stages matched to your sales process",
          "Contact and company records",
          "Ownership and next-step fields",
          "Views for the people who work the pipeline",
          "Import plan for the data you already have",
          "Handover so the team can keep it current",
        ],
      },
      {
        id: "operations-system",
        category: "ERP",
        name: "Operations System",
        service: "Custom CRM and ERP",
        description: "A wider internal system across the teams and records named in the proposal.",
        features: [
          "Process map across the agreed departments",
          "Shared records instead of disconnected sheets",
          "Role-based access",
          "The operational views leadership asks for",
          "Integration scope written before build",
          "Phased delivery so the first process ships first",
        ],
      },
    ],
    process: sharedProcess,
    faqs: [
      {
        question: "Do we need an ERP, a CRM, or a smaller tool?",
        answer:
          "Most teams need the smaller tool first. On the call we trace one process. If a CRM or a wider operations system is the right depth, the proposal will say why.",
      },
      {
        question: "Can you work with the sheets we already have?",
        answer:
          "Yes. Bring the spreadsheet that currently runs the process. It is usually the clearest brief.",
      },
      {
        question: "Will this replace our accounting or payroll software?",
        answer:
          "Only if that replacement is explicitly in the proposal. We do not imply a full enterprise suite from a package name.",
      },
      {
        question: "How do you handle our customer data?",
        answer:
          "Access, storage, and retention are agreed before any customer data is moved. The strategy call does not require you to upload a database.",
      },
      {
        question: "What if the team will not use a new system?",
        answer:
          "Then the design has failed, even if the software runs. Adoption is discussed on the call, including who owns the process internally.",
      },
    ],
    proof: [],
    whatsappMessage:
      "Hello Bari Digital, I am on the Software, CRM and ERP page and would like to talk about replacing a manual process.",
    mockup: {
      kicker: "Record",
      title: "Status, owner, next step",
      rows: [
        { label: "Item", value: "One job, lead, or order" },
        { label: "Owner", value: "A person, not a shared inbox" },
        { label: "Status", value: "The words your team uses" },
        { label: "Next", value: "What has to happen now" },
      ],
    },
    midCta: {
      title: "Bring the spreadsheet you would be afraid to lose.",
      body: "That file is the brief. The call turns it into a scope, not a software catalogue.",
    },
    finalCta: {
      title: "Show us the process that breaks when someone is on leave.",
      body: "Book a strategy call. We will recommend a workflow tool, a CRM, or a wider system — and we will say if you do not need one yet.",
    },
  },
  {
    slug: "lead-generation",
    name: "Lead Generation",
    services: ["Lead Generation Systems and Funnels"],
    primaryService: "Lead Generation Systems and Funnels",
    seoTitle: "Lead Generation Systems and Funnels | Bari Digital",
    seoDescription:
      "Bari Digital builds the offer page, capture, and handoff that turn the right stranger into a sales conversation. Book a strategy call.",
    hero: {
      eyebrow: "Lead Generation",
      headline: "A straight path from the right stranger to a sales conversation.",
      lede: "Pages and funnels fail when the offer is vague and the follow-up depends on memory. Bari Digital maps the offer, the capture, and the handoff — then builds the parts you actually need.",
      note: "For owners who want qualified conversations, not a larger pile of unworked enquiries.",
    },
    problems: [
      {
        title: "The page asks for a call before it makes an offer",
        body: "Visitors are told to book, but they still do not know what they would be buying.",
      },
      {
        title: "Every lead is treated as equal",
        body: "A curious download and a buyer with a budget land in the same inbox.",
      },
      {
        title: "Follow-up lives in someone's head",
        body: "The form works. The second conversation happens only if somebody remembers.",
      },
      {
        title: "Spend and pipeline are not connected",
        body: "Ads or content may be running, but nobody can see which message created a real enquiry.",
      },
    ],
    outcomes: [
      {
        title: "An offer a stranger can understand",
        body: "The page says who it is for, what they get, and what happens after they raise a hand.",
      },
      {
        title: "Capture that qualifies",
        body: "The form asks what you need in order to decide whether a conversation is worth having.",
      },
      {
        title: "A handoff the sales process can run",
        body: "A new enquiry has a destination, an owner, and the context they submitted.",
      },
    ],
    solution: {
      eyebrow: "The lead path",
      title: "Message, page, qualification, handoff.",
      lede: "We do not sell a promise of more revenue. We build the mechanism that makes a qualified conversation more likely, and we measure the steps you can actually see.",
      points: [
        {
          title: "Offer clarity",
          body: "Before a layout, we write the audience, the problem, the thing you are offering, and the reason to act now.",
        },
        {
          title: "The page",
          body: "One primary action. Objections answered in the order a buyer asks them. No second offer competing for the click.",
        },
        {
          title: "Qualification",
          body: "Fields are limited to what changes the next conversation: fit, timing, and the problem they want solved.",
        },
        {
          title: "Handoff",
          body: "The enquiry lands where your team already works, with the answers attached. The destination tool is named in the proposal.",
        },
      ],
    },
    packages: [
      {
        id: "offer-page",
        category: "Starter",
        name: "Offer Page",
        service: "Lead Generation Systems and Funnels",
        description: "One page for one offer, with a single next step and a form your team can read.",
        features: [
          "Offer and audience worksheet",
          "One landing page and one primary action",
          "A short qualification form",
          "Thank-you state that sets the next expectation",
          "Handoff to email or the tool named in the proposal",
        ],
      },
      {
        id: "lead-path",
        category: "System",
        name: "Lead Path",
        service: "Lead Generation Systems and Funnels",
        recommended: true,
        description: "A page, a qualification step, and a handoff so good-fit enquiries are easy to spot.",
        features: [
          "Messaging for one core offer",
          "Landing page built around that offer",
          "Qualification questions tied to fit and timing",
          "Routing notes for who should respond",
          "Event tracking for view, start, and submission once analytics is connected",
          "A review of the first enquiries' form quality, not a revenue promise",
        ],
      },
      {
        id: "funnel-system",
        category: "Custom",
        name: "Funnel System",
        service: "Lead Generation Systems and Funnels",
        description: "A multi-step path for a business with more than one offer or a longer buying decision.",
        features: [
          "Map of the steps from first visit to sales conversation",
          "Pages or stages for the agreed offers",
          "Qualification that can branch by need",
          "Handoff into the CRM or inbox named in the proposal",
          "Tracking plan for each step",
          "Documentation your team can operate without us",
        ],
      },
    ],
    process: sharedProcess,
    faqs: [
      {
        question: "Will this guarantee more leads or revenue?",
        answer:
          "No. A clearer offer and a working handoff make qualified conversations possible. The market, the offer, and your follow-up still decide the result.",
      },
      {
        question: "Do you run ads?",
        answer:
          "Media buying is not assumed in these packages. If you want traffic advice, say so on the call and we will tell you whether it belongs in the scope.",
      },
      {
        question: "Can you write aggressive claims?",
        answer:
          "We will not invent results, scarcity, or customer stories. The page can be direct and still be true.",
      },
      {
        question: "What do you need from our sales team?",
        answer:
          "How a good lead is defined, and who responds. A page that captures enquiries nobody works is not a finished system.",
      },
      {
        question: "Is a long funnel always better?",
        answer:
          "No. Many businesses need one strong page. We recommend extra steps only when the buying decision actually has extra steps.",
      },
    ],
    proof: [],
    whatsappMessage:
      "Hello Bari Digital, I am on the Lead Generation page and would like to talk about a page and follow-up path for qualified enquiries.",
    mockup: {
      kicker: "Lead path",
      title: "From visit to a conversation",
      rows: [
        { label: "Visit", value: "They understand the offer" },
        { label: "Raise a hand", value: "One clear action" },
        { label: "Qualify", value: "Fit, problem, timing" },
        { label: "Handoff", value: "A person owns the reply" },
      ],
    },
    midCta: {
      title: "If enquiries arrive and then go quiet, the handoff is the work.",
      body: "The strategy call looks at the offer and at what happens in the hour after someone submits.",
    },
    finalCta: {
      title: "Bring the page you are sending people to.",
      body: "We will tell you whether the gap is the message, the form, or the follow-up.",
    },
  },
  {
    slug: "content-growth",
    name: "Video & Social",
    services: ["Video Editing", "Social Media Growth"],
    primaryService: "Social Media Growth",
    seoTitle: "Video Editing and Social Media Growth | Bari Digital",
    seoDescription:
      "Bari Digital plans a realistic publishing rhythm and edits video your audience can follow. Book a strategy call. No follower promises.",
    hero: {
      eyebrow: "Video & Social",
      headline: "Content your audience can follow, on a rhythm your team can keep.",
      lede: "Video editing and social posting help when the message is clear and the cadence is realistic. Bari Digital plans that system with you. We do not promise followers, views, or sales.",
      note: "For personal brands, founders, and agencies who need the work to be publishable every week.",
    },
    problems: [
      {
        title: "Recording happens in bursts",
        body: "A busy week produces a pile of footage, then the account goes quiet.",
      },
      {
        title: "The edit is polished and the point is late",
        body: "Viewers have to wait to understand what the video is asking them to do.",
      },
      {
        title: "Every platform gets a different kind of effort",
        body: "There is no shared message, so the team is making one-off posts instead of a series.",
      },
      {
        title: "Growth is discussed as a number nobody owns",
        body: "Without a definition of a useful audience action, posting becomes activity rather than a system.",
      },
    ],
    outcomes: [
      {
        title: "A message that repeats",
        body: "You know the themes worth saying more than once, and the ones to stop saying.",
      },
      {
        title: "Edits that get to the point",
        body: "Cuts, captions, and the opening are judged by clarity, not by how busy the frame is.",
      },
      {
        title: "A cadence with an owner",
        body: "The plan names what is filmed, what is edited, and who presses publish.",
      },
    ],
    solution: {
      eyebrow: "Video editing and social growth",
      title: "A series beats a pile of unrelated posts.",
      lede: "We treat video and social as one system. Editing without a publishing plan creates files. Posting without a point creates noise.",
      points: [
        {
          title: "Message lanes",
          body: "A small set of themes tied to the offer. Each piece of content has a job: teach, prove, or invite a conversation.",
        },
        {
          title: "The edit",
          body: "Structure, captions, and formats for the platforms you actually use. We do not invent watch-time or follower results.",
        },
        {
          title: "The calendar",
          body: "A rhythm matched to how often you can record. A plan you cannot staff is not a plan.",
        },
        {
          title: "The handoff",
          body: "Files, captions, and posting notes are organized so your team, or your agency client, can publish without a meeting.",
        },
      ],
    },
    packages: [
      {
        id: "edit-setup",
        category: "Video",
        name: "Edit & Publish",
        service: "Video Editing",
        description: "A defined batch of edits and a simple way to get them ready to publish.",
        features: [
          "A short brief for the videos in the batch",
          "Edits for the volume named in the proposal",
          "Captions and an export for the agreed platform",
          "One revision round on the agreed cuts",
          "A folder your team can publish from",
        ],
      },
      {
        id: "content-rhythm",
        category: "Growth",
        name: "Content Rhythm",
        service: "Social Media Growth",
        recommended: true,
        description: "A message, a realistic calendar, and the editing support that keeps it moving.",
        features: [
          "Theme and audience workshop",
          "A publishing rhythm your team can staff",
          "Video edits for the agreed volume",
          "Caption direction for the series",
          "A review of what should continue after the first cycle",
          "No follower, view, or revenue promise",
        ],
      },
      {
        id: "brand-content-system",
        category: "Custom",
        name: "Brand Content System",
        service: "Social Media Growth",
        description: "A content system for a brand or an agency desk with more than one series to run.",
        features: [
          "Content pillars for the agreed brands or offers",
          "Templates for repeating formats",
          "Editing workflow and file naming",
          "Calendar and approval steps",
          "Platform list limited to the ones you will actually use",
          "Operating guide for whoever publishes",
        ],
      },
    ],
    process: sharedProcess,
    faqs: [
      {
        question: "Do you guarantee reach, followers, or sales?",
        answer:
          "No. We can plan the message, edit the video, and make publishing repeatable. The audience's response is not something we promise.",
      },
      {
        question: "Which platforms do you cover?",
        answer:
          "The ones you will genuinely maintain. Adding every network to a proposal usually means none of them are done properly.",
      },
      {
        question: "Can you work from footage we already shot?",
        answer:
          "Yes. The strategy call can be a review of an existing batch, as long as you have the rights to use it.",
      },
      {
        question: "Do you film as well as edit?",
        answer:
          "Filming is not part of these draft packages. If production is required, it is quoted as its own scope after the call.",
      },
      {
        question: "We are an agency. Can this sit behind our brand?",
        answer:
          "White-label terms, if you need them, are written into the proposal. They are not assumed.",
      },
    ],
    proof: [],
    whatsappMessage:
      "Hello Bari Digital, I am on the Video and Social page and would like to talk about a publishing rhythm we can keep.",
    mockup: {
      kicker: "Series",
      title: "Theme, edit, publish",
      rows: [
        { label: "Theme", value: "One idea worth repeating" },
        { label: "Open", value: "The point in the first seconds" },
        { label: "Edit", value: "Cut, caption, export" },
        { label: "Owner", value: "Someone presses publish" },
      ],
    },
    midCta: {
      title: "If the account goes quiet whenever you get busy, the system is the problem.",
      body: "The call is about the rhythm you can keep, not about posting more for its own sake.",
    },
    finalCta: {
      title: "Bring a video you wish you had published, or a calendar you could not keep.",
      body: "We will recommend an editing batch, a content rhythm, or tell you to record less and finish more.",
    },
  },
];

export const funnels: FunnelConfig[] = [websiteGrowth, productLaunch, ...coreFunnels];

export function trackingFields(slug?: string) {
  const match = slug ? funnels.find((funnel) => funnel.slug === slug) : undefined;
  return { funnel: slug ?? "", funnel_id: match?.trackingId ?? slug ?? "" };
}

export function getFunnel(slug: string) {
  return funnels.find((funnel) => funnel.slug === slug);
}

export function getPackage(funnelSlug: string, packageId: string) {
  return getFunnel(funnelSlug)?.packages.find((item) => item.id === packageId);
}
