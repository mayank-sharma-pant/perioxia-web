import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Perioxia Technology",
    short_name: "Perioxia",
    description:
      "Intelligent software infrastructure, AI visibility analytics (Visiblo), modular CRM platforms, and scalable data systems.",
    start_url: "/",
    display: "standalone",
    background_color: "#0B0C0E",
    theme_color: "#4B6BFF",
    icons: [
      {
        src: "/icon.png",
        sizes: "any",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
