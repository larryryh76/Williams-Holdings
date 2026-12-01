export type ServiceMotif =
  | "circuit"
  | "learning"
  | "compass"
  | "talent"
  | "intelligence"
  | "presence"
  | "growth"
  | "connection";

export type ServiceIntent =
  | "technology-project"
  | "training"
  | "mentoring"
  | "hiring"
  | "cv"
  | "ai-project"
  | "social-media"
  | "consulting"
  | "customer-service";

export type Service = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  discipline: string;
  tagline: string;
  shortDescription: string;
  whatItIs: string[];
  offers: string[];
  whoItIsFor: string;
  whyItMatters: string;
  ctaHeading: string;
  intent: ServiceIntent;
  motif: ServiceMotif;
  accent: string;
  example?: string;
  steps?: { title: string; description: string }[];
  employer?: { copy: string; ctaLabel: string };
  jobSeeker?: { copy: string; ctaLabel: string };
};

export const services: Service[] = [
  {
    slug: "technology",
    number: "01",
    title: "Technology",
    shortTitle: "Technology",
    discipline: "Digital systems",
    tagline: "Smart digital solutions that make work simpler.",
    shortDescription: "Digital solutions that make work simpler and faster.",
    whatItIs: [
      "We design and deliver technology solutions that help individuals and organisations operate more efficiently, reach more people and stay competitive in a digital world.",
    ],
    offers: [
      "Website and web application development",
      "Mobile app development",
      "Business software and custom digital tools",
      "Systems setup and process digitisation",
      "Technical support and IT advisory",
    ],
    whoItIsFor:
      "Startups, small and medium businesses, organisations and individuals who need digital tools to run or grow.",
    whyItMatters:
      "The right technology saves time, reduces cost and opens new opportunities. We make it practical and easy to adopt.",
    ctaHeading: "Have a digital project in mind?",
    intent: "technology-project",
    motif: "circuit",
    accent: "#b9d6b4",
  },
  {
    slug: "training-education",
    number: "02",
    title: "Training & Education",
    shortTitle: "Training & Education",
    discipline: "Learning & capability",
    tagline: "Practical skills that lead to jobs, businesses and income.",
    shortDescription: "Practical skills for jobs, business and income.",
    whatItIs: [
      "We teach useful, in-demand skills that help people get employed, start businesses, earn money and become better at what they do. Our approach is practical, clear and focused on real results.",
      "We also offer internationally recognised certification courses.",
    ],
    offers: [
      "Professional and technical skills training",
      "Internationally recognised certification courses",
      "Career and personal development programmes",
      "Business and entrepreneurship training",
      "Corporate and team training for organisations",
    ],
    whoItIsFor:
      "Students, graduates, job seekers, working professionals, entrepreneurs, and companies who want to upskill their teams.",
    whyItMatters:
      "Skills are the foundation of opportunity. Our training turns knowledge into employability, income and confidence.",
    ctaHeading: "Ready to learn something that moves you forward?",
    intent: "training",
    motif: "learning",
    accent: "#d5d8b0",
  },
  {
    slug: "mentorship-coaching",
    number: "03",
    title: "Mentorship & Coaching",
    shortTitle: "Mentorship & Coaching",
    discipline: "Guidance & direction",
    tagline: "Grow faster with guidance from experience.",
    shortDescription: "Guidance from experience, so you grow with confidence.",
    whatItIs: [
      "We help people grow by sharing knowledge, experience, guidance and practical strategies. Mentorship and coaching save you time, help you avoid costly mistakes and keep you moving in the right direction.",
    ],
    offers: [
      "One-on-one mentorship and coaching",
      "Business startup and growth guidance",
      "Career coaching and direction",
      "Personal development and leadership coaching",
      "Group coaching sessions and workshops",
    ],
    whoItIsFor:
      "Aspiring and early-stage entrepreneurs, professionals seeking career growth, emerging leaders and anyone who wants clear direction.",
    whyItMatters:
      "The right guidance can shorten your journey and prevent expensive mistakes.",
    ctaHeading: "Ready for clearer direction?",
    intent: "mentoring",
    motif: "compass",
    accent: "#c2cba8",
    example:
      "Someone who wants to start a business learns where to begin, what mistakes to avoid and how to grow.",
  },
  {
    slug: "recruitment-staffing",
    number: "04",
    title: "Recruitment & Staffing",
    shortTitle: "Recruitment & Staffing",
    discipline: "Talent & opportunity",
    tagline: "The right people for the right roles.",
    shortDescription: "The right people for the right roles.",
    whatItIs: [
      "We help organisations find the right people to work for them, and help qualified people find the right jobs. When a company needs workers, we find, assess and connect them with suitable candidates.",
    ],
    offers: [
      "Permanent recruitment",
      "Temporary and contract staffing",
      "Candidate sourcing, screening and assessment",
      "Job placement support for candidates",
    ],
    whoItIsFor:
      "Organisations that need workers, and qualified people looking for the right jobs.",
    whyItMatters:
      "Good hiring builds strong organisations, and the right job changes a person's life.",
    ctaHeading: "Let's find the right fit.",
    intent: "hiring",
    motif: "talent",
    accent: "#afc6b2",
    steps: [
      {
        title: "Understand",
        description: "We learn what your organisation needs.",
      },
      {
        title: "Find",
        description: "We source suitable candidates.",
      },
      {
        title: "Assess",
        description: "We screen and evaluate candidates.",
      },
      {
        title: "Connect",
        description: "We present qualified candidates to you.",
      },
    ],
    employer: {
      copy: "Save time and hire with confidence. Tell us what you need and we do the finding, screening and matching.",
      ctaLabel: "Hire Talent",
    },
    jobSeeker: {
      copy: "Get connected to real opportunities that fit your skills and experience.",
      ctaLabel: "Submit Your CV",
    },
  },
  {
    slug: "ai-solutions",
    number: "05",
    title: "AI Solutions",
    shortTitle: "AI Solutions",
    discipline: "Applied intelligence",
    tagline: "Intelligent technology that solves real business problems.",
    shortDescription: "Intelligent tools that solve real business problems.",
    whatItIs: [
      "We use artificial intelligence to solve problems businesses face every day. Our focus is practical AI that saves time, reduces cost and improves results, not technology for its own sake.",
    ],
    offers: [
      "AI chatbots and virtual assistants",
      "Process and workflow automation",
      "AI tools for customer support and engagement",
      "Data analysis and insights",
      "AI training and adoption support for teams",
    ],
    whoItIsFor:
      "Businesses and organisations that want to work faster, serve customers better and make smarter decisions.",
    whyItMatters:
      "AI is changing how business works. We help you use it safely, simply and profitably.",
    ctaHeading: "Ready to put AI to practical use?",
    intent: "ai-project",
    motif: "intelligence",
    accent: "#9fc8b0",
  },
  {
    slug: "social-media-management",
    number: "06",
    title: "Social Media Management",
    shortTitle: "Social Media Management",
    discipline: "Brand presence",
    tagline: "Your brand, visible and consistent online.",
    shortDescription: "Strong online presence, handled professionally.",
    whatItIs: [
      "We manage your social media presence so you can stay focused on running your business. We help you show up consistently, look professional and connect with the right audience.",
    ],
    offers: [
      "Social media strategy and content planning",
      "Content creation: posts, graphics, captions and carousels",
      "Scheduling and posting",
      "Community management and engagement",
      "Brand growth and performance reporting",
    ],
    whoItIsFor:
      "Businesses, brands, organisations, events and professionals who want a strong and consistent online presence.",
    whyItMatters:
      "Your online presence is often the first impression people have of you. We make it count.",
    ctaHeading: "Ready to show up consistently?",
    intent: "social-media",
    motif: "presence",
    accent: "#d0d5bb",
  },
  {
    slug: "business-consultancy",
    number: "07",
    title: "Business Consultancy",
    shortTitle: "Business Consultancy",
    discipline: "Strategy & growth",
    tagline: "Expert advice to help you plan, fix and grow.",
    shortDescription: "Expert advice to help you plan, fix and grow.",
    whatItIs: [
      "We work with businesses, brands and organisations to understand their challenges, identify opportunities and build practical strategies that deliver results.",
    ],
    offers: [
      "Business strategy and planning",
      "Brand positioning and development",
      "Operations and process improvement",
      "Organisational and team development",
      "Growth and market-entry advice",
    ],
    whoItIsFor:
      "Startups, established businesses, brands, NGOs and organisations facing a challenge or planning their next stage.",
    whyItMatters:
      "An outside expert view brings clarity, direction and a clear plan of action.",
    ctaHeading: "Ready for a clearer plan?",
    intent: "consulting",
    motif: "growth",
    accent: "#b3c7a4",
  },
  {
    slug: "customer-service-solutions",
    number: "08",
    title: "Customer Service Solutions",
    shortTitle: "Customer Service Solutions",
    discipline: "Customer experience",
    tagline: "Better service. Happier customers. Loyal clients.",
    shortDescription: "Better service, happier customers, loyal clients.",
    whatItIs: [
      "We help businesses and organisations deliver excellent customer service and build strong customer relationships that keep clients coming back.",
    ],
    offers: [
      "Customer service setup and improvement",
      "Customer service team training",
      "Customer experience (CX) strategy",
      "Client retention and satisfaction strategies",
      "Outsourced and support-desk solutions",
    ],
    whoItIsFor:
      "Businesses and organisations of any size that want to improve how they serve and keep their customers.",
    whyItMatters:
      "Customers remember how you treat them. Great service builds trust, loyalty and growth.",
    ctaHeading: "Ready to raise the standard of service?",
    intent: "customer-service",
    motif: "connection",
    accent: "#afcbc0",
  },
];

export const serviceSlugs = services.map((service) => service.slug);

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function getRelatedServices(slug: string, count = 3): Service[] {
  const currentIndex = services.findIndex((service) => service.slug === slug);
  if (currentIndex === -1) return services.slice(0, count);
  return Array.from({ length: count }, (_, offset) => {
    return services[(currentIndex + offset + 1) % services.length];
  });
}
