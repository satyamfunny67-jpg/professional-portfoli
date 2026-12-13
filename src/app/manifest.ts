import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Uttam Bhartiya — Web Developer & UI/UX Designer",
    short_name: "Uttam Bhartiya",
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#E9EBF0",
    theme_color: "#E9EBF0",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
