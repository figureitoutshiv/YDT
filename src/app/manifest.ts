import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "YourTripDost",
    short_name: "YourTripDost",
    description: "Thoughtfully planned journeys, built around you.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f5ef",
    theme_color: "#253e35",
    icons: [{ src: "/brand-home-icon.png", sizes: "512x512", type: "image/png", purpose: "any" }],
  };
}
