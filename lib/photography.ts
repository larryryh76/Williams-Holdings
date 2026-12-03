export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  position?: string;
  caption?: string;
};

export type ServicePhoto = {
  hero: Photo;
  detail: Photo;
  heroPosition?: string;
  detailPosition?: string;
};

/**
 * Photography used across the site. All files are stored locally and credited
 * in PHOTOGRAPHY.md. Alt text describes the photograph itself; it never implies
 * that the people, offices or facilities shown belong to Williams Holdings.
 */
export const sitePhotos = {
  homeHero: {
    src: "/images/home/hero-lagos-meeting.jpg",
    alt: "Colleagues in a meeting around a table in a bright Lagos office.",
    width: 2400,
    height: 1600,
    position: "58% 45%",
  },
  homeIntro: {
    src: "/images/home/intro-boardroom.jpg",
    alt: "A long boardroom table set beneath city windows, with a team at work.",
    width: 1800,
    height: 1202,
    position: "center 52%",
    caption: "Eight disciplines, connected by one standard.",
  },
  homeWhy: {
    src: "/images/home/why-mentoring.jpg",
    alt: "A mentor and a colleague reviewing documents together at a table.",
    width: 1600,
    height: 1067,
    position: "center 42%",
    caption: "Guidance, shared.",
  },
  homeVision: {
    src: "/images/home/vision-conversation.jpg",
    alt: "Two professionals in conversation at a sunlit table.",
    width: 1600,
    height: 1067,
    position: "center 44%",
    caption: "A conversation about what comes next.",
  },
  homeVisionInset: {
    src: "/images/home/vision-graduate.jpg",
    alt: "A graduate in cap and gown on a sunny campus lawn.",
    width: 1200,
    height: 800,
    position: "center 35%",
  },
  homeGlobalTeam: {
    src: "/images/home/global-lagos-team.jpg",
    alt: "Two colleagues collaborating with laptops in a bright office.",
    width: 1200,
    height: 971,
    position: "center 40%",
    caption: "A connected outlook.",
  },
  homeCta: {
    src: "/images/home/cta-tower.jpg",
    alt: "The Lagos skyline with a landmark green tower.",
    width: 2000,
    height: 1503,
    position: "center 55%",
  },
  aboutHero: {
    src: "/images/about/hero-boardroom.jpg",
    alt: "A boardroom meeting in progress, with abstract artwork on the walls.",
    width: 2000,
    height: 1333,
    position: "center 42%",
  },
  aboutTeam: {
    src: "/images/about/team-lagos.jpg",
    alt: "A group of women collaborating around a tablet in a bright office.",
    width: 1800,
    height: 1200,
    position: "center 40%",
    caption: "Built around real needs.",
  },
  aboutVision: {
    src: "/images/about/vision-conversation.jpg",
    alt: "Two colleagues in conversation in a bright office lounge.",
    width: 1600,
    height: 1067,
    position: "center 42%",
  },
  aboutMission: {
    src: "/images/about/mission-graduates.jpg",
    alt: "Graduates seated together at a ceremony.",
    width: 1800,
    height: 2700,
    position: "center 30%",
  },
  servicesHero: {
    src: "/images/services/index-corridor.jpg",
    alt: "A long marble corridor leading towards natural light.",
    width: 2000,
    height: 3000,
    position: "center 52%",
  },
  contactHero: {
    src: "/images/contact/hero-interior.jpg",
    alt: "A marble interior with a staircase and soft daylight.",
    width: 2000,
    height: 3000,
    position: "center 48%",
  },
} satisfies Record<string, Photo>;

