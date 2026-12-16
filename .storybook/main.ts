import type { StorybookConfig } from "@storybook/angular";
const isProduction = process.env.NODE_ENV === "production";
const orbitManagerHead = `
  <link rel="stylesheet" href="./orbit/tokens.css">
  <style>
    /* Storybook 8 hardcodes white for selected sidebar rows. */
    [data-item-id][data-selected="true"],
    [data-item-id][data-selected="true"] a,
    [data-item-id][data-selected="true"] svg {
      color: var(--orbit-night, #100f22);
    }
  </style>
`;

const config: StorybookConfig = {
  // Updated to match your file structure
  stories: ["../src/stories/**/*.stories.ts"],

  addons: [
    "@storybook/addon-onboarding",
    "@storybook/addon-links",
    "@storybook/addon-essentials",
    "@chromatic-com/storybook",
    "@storybook/addon-interactions",
  ],

  framework: {
    name: "@storybook/angular",
    options: {},
  },

  staticDirs: ["../public"],

  // Keep local Storybook working
  managerHead: (head) =>
    isProduction
      ? `
        ${head}
        <base href="/asdf/">
        ${orbitManagerHead}
      `
      : `${head}\n${orbitManagerHead}`,

  docs: {
    autodocs: true
  }
};
export default config;
