import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kibo Money — Every story deserves credit",
    short_name: "Kibo Money",
    description: "See your EMI, compare loan offers and share your details only with the lenders you switch on.",
    start_url: "/",
    display: "standalone",
    background_color: "#eeecdf",
    theme_color: "#1f4278",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
