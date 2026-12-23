// All About Us page wording lives here so it can be reviewed in one place.
// VISION and MISSION are the company's authoritative statements: keep them exactly as written.
import {
  BarChart3, BrainCircuit, Building2, Cog, Compass, Globe2, GraduationCap, Handshake,
  Lightbulb, Network, PencilRuler, Rocket, Search, ShieldCheck, Sprout, Store, Target, Workflow, Wrench,
  ClipboardList,
} from "lucide-react";

const unsplash = (id, w = 1400) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&fit=crop&auto=format`;

export const hero = {
  label: "About KashSam",
  heading: "Technology. Data. Innovation. Business Transformation.",
  text: "Kashsam Data Solutions brings together technology, data and business expertise to help organisations simplify complexity, strengthen operations and unlock meaningful value from their data.",
  cta: "Explore Our Story",
  image: unsplash("1573164713988-8665fc963095"),
  imageAlt: "Professionals walking through a data centre with tablets",
  chips: ["Data platforms", "Enterprise systems", "AI & automation"],
};

// "intro" and "whyData" are the original company text from the 2024/2025 sites: keep them as written.
export const whoWeAre = {
  label: "Who we are",
  heading: "Making Data-Driven Technology Accessible.",
  incorporated: "Incorporated on 6 June 2022",
  intro: "Kashsam Data Solutions Private Limited was incorporated on June 6, 2022, as a private limited. With a long and successful career behind them, Professionals join hands to make Data Driven Technologies more accessible to small and medium-sized companies.",
  paragraphs: [
    "Kashsam Data Solutions brings together technology, business understanding and innovation to help organisations navigate an increasingly digital world.",
    "Our expertise spans data engineering, analytics, artificial intelligence, enterprise applications, automation, connectivity and digital solutions.",
    "We focus on translating complex business challenges into practical, scalable technology solutions that support operational excellence, informed decision-making and sustainable growth.",
  ],
  whyData: "Data analytics is important because it helps businesses optimize their performances. Implementing it into the business model means companies can help reduce costs by identifying more efficient ways of doing business and by storing large amounts of data. A company can also use data analytics to make better business decisions and help analyze customer trends and satisfaction, which can lead to new-and better-products and services.",
  image: unsplash("1531482615713-2afd69097998", 1200),
  imageAlt: "Two professionals reviewing work on a computer screen",
  // Facts counted from this page's own content.
  facts: [
    { value: "7", label: "Capability areas" },
    { value: "3", label: "AI products" },
    { value: "5", label: "Regions of operation" },
  ],
};

// Our experience: heading, history and founder bios are the original text from the 2025 site.
export const experience = {
  label: "Our experience",
  heading: "We Transform Businesses for the Future by Digitalization and Data Driven Decision Culture",
  history: [
    "Kashsam Data Solutions Private Limited is incorporated on June 6, 2022.",
    "With a long and successful career behind them, four professionals joined hands with the objective of making, Data Driven Technologies more accessible to small and medium-sized companies.",
  ],
  stats: [
    { value: 100, from: 0, suffix: "+", label: "Years of Cumulative Experience" },
    { value: 2022, from: 2000, suffix: "", label: "Year of Incorporation" },
    { value: 4, from: 0, suffix: "", label: "Founding Professionals" },
  ],
  founders: [
    {
      names: ["Gurbir Singh Bhatia"],
      years: "30+ years",
      bio: "Gurbir Singh Bhatia a senior management professional has more than 30 years of expertise in designing, and developing Products, formulating Data and IT strategies that are aligned with the goals of the organization. An IIM Calcutta Management Professional (SMP), Engineering Graduate in Industrial Electronics and a Berkeley-educated Data Science Graduate (HAAS).",
    },
    {
      names: ["Harish Kumar Gandhi"],
      years: "35+ years",
      bio: "Harish Kumar Gandhi is a business-critical HR leader with more than 35 years of expertise. He has worked with the promoters of a few successful businesses in India that when were started, he was a part of right from the early planning stages.",
    },
    {
      names: ["Tarun Thareja", "Pankaj Dua"],
      years: "25+ years",
      bio: "Tarun Thareja and Pankaj Dua are in Industrial Automation Business and spent over 25 years building a very strong business house from the scratch. Both are Engineering Graduates and have experience in designing and providing automation solutions to specific Industry needs.",
    },
  ],
};

// Our strength: heading and paragraphs are the original text from the 2025 site.
export const strength = {
  label: "Our strength",
  heading: "Driven by Innovation and Expertise",
  paragraphs: [
    "We enable Businesses to adopt a data-driven decision-making culture and help them get digitally transformed.",
    "AI, ML, Clustering, Neural Networks, and other jargons, we interpret for Businesses in plain functional terms, which they can put in to use for conducting their Business.",
    "Our strength is to introduce Data Technologies to an organization and guarantee its effective adoption, as we focus on designing and bringing these Products to market and helping the organization convert its data into cash for their business.",
    "We have the expertise and capabilities in-house and through our Partners in all verticals – Infrastructure, Core Application Systems, Automation Tools, and Collaborative Platforms – to provide unbiased, digital consultancy and technology strategies to the Business to access and enhance their current technology landscape.",
  ],
  // Areas 1 and 2 come from the redesign brief; 3 and 4 follow the original verticals above.
  areas: [
    { title: "Data & Analytics", text: "Business intelligence, data platforms, actionable insights and analytics.",
      image: unsplash("1460925895917-afdab827c52f", 800), imageAlt: "Analytics dashboard on a laptop" },
    { title: "Enterprise Technology", text: "Enterprise systems, ERP, CRM and core application systems.",
      image: unsplash("1517245386807-bb43f82c33c4", 800), imageAlt: "Team meeting around laptops" },
    { title: "Automation & AI", text: "Automation tools, AI-enabled process automation and machine learning.",
      image: unsplash("1550751827-4bd374c3f58b", 800), imageAlt: "Illuminated circuit board" },
    { title: "Infrastructure & Collaboration", text: "Digital infrastructure, security and collaborative platforms.",
      image: unsplash("1558494949-ef010cbdcc31", 800), imageAlt: "Network cabling in server racks" },
  ],
  cta: { label: "Book an Appointment", path: "/book-appointment" },
};

export const story = {
  label: "Our story",
  heading: "Our Journey. Driven by Innovation.",
  stages: [
    {
      tag: "2022",
      title: "Founded on data",
      icon: BarChart3,
      text: "Established in 2022, Kashsam was founded with a vision to make data-driven technologies and digital innovation more accessible and meaningful for businesses.",
    },
    {
      tag: "Evolution",
      title: "A broader technology ecosystem",
      icon: Network,
      text: "What began with a focus on enabling organisations to produce, use and unlock value from data has evolved into a broader technology ecosystem encompassing digital transformation, AI, automation, enterprise solutions and proprietary digital products.",
    },
    {
      tag: "Today",
      title: "Simplifying complexity",
      icon: Rocket,
      text: "Today, Kashsam continues to explore how technology can simplify complexity, strengthen businesses and create meaningful opportunities for growth.",
    },
  ],
};

export const VISION =
  "To enable Business entities through our Products and Services, to produce, use, and en-Cash Data resulting in strengthening one’s Business and Data to create Network Effects";

export const MISSION =
  "Drive Digital Transformation for Organizations by coalescing data and knowledge to meet the purposes of operational excellence, process improvements, and enhanced customer experience";

export const values = {
  label: "Our core values",
  heading: "The Principles That Drive Us.",
  items: [
    { title: "Innovation with Purpose", icon: Lightbulb, text: "We explore technology that addresses real business challenges and creates meaningful outcomes." },
    { title: "Business-Centric Thinking", icon: Target, text: "We align technology decisions with organisational objectives and practical business requirements." },
    { title: "Collaboration", icon: Handshake, text: "We believe meaningful solutions emerge through shared knowledge, teamwork and strong partnerships." },
    { title: "Integrity and Trust", icon: ShieldCheck, text: "We value transparency, accountability and responsible technology implementation." },
    { title: "Continuous Growth", icon: Sprout, text: "We embrace learning, adaptability and continuous improvement in a changing technology landscape." },
  ],
};

export const capabilities = {
  label: "Our technology capabilities",
  heading: "Our Expertise. Your Possibilities.",
  intro: "A connected set of capabilities that supports Kashsam's technology ecosystem, from the data foundation to the applications built on it.",
  items: [
    { title: "Data Platform & Analytics", icon: BarChart3, path: "/data-platform-analytics",
      text: "Data engineering, integration and reporting that turn scattered data into a dependable basis for decisions." },
    { title: "Artificial Intelligence & Machine Learning", icon: BrainCircuit, path: "/ai-enabled-process-automation",
      text: "Applying AI and machine learning models to practical business problems, built on well-prepared data." },
    { title: "ERP & CRM Consultancy", icon: Building2, path: "/seamless-erp-and-crm-integration",
      text: "Advice, implementation and integration for enterprise applications that run core business processes." },
    { title: "IoT & Connectivity Solutions", icon: Network, path: "/iot-connectivity-solutions",
      text: "Connecting devices, machines and sites so operational data flows to where it is needed." },
    { title: "Web Delivery & Digital Engineering", icon: Globe2, path: "/web-delivery-implementation",
      text: "Designing, building and delivering web applications and digital platforms." },
    { title: "AI-Enabled Process Automation", icon: Workflow, path: "/ai-enabled-process-automation",
      text: "Automating repetitive, rules-based work and adding intelligence where judgement is needed." },
    { title: "Security & Digital Infrastructure", icon: ShieldCheck, path: "/security-services",
      text: "Securing systems and the infrastructure that digital operations depend on." },
  ],
};

export const approach = {
  label: "Our approach",
  heading: "From Understanding to Implementation.",
  steps: [
    { title: "Understand", icon: Search, text: "Understand business needs, challenges and objectives." },
    { title: "Strategise", icon: Compass, text: "Identify the right technology and solution approach." },
    { title: "Design", icon: PencilRuler, text: "Develop a solution aligned with business requirements." },
    { title: "Implement", icon: Wrench, text: "Deliver and integrate the proposed solution." },
    { title: "Optimise", icon: Cog, text: "Continuously improve performance and outcomes." },
  ],
};

// Product details as published on kashsam.ai ("Products built for the way you work.").
export const products = {
  label: "Our product ecosystem",
  heading: "Innovation Beyond Services.",
  text: "Alongside our enterprise technology capabilities, Kashsam develops intelligent digital products designed to solve practical challenges across different sectors.",
  items: [
    {
      name: "KashAssist",
      audience: "For shopkeepers",
      tagline: "AI Assistants for Bharat.",
      quote: "Bolo ya likho — bill ready, khata updated.",
      text: "An AI munshi for shop owners. Speak or type to make a GST bill, track udhaar and send the bill to your customer.",
      features: ["GST-ready bills in seconds", "Udhaar tracking with reminders", "Bills on WhatsApp or as PDF"],
      footnote: "10 Indian languages · First 3 bills free, no signup",
      logo: "/images/kashassist-logo.png",
      icon: Store,
      href: "https://kashassist.com/",
      cta: "Visit kashassist.com",
      accent: "from-sky-500 to-blue-700",
    },
    {
      name: "KashPadhai",
      audience: "For students",
      tagline: "AI-Powered Learning.",
      quote: "Homework help from Class 1 to college.",
      text: "Stuck on a doubt at 11 PM? Ask by typing, voice or photo and get the answer step by step.",
      features: ["CBSE, ICSE, state boards and college courses", "Case studies with instant feedback", "Android app and WhatsApp"],
      footnote: "10 languages · First 3 doubts free",
      icon: GraduationCap,
      href: "https://kashpadhaiassist.com/",
      cta: "Visit kashpadhaiassist.com",
      accent: "from-indigo-500 to-violet-700",
    },
    {
      name: "KashBOM",
      audience: "For manufacturers",
      tagline: "Intelligent Manufacturing Documentation.",
      quote: "From design drawing to ERP-ready BOM.",
      text: "An intelligent solution that converts engineering drawings and Bill of Materials documents into ERP-ready structured information.",
      features: ["Reads the BOM from PDF, Excel or scans", "Matches every line to your ERP item master", "Gives a file in your ERP's upload format"],
      footnote: "SAP · Epicor · SAP B1 · Business Central · One-month trial",
      icon: ClipboardList,
      href: "https://kashsam.ai/kashbom/",
      cta: "Explore KashBOM",
      accent: "from-teal-500 to-cyan-700",
    },
  ],
};

// kashsam.ai: "With operations across India, South East Asia, UK, UAE, and US". These are operations, not offices.
export const globalOutlook = {
  label: "Global outlook",
  heading: "A Global Outlook. A Connected Approach.",
  text: "Kashsam works across geographical boundaries, bringing together technology expertise and business understanding to support organisations in their digital transformation journeys.",
  note: "Regions where Kashsam operates.",
  regions: [
    { name: "United States", x: 150, y: 170 },
    { name: "United Kingdom", x: 430, y: 105 },
    { name: "United Arab Emirates", x: 560, y: 235 },
    { name: "India", x: 720, y: 200, home: true },
    { name: "Southeast Asia", x: 865, y: 290 },
  ],
};

export const closing = {
  heading: "Let's Build What's Next.",
  text: "Have a business challenge or a technology opportunity in mind? Let's explore how Kashsam can help you move forward.",
};
