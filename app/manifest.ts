import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "AL Barbari Goat Farming",
    short_name: "Al-Barbari",
    description:
      "Premium Purebred Bakray, Aqeeqah, Sadqah & Doorstep Livestock Delivery in Lahore",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#12823b",
    lang: "en",
    categories: ["shopping", "business"],
    icons: [
      {
        src: "/logo.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/logo.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
