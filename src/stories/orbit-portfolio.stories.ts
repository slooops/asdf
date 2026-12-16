import { moduleMetadata, type Meta, type StoryObj } from "@storybook/angular";
import { OrbitPortfolioComponent } from "./orbit-portfolio.component";

const meta: Meta = {
  title: "Foundations/Start Here",
  tags: ["!autodocs"],
  decorators: [moduleMetadata({ imports: [OrbitPortfolioComponent] })],
  parameters: { layout: "fullscreen", options: { showPanel: false } },
};

export default meta;

export const Orbit: StoryObj = {
  render: (_args, { globals }) => ({
    props: { mode: globals["orbitTheme"] === "light" ? "light" : "dark" },
    template: '<asdf-orbit-portfolio [mode]="mode"></asdf-orbit-portfolio>',
  }),
};
