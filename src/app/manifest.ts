import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Hannah Redmond — CV",
    short_name: "Hannah Redmond",
    start_url: "/cv/",
    display: "browser",
    background_color: "#fbfaf7",
    theme_color: "#0e6a5e",
    icons: [
      { src: "/cv/assets/favicon/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/cv/assets/favicon/android-chrome-256x256.png", sizes: "256x256", type: "image/png" },
    ],
  };
}
