import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Munchistan Foods",
  tagline: "Weekend Indian street food boxes and 100 percent vegetarian catering in Brampton and Toronto.",
  category: "Indian street food and catering",
  schemaType: "FoodEstablishment",
  area: "Brampton, ON",
  siteUrl: "https://munchistan-foods-ca.vercel.app",

  theme: {
    preset: "warm-food",
    colors: { accent: "#9c6930" },
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: false,

  hero: {
    eyebrow: "Indian street food in Brampton",
    headline: "Weekend boxes and event catering",
    subhead: "Munchistan Foods makes bold Indian street flavours in Brampton and Toronto: weekend themed food boxes, bulk orders and 100 percent vegetarian catering for events. Order by Friday for Saturday pickup in Brampton. Delivery is at an additional charge. DM to reserve.",
    primaryCta: { label: "Reserve by Instagram DM", href: "https://ig.me/m/munchistanfoods" },
    images: [
      { src: "/images/post-9.jpg", alt: "A box of fried street food from Munchistan Foods", width: 1215, height: 2160 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Weekend themed food boxes, crafted fresh every weekend",
    "100 percent vegetarian catering for small and large events",
    "Order by Friday, pickup Saturday in Brampton",
    "Delivery at an additional charge",
  ],

  about: {
    title: "Welcome to Munchistan Foods",
    body: [
      "Munchistan Foods is a Brampton and Toronto kitchen for bold Indian street flavours, crafted fresh every weekend. Recent weekend boxes have included the Royal Rajasthani Munch Box and a Gujarati Totha box. The kitchen also posts 100 percent vegetarian catering for small and large events, including corporate holiday parties.",
      "Order by Friday for Saturday pickup in Brampton. Delivery is at an additional charge. DM to reserve, or DM the word HOLIDAY for a customized catering quote.",
    ],
    image: { src: "/images/post-9.jpg", alt: "A box of fried street food from Munchistan Foods", width: 1215, height: 2160 },
  },

  menu: {
    label: "Menu",
    title: "Boxes and catering",
    variant: "list",
    showPrices: true,
    priceNote: "Recent weekend box prices, as posted. Festival boxes below were offered earlier in the year. DM for the current weekend box and for catering quotes.",
    groups: [
      {
        title: "Recent weekend boxes",
        items: [
          { name: "Royal Rajasthani Munch Box", description: "Golden ghee baati, panchmel dal, rajwadi churma and lasaniya chutney, posted November 30.", price: "$22" },
          { name: "Gujarati Totha box", description: "Tuver totha with bread and chaas, posted November 16.", price: "$15" },
        ],
      },
      {
        title: "Catering",
        items: [
          { name: "Vegetarian event catering", description: "100 percent vegetarian catering for small family gatherings and larger events, as posted." },
          { name: "Corporate holiday party catering", description: "Customized quotes: DM the word HOLIDAY." },
        ],
      },
      {
        title: "Festival boxes, as previously offered",
        items: [
          { name: "Garba Box", description: "Butter loaded bhaji, tukda butter masala pav and cheese tawa pul, posted around the long weekend in early September.", price: "$25" },
          { name: "Rakhi Box", description: "A festive street food spread for two, including pani puri, posted in August.", price: "$20" },
        ],
      },
    ],
    footnote: "Order by Friday for Saturday pickup in Brampton. Delivery at an additional charge. DM to reserve.",
  },

  gallery: {
    title: "Recent menus",
    items: [
      { src: "/images/post-9.jpg", width: 1215, height: 2160, alt: "A box of fried street food from Munchistan Foods", caption: "A weekend box", href: "https://www.instagram.com/p/DcwuB0mC1sB/" },
      { src: "/images/post-1.jpg", width: 1104, height: 1456, alt: "The Royal Rajasthani Munch Box menu from Munchistan Foods", caption: "Royal Rajasthani Munch Box, $22", href: "https://www.instagram.com/p/DgYhr-xCXJR/" },
      { src: "/images/post-3.jpg", width: 1104, height: 1456, alt: "The Gujarati Totha box menu from Munchistan Foods", caption: "Gujarati Totha box, $15", href: "https://www.instagram.com/p/Df0gI5ovhLb/" },
      { src: "/images/post-2.jpg", width: 1104, height: 1456, alt: "A corporate holiday party catering flyer from Munchistan Foods", caption: "Corporate holiday catering", href: "https://www.instagram.com/p/Df2yHveCQOP/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "munchistanfoods",
    embeds: ["https://www.instagram.com/p/DcwuB0mC1sB/", "https://www.instagram.com/p/DgYhr-xCXJR/", "https://www.instagram.com/p/Df0gI5ovhLb/"],
  },

  order: {
    label: "How to order",
    title: "Reserve a box or event",
    intro: "DM to reserve. Order by Friday for Saturday pickup in Brampton. Delivery is at an additional charge. For a customized catering quote, DM the word HOLIDAY.",
    headerCtaLabel: "DM to reserve",
    dmMessage: "Hi Munchistan Foods! I would like to reserve an order.\nWeekend box or catering:\nQuantity or guest count:\nPickup or delivery:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/munchistanfoods" },
    ],
    note: "Brampton and Toronto. Order by Friday, pickup Saturday in Brampton.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I order?", a: "DM to reserve. For a customized catering quote, DM the word HOLIDAY." },
    { q: "When is pickup?", a: "Order by Friday for Saturday pickup in Brampton. Delivery is at an additional charge." },
    { q: "Is the food vegetarian?", a: "A September post said 100 percent vegetarian catering for small and large events." },
  ],

  contact: {
    title: "Contact",
    area: "Brampton, ON",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/munchistanfoods/" },
    ],
  },

  seo: {
    title: "Munchistan Foods | Indian street food in Brampton",
    description: "Weekend Indian street food boxes and 100 percent vegetarian catering in Brampton and Toronto. Order by Friday, pickup Saturday. DM to reserve.",
    keywords: ["Munchistan Foods", "Brampton Indian catering", "Rajasthani box Brampton", "vegetarian catering Brampton"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
