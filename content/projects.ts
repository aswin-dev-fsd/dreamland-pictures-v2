export type Division = "form" | "build" | "reach" | "production";

export type Project = {
  slug: string;
  title: string;
  division: Division;
  category: string;
  summary: string;
  media: string; // placeholder label until real media exists
};

// Seeded from the v1 prototype (dlp-v2.vercel.app).
export const projects: Project[] = [
  { slug: "althiya", title: "Althiya", division: "form", category: "Brand Identity", summary: "A visual direction with its own character and presence.", media: "Althiya — brand board" },
  { slug: "suvi-thoorigai", title: "Suvi Thoorigai", division: "build", category: "E-commerce & Digital Platform", summary: "Products, vendors and customers in one shop.", media: "Suvi Thoorigai — marketplace screens" },
  { slug: "deepnap-mattress", title: "Deepnap Mattress", division: "form", category: "Branding & Packaging", summary: "Branding & Packaging", media: "Deepnap — packaging" },
  { slug: "3d-product-visualizer", title: "3D Product Visualizer", division: "build", category: "Tile & Interior Experience", summary: "Tile & Interior Experience", media: "3D visualizer — room render" },
  { slug: "amaravathy-coir", title: "Amaravathy Coir", division: "production", category: "Industrial & Brand Storytelling", summary: "Industrial & Brand Storytelling", media: "Amaravathy Coir — film still" },
  { slug: "arulmigu-mariamman-sweets", title: "Arulmigu Mariamman Sweets", division: "production", category: "Brand Film & Visual Storytelling", summary: "A visual journey into traditional sweets — identity, craftsmanship and experience.", media: "Arulmigu Mariamman Sweets — brand film still" },
];

export const divisionTag: Record<Division, { label: string; bg: string; ink: string }> = {
  form: { label: "Branding", bg: "#C8F03C", ink: "#141414" },
  build: { label: "Digital", bg: "#3B82FF", ink: "#ffffff" },
  reach: { label: "Marketing", bg: "#16301F", ink: "#C8F03C" },
  production: { label: "Films", bg: "#FF5A2E", ink: "#ffffff" },
};
