import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  docs: [
    {
      type: "doc",
      id: "quick-start-guide/index",
      label: "Quick Start Guide",
    },
    {
      type: "category",
      label: "Deploy",
      link: { type: "doc", id: "deploy/index" },
      items: [
        {
          type: "category",
          label: "Configuration",
          link: { type: "doc", id: "deploy/configuration/index" },
          items: [
            "deploy/configuration/email-sender",
            "deploy/configuration/oidc-authentication",
          ],
        },
        {
          type: "category",
          label: "Upgrading",
          items: [
            "deploy/upgrading/v3.x-to-v4.x-migration",
            "deploy/upgrading/v2.x-to-v3.x-migration",
          ],
        },
        "deploy/versions",
      ],
    },
    {
      type: "category",
      label: "Features",
      link: { type: "generated-index", slug: "/features" },
      items: [
        "features/dashboard",
        "features/accounts",
        "features/assets",
        {
          type: "category",
          label: "Transactions",
          link: { type: "doc", id: "features/transactions/index" },
          items: [
            "features/transactions/recurring-transactions",
            "features/transactions/automatic-rules",
            "features/transactions/auto-categorization",
          ],
        },
        {
          type: "category",
          label: "Importing Data",
          link: {
            type: "generated-index",
            slug: "/features/importing-data",
          },
          items: [
            "features/importing-data/csv-import",
            {
              type: "category",
              label: "External Providers",
              link: {
                type: "doc",
                id: "features/importing-data/external-providers/index",
              },
              items: [
                "features/importing-data/external-providers/simplefin",
                "features/importing-data/external-providers/lunchflow",
              ],
            },
          ],
        },
        "features/budgets",
        "features/goals",
        "features/trends",
        "features/notifications",
      ],
    },
    {
      type: "category",
      label: "Administration",
      items: ["administration/users", "administration/backups"],
    },
    {
      type: "category",
      label: "Contributing",
      items: ["contributing/translations", "contributing/ai-disclosure"],
    },
  ],
};

export default sidebars;
