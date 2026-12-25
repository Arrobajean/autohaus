import type { EmailSettings, HomepageSettings, SEOSettings } from "@/types";

export const DEFAULT_SEO: SEOSettings = {
  siteTitle: "AutoHaus · Coches deportivos en Madrid",
  siteDescription: "Coches deportivos con el precio a la vista. Calcula tu cuota y reserva una cita para verlos en Madrid.",
  keywords: "",
  ogImageUrl: "https://autohaus-sable.vercel.app/images/autos/portada.webp",
  ogSiteName: "AutoHaus",
  twitterCard: "summary_large_image",
  canonicalUrl: "",
  faviconUrl: "",
};

export const DEFAULT_HOMEPAGE: HomepageSettings = {
  heroTitle: "Tu próximo coche, con el precio a la vista",
  heroSubtitle: "Mira el catálogo, calcula tu cuota y reserva una cita para verlo en Madrid.",
  heroImageUrl: "/images/autos/portada.webp",
  featuredCarsCount: 6,
  sectionsEnabled: { featuredVehicles: true, whyChoose: true, reviews: true, faq: true },
};

export const DEFAULT_EMAILS: EmailSettings = { contactEmail: "", callbackEmail: "" };
