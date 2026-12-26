// The documentation at meshden.io/docs. `npm run build` writes the pages to the
// website's docs/ folder, which is committed: GitHub Pages serves it as it is.
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

export default defineConfig({
  site: "https://meshden.io",
  base: "/docs",
  outDir: "../docs",
  integrations: [
    starlight({
      title: "MeshDen docs",
      description: "How to install MeshDen, connect a MeshCore radio and fix common problems.",
      logo: { src: "./src/assets/mark.svg", alt: "" },
      favicon: "/favicon.svg",
      customCss: ["./src/styles/meshden.css"],
      // Counts visits, as on the rest of the site: see privacy.html.
      head: [{ tag: "script", attrs: { src: "/stats.js?v=2", defer: true } }],
      sidebar: [
        { label: "Welcome", link: "/" },
        { label: "Install MeshDen", slug: "install" },
        { label: "Connect your radio", slug: "connect" },
        { label: "Use the map", slug: "map" },
        { label: "Manage a repeater", slug: "repeaters" },
        { label: "Ignore people and spam", slug: "spam" },
        { label: "Share one radio", slug: "share" },
        { label: "Fix a problem", slug: "fix" },
        { label: "meshden.io", link: "https://meshden.io" },
      ],
    }),
  ],
});
