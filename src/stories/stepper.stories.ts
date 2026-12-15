import type { Meta, StoryObj } from "@storybook/angular";
import { expect, within } from "@storybook/test";
import { StepperComponent } from "./stepper.component";

const meta = {
  title: "Components/Stepper",
  component: StepperComponent,
  tags: ["autodocs"],
  args: {
    steps: [
      { label: "Receive invoice", subCaption: "Payload validated" },
      { label: "Review account distributions", subCaption: "Two items need attention" },
      { label: "Publish to ledger" },
    ],
    activeStep: 1,
  },
} satisfies Meta<StepperComponent>;

export default meta;
type Story = StoryObj<StepperComponent>;

export const InProgress: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const steps = canvas.getAllByRole("listitem");
    await expect(steps[0]).toHaveTextContent("Complete");
    await expect(steps[1]).toHaveAttribute("aria-current", "step");
    await expect(steps[2]).toHaveTextContent("Upcoming");
  },
};

export const Completed: Story = { args: { activeStep: 3 } };
export const NarrowLayout: Story = {
  decorators: [(story) => ({
    ...story(),
    template: '<div style="max-width: 320px"><asdf-stepper [steps]="steps" [activeStep]="activeStep"></asdf-stepper></div>',
  })],
};
