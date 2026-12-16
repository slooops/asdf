import { type Meta, type StoryObj } from "@storybook/angular";
import { OrbitCapsuleComponent } from "./orbit-instruments.component";
import { instrumentDecorators, instrumentParameters, metricsControl, percent, text } from "./orbit-instrument-story";

const meta = {
  title: "Compounds/Coverage Capsule",
  component: OrbitCapsuleComponent,
  decorators: instrumentDecorators,
  parameters: instrumentParameters,
  argTypes: { heading: text, description: text, value: percent, metrics: metricsControl },
} satisfies Meta<OrbitCapsuleComponent>;

export default meta;
type Story = StoryObj<OrbitCapsuleComponent>;

export const Playground: Story = {
  args: {
    heading: "Library coverage", description: "Patterns documented", value: 82,
    metrics: [{ label: "Stories", value: "38" }, { label: "Patterns", value: "18 / 22" }],
  },
};

export const NotStarted: Story = {
  args: {
    ...Playground.args, value: 0,
    metrics: [{ label: "Stories", value: "0" }, { label: "Patterns", value: "0 / 22" }],
  },
};

export const Complete: Story = {
  args: {
    ...Playground.args, value: 100,
    metrics: [{ label: "Stories", value: "46" }, { label: "Patterns", value: "22 / 22" }],
  },
};
