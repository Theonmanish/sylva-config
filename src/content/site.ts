/**
 * Brand and contact details used by the standalone configurator.
 */

export const siteConfig = {
  name: "Sylva Auris",
  tagline: "Forest. Reimagined.",
  description:
    "Compose a terrarium around your vision with glass, driftwood and stone from the Sylva Auris Atelier.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://configure.sylvaauris.in",
  location: "Moodbidri, Karnataka, India",
  email: "contact@sylvaauris.in",
  instagram: {
    handle: "@sylva.auris",
    url: "https://www.instagram.com/sylva.auris/",
  },
  loc: {
    handle: "Sylva Auris",
    url: "https://maps.app.goo.gl/QvzkKMZEAVMJ61wZ6",
  },
} as const;
