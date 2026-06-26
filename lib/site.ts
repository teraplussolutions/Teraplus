export const siteConfig = {
  name: "TERAPLUS SOLUTIONS",
  domain: "https://teraplus.net",
  email: {
    help: "help@teraplus.net",
    legal: "legal@teraplus.net",
  },
  phones: [
    { number: "+389 74 600 153", tel: "+38974600153", label: "Skopje, Macedonia" },
    { number: "+961 70 882 355", tel: "+96170882355" },
  ],
  social: {
    instagram: "https://www.instagram.com/teraplus.solutions?utm_source=qr&igsh=MWM5N3Nlc3IyczljZQ==",
    facebook: "https://www.facebook.com/share/18pwzccufG/",
    linkedin: "https://www.linkedin.com/company/teraplus-solutions/",
  },
  focusServices: [
    "mobile-app-development",
    "website-development",
    "technical-support",
    "it-consultancy",
    "saas-development",
    "custom-software-development",
  ] as const,
};
