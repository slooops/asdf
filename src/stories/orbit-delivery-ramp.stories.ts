import { type Meta, type StoryObj } from "@storybook/angular";
import { OrbitRampComponent, type OrbitRampPoint } from "./orbit-instruments.component";
import { instrumentDecorators, instrumentParameters, text } from "./orbit-instrument-story";

const points: readonly OrbitRampPoint[] = [
  { label: "Alpha", value: 4 }, { label: "Band", value: 9 }, { label: "Loop", value: 13 },
  { label: "Arc", value: 18 }, { label: "Orbit", value: 23, planned: true },
];

const meta = {
  title: "Compounds/Delivery Ramp",
  component: OrbitRampComponent,
  decorators: instrumentDecorators,
  parameters: instrumentParameters,
  argTypes: {
    heading: text, unit: text,
    points: { control: "object", description: "Edit cycle labels and values. A planned point shows as a target bar." },
  },
} satisfies Meta<OrbitRampComponent>;

export default meta;
type Story = StoryObj<OrbitRampComponent>;

export const Playground: Story = {
  args: { heading: "Delivery ramp", unit: "patterns shipped", points },
};

export const AllDelivered: Story = {
  args: { ...Playground.args, points: points.map((point) => ({ ...point, planned: false })) },
};

export const NoData: Story = {
  args: { ...Playground.args, points: [] },
};
