import type { Preview } from "@storybook/angular";
import { setCompodocJson } from "@storybook/addon-docs/angular";
import { create } from "@storybook/theming/create";
import docJson from "../documentation.json";

setCompodocJson(docJson);

const preview: Preview = {
  globalTypes: {
    orbitTheme: {
      description: "Orbit component color mode",
      toolbar: {
        title: "Color mode",
        icon: "contrast",
        items: [
          { value: "dark", title: "Orbit Dark" },
          { value: "light", title: "Orbit Light" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { orbitTheme: "dark" },
  decorators: [
    (story, { globals }) => {
      document.documentElement.dataset["orbitTheme"] = globals["orbitTheme"] === "light" ? "light" : "dark";
      return story();
    },
  ],
  parameters: {
    docs: { theme: create({ base: "light", fontBase: '"Space Grotesk", system-ui, sans-serif', fontCode: '"Space Mono", ui-monospace, monospace' }) },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
