import { defineConfig } from "vitepress";

// The site is served from https://<account>.github.io/<repo>/. If the repository is named
// differently, change REPO here and nothing else.
const REPO = "ugs-dashboard";
const FORK = "https://github.com/zanymutt/Universal-G-Code-Sender";

export default defineConfig({
  title: "UGS Dashboard",
  description: "A touch-friendly web control screen for Universal G-Code Sender.",
  base: `/${REPO}/`,
  cleanUrls: true,
  head: [["link", { rel: "icon", type: "image/svg+xml", href: `/${REPO}/icon.svg` }]],
  themeConfig: {
    logo: "/icon.svg",
    nav: [
      { text: "Guide", link: "/guide/getting-started", activeMatch: "/guide/" },
      { text: "Plugins", link: "/plugins/", activeMatch: "/plugins/" },
      { text: "Download", link: "/download" },
      { text: "Live demo", link: "https://zanymutt.github.io/Universal-G-Code-Sender/" },
    ],
    sidebar: [
      {
        text: "Guide",
        items: [
          { text: "Getting started", link: "/guide/getting-started" },
          { text: "Your workspace", link: "/guide/workspace" },
          { text: "Saved layouts & backup", link: "/guide/layouts" },
          { text: "Editing, macros & probing", link: "/guide/features" },
          { text: "On any screen", link: "/guide/devices" },
        ],
      },
      {
        text: "Plugins",
        items: [
          { text: "Using plugins", link: "/plugins/" },
          { text: "Build a plugin", link: "/plugins/developer-guide" },
        ],
      },
      {
        text: "Project",
        items: [
          { text: "Download", link: "/download" },
          { text: "About this fork", link: "/about" },
        ],
      },
    ],
    socialLinks: [{ icon: "github", link: FORK }],
    editLink: undefined,
    search: { provider: "local" },
    footer: {
      message: "An independent fork of Universal G-Code Sender. Released under the GPLv3.",
    },
  },
});
