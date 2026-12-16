import { moduleMetadata, type Meta, type StoryObj } from "@storybook/angular";
import {
  OrbitCapsuleComponent, OrbitPulseComponent, OrbitRampComponent, OrbitRouteComponent, OrbitTickScaleComponent,
} from "./orbit-instruments.component";

const meta: Meta = {
  title: "Compounds/Orbit Instruments",
  // Keep shared story URLs working without adding a second sidebar entry.
  tags: ["!dev", "!autodocs"],
  decorators: [moduleMetadata({
    imports: [OrbitRampComponent, OrbitTickScaleComponent, OrbitCapsuleComponent, OrbitRouteComponent, OrbitPulseComponent],
  })],
  parameters: { layout: "fullscreen" },
};
export default meta;
type Story = StoryObj;

const text = { control: "text" } as const;
const count = { control: { type: "number", min: 0, step: 1 } } as const;
const percent = { control: { type: "range", min: 0, max: 100, step: 1 } } as const;
const metrics = { control: "object", description: "A list of short label and value pairs." } as const;

const demo = (markup: string) =>
  '<div class="orbit-demo"><div style="max-inline-size:43rem;margin-inline:auto">' + markup + '</div></div>';

export const DeliveryRamp: Story = {
  argTypes: { heading: text, unit: text, points: { control: "object", description: "Edit the cycle labels and values. Set planned to true to show a target bar." } },
  args: {
    heading: "Delivery ramp", unit: "patterns shipped",
    points: [{ label: "A", value: 4 }, { label: "B", value: 9 }, { label: "C", value: 13 }, { label: "D", value: 18 }, { label: "E", value: 23, planned: true }],
  },
  render: (args) => ({
    props: args, template: demo('<asdf-orbit-ramp [heading]="heading" [unit]="unit" [points]="points"></asdf-orbit-ramp>'),
  }),
};

export const SignalCapacity: Story = {
  argTypes: { heading: text, unit: text, value: count, max: count, metrics },
  args: {
    heading: "Preview traffic", unit: "events", value: 1840, max: 2400,
    metrics: [{ label: "Previews", value: "12" }, { label: "Regions", value: "3" }],
  },
  render: (args) => ({
    props: args, template: demo('<asdf-orbit-tick-scale [heading]="heading" [unit]="unit" [value]="value" [max]="max" [metrics]="metrics"></asdf-orbit-tick-scale>'),
  }),
};

export const CoverageCapsule: Story = {
  argTypes: { heading: text, description: text, value: percent, metrics },
  args: {
    heading: "Library coverage", description: "Patterns documented", value: 82,
    metrics: [{ label: "Stories", value: "38" }, { label: "Patterns", value: "18" }],
  },
  render: (args) => ({
    props: args, template: demo('<asdf-orbit-capsule [heading]="heading" [value]="value" [description]="description" [metrics]="metrics"></asdf-orbit-capsule>'),
  }),
};

export const ReviewRoute: Story = {
  argTypes: { heading: text, unit: text, value: count, target: count },
  args: { heading: "Review route", unit: "checks", value: 6, target: 10 },
  render: (args) => ({
    props: args, template: demo('<asdf-orbit-route [heading]="heading" [unit]="unit" [value]="value" [target]="target"></asdf-orbit-route>'),
  }),
};

export const FeedbackPulse: Story = {
  argTypes: { heading: text, caption: text, value: percent },
  args: { heading: "Feedback pulse", caption: "Reviewers responded", value: 74 },
  render: (args) => ({
    props: args, template: demo('<asdf-orbit-pulse [heading]="heading" [caption]="caption" [value]="value"></asdf-orbit-pulse>'),
  }),
};

export const EmptyAndComplete: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({ template: demo(`
    <div class="orbit-stack">
      <asdf-orbit-ramp></asdf-orbit-ramp>
      <asdf-orbit-tick-scale></asdf-orbit-tick-scale>
      <asdf-orbit-capsule></asdf-orbit-capsule>
      <asdf-orbit-route [value]="12" [target]="10"></asdf-orbit-route>
      <asdf-orbit-pulse [value]="100"></asdf-orbit-pulse>
    </div>
  `) }),
};
