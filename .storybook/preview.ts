import type { Preview } from "@storybook/angular";
import { setCompodocJson } from "@storybook/addon-docs/angular";
import { OrbitDocsContainer } from "./orbit-docs-container";
import docJson from "../documentation.json";

setCompodocJson(docJson);

const preview: Preview = {
  globalTypes: {
    orbitTheme: {
      description: "Orbit workspace color mode",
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
    options: { storySort: { order: ["Foundations", ["Start Here", "Orbit", "Orbit Library"], "Components", "Compounds"] } },
    docs: { container: OrbitDocsContainer },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