export const servicePhotos = {
  technology: {
    hero: {
      src: "/images/services/technology.jpg",
      alt: "A developer working at a multi-screen coding setup.",
      width: 1800,
      height: 1200,
      position: "center 42%",
    },
    detail: {
      src: "/images/services/technology-detail.jpg",
      alt: "Programmers reviewing code across desktop monitors.",
      width: 1800,
      height: 1350,
      position: "center 45%",
    },
    heroPosition: "center 42%",
    detailPosition: "center 48%",
  },
  "training-education": {
    hero: {
      src: "/images/services/training-education.jpg",
      alt: "Students in a classroom listening to a trainer.",
      width: 1800,
      height: 1200,
      position: "center 48%",
    },
    detail: {
      src: "/images/services/training-education-detail.jpg",
      alt: "A graduate in cap and gown on a sunny campus lawn.",
      width: 1200,
      height: 800,
      position: "center 32%",
    },
    heroPosition: "center 46%",
    detailPosition: "center 36%",
  },
  "mentorship-coaching": {
    hero: {
      src: "/images/services/mentorship-coaching.jpg",
      alt: "Two professionals in conversation at a sunlit table.",
      width: 1600,
      height: 1067,
      position: "center 44%",
    },
    detail: {
      src: "/images/services/mentorship-coaching-detail.jpg",
      alt: "A mentor and a colleague talking in a bright office lounge.",
      width: 1600,
      height: 1067,
      position: "center 42%",
    },
    heroPosition: "center 42%",
    detailPosition: "center 40%",
  },
  "recruitment-staffing": {
    hero: {
      src: "/images/services/recruitment-staffing.jpg",
      alt: "An interview taking place across a desk with a laptop.",
      width: 1800,
      height: 1200,
      position: "center 44%",
    },
    detail: {
      src: "/images/services/recruitment-staffing-detail.jpg",
      alt: "A CV being handed across a desk during a meeting.",
      width: 1600,
      height: 824,
      position: "center 45%",
    },
    heroPosition: "center 45%",
    detailPosition: "center 45%",
  },
  "ai-solutions": {
    hero: {
      src: "/images/services/ai-solutions.jpg",
      alt: "An abstract visualisation of connected data points.",
      width: 1800,
      height: 1200,
      position: "center 50%",
    },
    detail: {
      src: "/images/services/ai-solutions-detail.jpg",
      alt: "A software engineer working with code on a large screen.",
      width: 1600,
      height: 2399,
      position: "center 42%",
    },
    heroPosition: "center 48%",
    detailPosition: "center 42%",
  },
  "social-media-management": {
    hero: {
      src: "/images/services/social-media-management.jpg",
      alt: "A videographer filming in a professional studio.",
      width: 1800,
      height: 2700,
      position: "center 38%",
    },
    detail: {
      src: "/images/services/social-media-management-detail.jpg",
      alt: "A photographer holding a camera.",
      width: 1600,
      height: 1068,
      position: "center 42%",
    },
    heroPosition: "center 38%",
    detailPosition: "center 42%",
  },
  "business-consultancy": {
    hero: {
      src: "/images/services/business-consultancy.jpg",
      alt: "A team working through ideas on a whiteboard.",
      width: 1800,
      height: 1200,
      position: "center 48%",
    },
    detail: {
      src: "/images/services/business-consultancy-detail.jpg",
      alt: "Colleagues mapping a strategy on a chalkboard.",
      width: 1600,
      height: 900,
      position: "center 48%",
    },
    heroPosition: "center 46%",
    detailPosition: "center 48%",
  },
  "customer-service-solutions": {
    hero: {
      src: "/images/services/customer-service-solutions.jpg",
      alt: "Customer support agents working with headsets and laptops.",
      width: 1800,
      height: 1200,
      position: "center 44%",
    },
    detail: {
      src: "/images/services/customer-service-solutions-detail.jpg",
      alt: "A customer service professional wearing a headset.",
      width: 1600,
      height: 2400,
      position: "center 30%",
    },
    heroPosition: "center 44%",
    detailPosition: "center 30%",
  },
} satisfies Record<string, ServicePhoto>;

export function getServicePhotography(slug: string): ServicePhoto {
  return servicePhotos[slug as keyof typeof servicePhotos] ?? servicePhotos.technology;
}
