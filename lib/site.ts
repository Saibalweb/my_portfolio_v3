const fallbackUrl = "https://saibal.dev";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || fallbackUrl).replace(/\/+$/, "");

export const site = {
  url: siteUrl,
  name: "Saibal Kole",
  title: "Saibal Kole — Freelance Mobile & Full-Stack Developer",
  description:
    "Freelance React Native and full-stack developer based in India. Thoughtful mobile applications, Next.js web platforms, and reliable backend systems.",
  socialTitle: "Saibal Kole — Mobile & Full-Stack Developer",
  socialDescription:
    "From idea to launch. React Native apps, Next.js platforms, and practical engineering.",
  locale: "en_US",
  twitterHandle: "@SaibalKole",
  email: "saibalkole@gmail.com",
  github: "https://github.com/saibalweb",
  linkedin: "https://www.linkedin.com/in/saibal-kole-549b41209/",
  twitter: "https://x.com/SaibalKole",
} as const;

export const baseOpenGraph = {
  siteName: site.name,
  locale: site.locale,
} as const;
