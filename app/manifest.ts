import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Teraplus Solutions",
    short_name: "Teraplus",
    description: "IT Solutions & Software Development",
    start_url: "/en",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0071C5",
    icons: [{ src: "/logo.png", sizes: "512x512", type: "image/png" }],
  };
}
