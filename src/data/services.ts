export interface Service {
  number: string;
  title: string;
  shortDescription: string;
  description: string;
  features: readonly string[];
  href: string;
}

export const services: readonly Service[] = [
  {
    number: "01",
    title: "AI Video Ads",
    shortDescription: "Creative built to stop the scroll.",
    description:
      "We create AI-powered video advertisements that combine compelling concepts, visual storytelling, and modern production techniques to help brands capture attention.",
    features: [
      "AI-powered video production",
      "Ad concepts and creative direction",
      "Short-form advertising content",
      "Platform-ready creative",
    ],
    href: "/services/ai-video-ads",
  },

  {
    number: "02",
    title: "Virtual Model Campaigns",
    shortDescription: "Bring products to life with AI.",
    description:
      "Create product campaigns using AI-generated virtual models and visual experiences that give businesses more creative flexibility without traditional production limitations.",
    features: [
      "AI virtual models",
      "Product-focused campaigns",
      "Lifestyle advertising visuals",
      "Creative variations for testing",
    ],
    href: "/services/virtual-models",
  },

  {
    number: "03",
    title: "Meta Ads",
    shortDescription: "Turn attention into customers.",
    description:
      "We build and optimize Facebook and Instagram advertising campaigns around your audience, offer, creative, and business objectives.",
    features: [
      "Facebook advertising",
      "Instagram advertising",
      "Campaign strategy",
      "Audience targeting",
      "Creative testing",
      "Performance optimization",
    ],
    href: "/services/meta-ads",
  },

  {
    number: "04",
    title: "SEO",
    shortDescription: "Get discovered when it matters.",
    description:
      "We improve your organic search visibility through practical SEO strategies designed to help potential customers discover your business through search.",
    features: [
      "SEO strategy",
      "Keyword research",
      "On-page optimization",
      "Content direction",
      "Search visibility improvement",
    ],
    href: "/services/seo",
  },
];