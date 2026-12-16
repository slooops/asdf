import { type Meta, type StoryObj } from "@storybook/angular";
import { OrbitPulseComponent } from "./orbit-instruments.component";
import { instrumentDecorators, instrumentParameters, percent, text } from "./orbit-instrument-story";

const meta = {
  title: "Compounds/Feedback Pulse",
  component: OrbitPulseComponent,
  decorators: instrumentDecorators,
  parameters: instrumentParameters,
  argTypes: { heading: text, caption: text, value: percent },
} satisfies Meta<OrbitPulseComponent>;

export default meta;
type Story = StoryObj<OrbitPulseComponent>;

export const Playground: Story = {
  args: { heading: "Feedback pulse", caption: "Reviewers responded", value: 74 },
};

export const NoResponses: Story = {
  args: { ...Playground.args, value: 0 },
};

export const AllResponded: Story = {
  args: { ...Playground.args, value: 100 },
};
