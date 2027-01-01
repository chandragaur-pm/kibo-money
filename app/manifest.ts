import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kibo Money - Every story deserves credit",
    short_name: "Kibo Money",
    description: "Check your EMI, compare lenders and apply only to the ones you choose.",
    start_url: "/",
    display: "standalone",
    background_color: "#f3f5f4",
    theme_color: "#1f4278",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
