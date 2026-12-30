const config = {
  title: "LeadFlow Documentation",
  tagline: "Guides for LeadFlow, LeadFlow Core and LeadFlow Pro",
  url: "https://docs.leadflow.efeme.ng",
  baseUrl: "/",
  onBrokenLinks: "throw",
  onBrokenMarkdownLinks: "warn",
  organizationName: "efemenoserime",
  projectName: "leadflow-docs",
  presets: [
    [
      "classic",
      {
        docs: {
          routeBasePath: "/",
          sidebarPath: require.resolve("./sidebars.js"),
        },
        blog: false,
        theme: {
          customCss: require.resolve("./src/css/custom.css"),
        },
      },
    ],
  ],
};

module.exports = config;
