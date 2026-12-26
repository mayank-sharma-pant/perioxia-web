export interface OfficeLocation {
  id: string;
  name: string;
  locality: string;
  region: string;
  country: string;
  label: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CatalogItem {
  name: string;
  slug: string;
  description: string;
  url: string;
  internalUrl: string;
  category: "SoftwareApplication" | "Service";
  applicationCategory?: string;
  operatingSystem?: string;
}

export const SITE_URL = "https://perioxia.com";

export const CONTACT_INFO = {
  email: "info@perioxia.com",
  secondaryEmail: "mayanksharma@perioxia.com",
  phoneDisplay: "+91 70427 01064",
  phoneHref: "tel:+917042701064",
  phoneSchema: "+91-7042701064",
  whatsappHref: "https://wa.me/916239060064",
  linkedinHref: "https://www.linkedin.com/company/perioxia-technology/",
};

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    id: "new-delhi",
    name: "Perioxia Technology, New Delhi",
    locality: "New Delhi",
    region: "DL",
    country: "IN",
    label: "New Delhi",
    description:
      "Software architecture, client delivery, and enterprise consultations in New Delhi.",
  },
  {
    id: "gurugram",
    name: "Perioxia Technology, Gurugram, Haryana",
    locality: "Gurugram",
    region: "Haryana",
    country: "IN",
    label: "Gurugram, Haryana",
    description:
      "AI systems engineering, data platform R&D, and product development in Haryana.",
  },
  {
    id: "noida",
    name: "Perioxia Technology, Noida, Uttar Pradesh",
    locality: "Noida",
    region: "Uttar Pradesh",
    country: "IN",
    label: "Noida, Uttar Pradesh",
    description:
      "Enterprise product engineering, automation workflows, and client delivery in Uttar Pradesh.",
  },
];

export const OFFER_CATALOG: CatalogItem[] = [
  {
    name: "Visiblo",
    slug: "visiblo",
    description:
      "AI visibility analytics platform tracking brand presence across 150+ AI-powered search surfaces, recommendation engines, and knowledge panels.",
    url: "https://visiblo.in/",
    internalUrl: `${SITE_URL}/products/visiblo`,
    category: "SoftwareApplication",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
  },
  {
    name: "Perioxia CRM",
    slug: "perioxia-crm",
    description:
      "Modular CRM architecture built for product-led teams with structured lifecycle pipelines, role-based access control, and clean reporting grids.",
    url: "https://crm.perioxia.com",
    internalUrl: `${SITE_URL}/products/perioxia-crm`,
    category: "SoftwareApplication",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
  },
  {
    name: "AI Systems & Automation Engineering",
    slug: "ai-systems",
    description:
      "Applied AI infrastructure for workflow automation, decision support, and intelligent software product experiences.",
    url: `${SITE_URL}/capabilities`,
    internalUrl: `${SITE_URL}/capabilities`,
    category: "Service",
  },
  {
    name: "Data Platforms & Observability",
    slug: "data-platforms",
    description:
      "Reliable data pipelines, observability layers, and scalable analytics foundations for high-throughput software systems.",
    url: `${SITE_URL}/capabilities`,
    internalUrl: `${SITE_URL}/capabilities`,
    category: "Service",
  },
  {
    name: "Custom Product Engineering & R&D",
    slug: "product-engineering",
    description:
      "End-to-end software engineering, architecture mapping, integration audits, and reliability reviews for long-term platform stability.",
    url: `${SITE_URL}/capabilities`,
    internalUrl: `${SITE_URL}/capabilities`,
    category: "Service",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What does Perioxia Technology build?",
    answer:
      "Perioxia Technology develops AI-first software products and foundational digital infrastructure. Our ecosystem includes Visiblo for AI brand visibility analytics, Perioxia CRM for product-led customer operations, and custom AI systems and data platforms engineered for scale and reliability.",
  },
  {
    question: "How does Visiblo help brands track AI visibility?",
    answer:
      "Visiblo monitors how your brand appears across 150+ AI-powered search engines, chatbot recommendations, and generative answer surfaces. It delivers coverage scores, competitive benchmarks, visibility delta tracking, and API access for custom workflows.",
  },
  {
    question: "Who is Perioxia CRM designed for?",
    answer:
      "Perioxia CRM is purpose-built for product-led teams that require structured data models, a 6-stage lifecycle pipeline, role-based access control, audit logging, and integration-ready APIs without the bloat of generic legacy CRMs.",
  },
  {
    question: "Where are Perioxia Technology's offices located?",
    answer:
      "We operate across three locations in India's National Capital Region: New Delhi; Gurugram, Haryana; and Noida, Uttar Pradesh, supporting regional enterprises and global software clients.",
  },
  {
    question: "Do you build custom AI systems and data platforms for enterprises?",
    answer:
      "Yes. Alongside our flagship SaaS products, our engineering team designs and delivers custom AI automation pipelines, scalable analytics foundations, and system integrations backed by quarterly architecture mapping and weekly reliability reviews.",
  },
  {
    question: "How can we start a project or request a product demo?",
    answer:
      "You can reach our team directly via the contact form on this page, email info@perioxia.com, or connect by phone or WhatsApp at +91 70427 01064. We typically respond within one business day.",
  },
];
