import { type Meta, type StoryObj } from "@storybook/angular";
import { OrbitTickScaleComponent } from "./orbit-instruments.component";
import { count, instrumentDecorators, instrumentParameters, metricsControl, text } from "./orbit-instrument-story";

const meta = {
  title: "Compounds/Signal Capacity",
  component: OrbitTickScaleComponent,
  decorators: instrumentDecorators,
  parameters: instrumentParameters,
  argTypes: { heading: text, unit: text, value: count, max: count, metrics: metricsControl },
} satisfies Meta<OrbitTickScaleComponent>;

export default meta;
type Story = StoryObj<OrbitTickScaleComponent>;

export const Playground: Story = {
  args: {
    heading: "Preview traffic", unit: "events", value: 1840, max: 2400,
    metrics: [{ label: "Previews", value: "12" }, { label: "Regions", value: "3" }],
  },
};

export const AtCapacity: Story = {
  args: { ...Playground.args, value: 2400 },
};

export const CapacityNotSet: Story = {
  args: { ...Playground.args, max: 0 },
};
