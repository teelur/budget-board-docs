import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebars: SidebarsConfig = {
  releaseNotes: [
    {
      type: "category",
      label: "v4.0",
      items: ["release-v4.0.0"],
    },
    {
      type: "category",
      label: "v3.9",
      items: [
        "release-v3.9.7",
        "release-v3.9.6",
        "release-v3.9.5",
        "release-v3.9.4",
        "release-v3.9.3",
        "release-v3.9.2",
        "release-v3.9.1",
        "release-v3.9.0",
      ],
    },
    "release-v3.8.0",
    "release-v3.7.0",
    "release-v3.6.0",
    "release-v3.5.0",
    "release-v3.4.0",
    {
      type: "category",
      label: "v3.3",
      items: ["release-v3.3.1", "release-v3.3.0"],
    },
    {
      type: "category",
      label: "v3.2",
      items: [
        "release-v3.2.4",
        "release-v3.2.3",
        "release-v3.2.2",
        "release-v3.2.1",
        "release-v3.2.0",
      ],
    },
    {
      type: "category",
      label: "v3.1",
      items: [
        "release-v3.1.6",
        "release-v3.1.5",
        "release-v3.1.4",
        "release-v3.1.3",
        "release-v3.1.2",
        "release-v3.1.1",
        "release-v3.1.0",
      ],
    },
  ],
};

export default sidebars;
