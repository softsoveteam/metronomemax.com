import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "MetronomeMax", short_name: "MetronomeMax", start_url: "/", display: "standalone", background_color: "#0b1020", theme_color: "#0b1020" };
}
