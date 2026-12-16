import { type Meta, type StoryObj } from "@storybook/angular";
import { OrbitRouteComponent } from "./orbit-instruments.component";
import { count, instrumentDecorators, instrumentParameters, text } from "./orbit-instrument-story";

const meta = {
  title: "Compounds/Review Route",
  component: OrbitRouteComponent,
  decorators: instrumentDecorators,
  parameters: instrumentParameters,
  argTypes: { heading: text, unit: text, value: count, target: count },
} satisfies Meta<OrbitRouteComponent>;

export default meta;
type Story = StoryObj<OrbitRouteComponent>;

export const Playground: Story = {
  args: { heading: "Review route", unit: "checks", value: 6, target: 10 },
};

export const NotStarted: Story = {
  args: { ...Playground.args, value: 0 },
};

export const OverTarget: Story = {
  args: { ...Playground.args, value: 12 },
};
