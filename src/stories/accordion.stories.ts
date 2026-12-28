import { argsToTemplate, type Meta, type StoryObj } from "@storybook/angular";
import { expect, fn, userEvent, within } from "@storybook/test";
import { AccordionComponent } from "./accordion.component";

const meta: Meta<AccordionComponent> = {
  title: "Components/Accordion",
  component: AccordionComponent,
  tags: ["autodocs"],
  argTypes: {
    title: { control: "text" },
    open: { control: "boolean" },
    borderless: { control: "boolean" },
    showPlaceholder: { control: "boolean" },
  },
  args: {
    title: "Accordion Title",
    open: true,
    borderless: false,
    showPlaceholder: true,
  },
};

export default meta;
type Story = StoryObj<AccordionComponent>;

export const Default: Story = {
  render: (args) => ({
    props: args,
    template: `
      <asdf-accordion
        [title]="title"
        [open]="open"
        [borderless]="borderless"
        [showPlaceholder]="showPlaceholder"
      >
      </asdf-accordion>
    `,
  }),
};

export const Closed: Story = {
  args: {
    open: false,
    showPlaceholder: true,
    title: "This Accordion is Closed",
  },
};

export const NoPlaceholder: Story = {
  args: {
    open: true,
    showPlaceholder: false,
    title: "No Placeholder",
  },
};

export const Borderless: Story = {
  args: {
    open: true,
    borderless: true,
    title: "Be free! Go Borderless!",
  },
};

export const KeyboardDisclosure: Story = {
  args: {
    title: "How do I review an invoice?",
    open: false,
    showPlaceholder: false,
    openChange: fn(),
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="max-inline-size: 320px">
        <asdf-accordion ${argsToTemplate(args)}>
          <p>Check the billing details before approving.</p>
          <a href="#review-checklist">Review checklist</a>
        </asdf-accordion>
      </div>
    `,
  }),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: "How do I review an invoice?" });
    const panelId = button.getAttribute("aria-controls");
    const panel = canvasElement.ownerDocument.getElementById(panelId ?? "");
    const link = canvas.getByText("Review checklist");

    await expect(panel).not.toBeNull();
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(link).not.toBeVisible();

    button.focus();
    await userEvent.keyboard("{Enter}");
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await expect(link).toBeVisible();
    await expect(args.openChange).toHaveBeenNthCalledWith(1, true);
    await userEvent.tab();
    await expect(link).toHaveFocus();

    await userEvent.tab({ shift: true });
    await userEvent.keyboard(" ");
    await expect(button).toHaveFocus();
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(link).not.toBeVisible();
    await expect(args.openChange).toHaveBeenNthCalledWith(2, false);
  },
};
