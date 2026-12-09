export type Division = "form" | "build" | "reach" | "production";

export type Project = {
  slug: string;
  title: string;
  division: Division;
  category: string;
  summary: string; // one line, from the v1 prototype
  introduction: string;
  media: string; // placeholder label until real media exists
  client?: string;
  industry?: string;
  year?: string;
  status: "published" | "in-progress";
};

// Text from the v1 prototype (dreamland-pictures-v1/content/projects.ts).
const catalog: [string, string, Division, string, string, string][] = [
  ["althiya", "Althiya", "form", "Brand Identity", "A visual direction built to give Althiya its own character and presence.", "Every identity begins with understanding what makes a brand different."],
  ["asthivaar", "Asthivaar", "form", "Brand Identity", "A distinctive identity that gives the brand a recognisable visual language.", "A brand deserves a foundation as strong as its ambition."],
  ["deepnap-mattress", "Deepnap Mattress", "form", "Branding & Packaging", "Translating a product's promise of comfort into brand presence and packaging.", "Comfort is an experience. We explore how a product's promise can translate into a distinctive brand presence and packaging language."],
  ["gold-potatosart", "Gold Potatosart", "form", "Brand Identity", "A visual direction that helps a product-led brand communicate with clarity.", "A product-led brand needs a personality of its own."],
  ["kovai-bio-organics", "Kovai Bio Organics", "form", "Branding & Packaging", "Nature, authenticity and product identity in one cohesive visual language.", "Bringing nature, authenticity and product identity together through a cohesive visual language for an organic products brand."],
  ["suvi-thoorigai", "Suvi Thoorigai", "build", "E-commerce & Digital Platform", "A digital marketplace bringing products, vendors and customers together in one connected shopping experience.", "A digital marketplace designed to bring products, vendors and customers together in one connected shopping experience."],
  ["multi-vendor-marketplace", "Multi-Vendor Marketplace", "build", "Platform Development", "One platform. Multiple sellers. Connected experiences.", "We develop marketplace ecosystems that bring vendor management, product discovery and customer experiences together."],
  ["3d-product-visualizer", "3D Product Visualizer", "build", "Tile & Interior Experience", "A new way to explore products in a visual environment.", "Our 3D visualizer concept allows customers to experience product combinations and see how design choices can transform a space."],
  ["construction-cost-calculator", "Construction Cost Calculator", "build", "Interactive Estimation Tool", "From an idea to an estimate.", "An interactive calculation experience designed to help users explore project requirements and understand estimated costs based on their inputs."],
  ["product-configurators", "Product Configurators", "build", "Interactive Customisation", "Freedom to explore product choices, combinations and configurations before deciding.", "Give customers the freedom to explore product choices, combinations and configurations before making a decision."],
  ["amaravathy-coir", "Amaravathy Coir", "production", "Industrial & Brand Storytelling", "A closer look at the world of coir — the people, materials and processes that bring a natural product to life.", "A closer look at the world of coir — the people, materials and processes that bring a natural product to life."],
  ["arulmigu-mariamman-sweets", "Arulmigu Mariamman Sweets", "production", "Brand Film & Visual Storytelling", "A visual journey into the world of traditional sweets — identity, craftsmanship and experience.", "A visual journey into the world of traditional sweets, exploring the identity, craftsmanship and experience behind the brand."],
];

const mediaLabel: Record<string, string> = {
  althiya: "Althiya — brand board",
  "suvi-thoorigai": "Suvi Thoorigai — marketplace screens",
  "deepnap-mattress": "Deepnap — packaging",
  "3d-product-visualizer": "3D visualizer — room render",
  "amaravathy-coir": "Amaravathy Coir — film still",
  "arulmigu-mariamman-sweets": "Arulmigu Mariamman Sweets — brand film still",
};

export const projects: Project[] = catalog.map(([slug, title, division, category, summary, introduction]) => ({
  slug, title, division, category, summary, introduction,
  media: mediaLabel[slug] ?? `${title} — cover`,
  status: "in-progress",
}));

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** The six projects on the Home page archive, in grid order. */
export const featured = ["althiya", "suvi-thoorigai", "deepnap-mattress", "3d-product-visualizer", "amaravathy-coir", "arulmigu-mariamman-sweets"]
  .map((slug) => getProject(slug)!);

export const divisionTag: Record<Division, { label: string; name: string; bg: string; ink: string }> = {
  form: { label: "Branding", name: "FORM", bg: "#C8F03C", ink: "#141414" },
  build: { label: "Digital", name: "BUILD", bg: "#3B82FF", ink: "#ffffff" },
  reach: { label: "Marketing", name: "REACH", bg: "#16301F", ink: "#C8F03C" },
  production: { label: "Films", name: "PRODUCTION", bg: "#FF5A2E", ink: "#ffffff" },
};

/** Default chapters per division for the case-study template (v1 text). */
export const chapters: Record<Division, { title: string; intent: string }[]> = {
  form: [
    { title: "Insight & direction", intent: "Research, positioning and the direction behind the identity." },
    { title: "Logo exploration", intent: "Logo explorations, typography studies, colour palette trials and iterations." },
    { title: "Visual identity", intent: "Typography, colours, and the graphic elements that make up the identity." },
    { title: "Applications", intent: "The visual identity applied to real formats and touchpoints." },
    { title: "Final expression", intent: "A closer look at the finished visual language." },
  ],
  build: [
    { title: "Challenge", intent: "The business need behind the project." },
    { title: "Solution", intent: "How the platform or tool addresses the requirement." },
    { title: "Key features", intent: "Features and the flows they support." },
    { title: "Interface gallery", intent: "A closer look at the interface across devices." },
    { title: "Results", intent: "Verified outcomes will be added when available." },
  ],
  reach: [
    { title: "Situation", intent: "The brief, audience, and market context." },
    { title: "Strategy", intent: "The direction and the reasoning behind it." },
    { title: "Creative", intent: "How the strategy took shape across channels." },
    { title: "Results", intent: "Verified outcomes will be added when available." },
  ],
  production: [
    { title: "The story", intent: "The perspective behind the production." },
    { title: "The shoot", intent: "People, places, production details and behind-the-scenes material." },
    { title: "The film", intent: "The finished film will appear here when ready." },
    { title: "Stills", intent: "Selected frames from the production." },
  ],
};
