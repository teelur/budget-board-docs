import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: "Budget Board",
  tagline:
    "A simple app for tracking monthly spending and working towards financial goals.",
  favicon: "img/favicon.svg",

  headTags: [
    {
      tagName: "link",
      attributes: {
        rel: "icon",
        href: "/img/favicon.ico",
        sizes: "16x16 24x24 32x32 48x48",
      },
    },
    {
      tagName: "link",
      attributes: {
        rel: "apple-touch-icon",
        href: "/img/apple-touch-icon.png",
      },
    },
    {
      tagName: "meta",
      attributes: { name: "theme-color", content: "#1c3b2f" },
    },
  ],

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: "https://budgetboard.net",
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: "/",

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "teelur", // Usually your GitHub org/user name.
  projectName: "budget-board-docs", // Usually your repo name.
  deploymentBranch: "main",
  trailingSlash: false,

  onBrokenLinks: "throw",
  onBrokenMarkdownLinks: "warn",

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.ts",
          // docs/ holds the latest version; older major versions are in versioned_docs/.
          lastVersion: "current",
          versions: {
            current: { label: "v4.x" },
            "3.x": { label: "v3.x" },
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl: "https://github.com/teelur/budget-board-docs/edit/main/",
        },
        blog: false,
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    [
      "@docusaurus/plugin-content-docs",
      {
        id: "release-notes",
        path: "release-notes",
        routeBasePath: "docs/release-notes",
        sidebarPath: "./sidebarsReleaseNotes.ts",
        editUrl: "https://github.com/teelur/budget-board-docs/edit/main/",
      },
    ],
    [
      "@docusaurus/plugin-client-redirects",
      {
        redirects: [
          {
            from: "/docs/deploy/configuration/migration-guides/v2.x-to-v3.x-migration",
            to: "/docs/deploy/upgrading/v2.x-to-v3.x-migration",
          },
          {
            from: "/docs/ai-disclosure",
            to: "/docs/contributing/ai-disclosure",
          },
        ],
      },
    ],
  ],

  themeConfig: {
    image: "img/apple-touch-icon.png",
    navbar: {
      // The header logo includes the name, so there is no separate title.
      logo: {
        alt: "Budget Board",
        src: "img/header.svg",
      },
      items: [
        {
          type: "docSidebar",
          sidebarId: "docs",
          position: "left",
          label: "Docs",
        },
        {
          type: "docSidebar",
          sidebarId: "releaseNotes",
          docsPluginId: "release-notes",
          position: "left",
          label: "Release Notes",
        },
        {
          type: "docsVersionDropdown",
          position: "right",
        },
        {
          href: "https://demo.budgetboard.net",
          label: "Demo",
          position: "right",
        },
        {
          href: "https://github.com/teelur/budget-board",
          label: "GitHub",
          position: "right",
        },
      ],
    },
    footer: {
      style: "dark",
      links: [],
      copyright: `Copyright © ${new Date().getFullYear()} Budget Board. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
