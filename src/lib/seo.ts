// Central SEO config for Kuzi's website development offer.
export const SITE_URL = "https://www.gokuzi.online";
export const SITE_NAME = "Casey — Corporate Software Engineering";
export const SITE_LOCALE = "en_ZA";
export const SITE_LANG = "en-ZA";
export const THEME_COLOR = "#0b0714";
export const BACKGROUND_COLOR = "#0b0714";
export const DEFAULT_TITLE = "Casey | Software Engineering & Corporate Digital Solutions";
export const DEFAULT_DESCRIPTION = "Casey develops full-stack applications, intelligent systems and digital infrastructure for corporate environments.";
export const OG_IMAGE = SITE_URL + "/Casey.jpeg";
export const OG_IMAGE_ALT = "Casey — software engineer";
export const CONTACT = { email: "kuzivakwashetembo8@gmail.com", phone: "+27694893925", phoneDisplay: "+27 69 489 3925", linkedin: "https://za.linkedin.com/in/kctcomputers" };
export const SAME_AS = [CONTACT.linkedin];
export function absoluteUrl(path = "/"): string { if (path.startsWith("http")) return path; return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`; }
export const PUBLIC_ROUTES: Array<{ path: string; changefreq?: "weekly" | "monthly" | "yearly"; priority?: string }> = [{ path: "/", changefreq: "weekly", priority: "1.0" }];
export const personJsonLd = {
  "@context": "https://schema.org", "@type": "Person", name: "Casey", alternateName: ["Kuzi", "Kuzivakwashe Tembo", "Kuzi Tembo", "K.C.T."],
  givenName: "Kuzivakwashe", familyName: "Tembo", url: SITE_URL, jobTitle: "Software Engineer",
  description: DEFAULT_DESCRIPTION, email: `mailto:${CONTACT.email}`, telephone: CONTACT.phone,
  address: { "@type": "PostalAddress", addressCountry: "ZA" }, sameAs: SAME_AS,
  knowsAbout: ["Full-stack Web Development", "Commercial Websites", "HTML", "CSS", "JavaScript", "React", "TypeScript", "Node.js", "Python", "Supabase", "PostgreSQL", "Payments", "AI Chatbots", "Website Design", "SEO"],
  knowsLanguage: ["English"],
};
export const websiteJsonLd = {
  "@context": "https://schema.org", "@type": "WebSite", name: SITE_NAME, alternateName: ["Casey", "Kuzi"],
  url: SITE_URL, inLanguage: SITE_LANG, description: DEFAULT_DESCRIPTION,
  keywords: ["Casey", "software engineering", "corporate digital solutions", "South Africa", "full-stack engineering", "AI integration"].join(", "),
  publisher: { "@type": "Person", name: "Casey" },
};
