import { provideRouter } from "@angular/router";
import { applicationConfig, moduleMetadata, type Meta, type StoryObj } from "@storybook/angular";
import { OrbitBarsComponent, OrbitGoalComponent, type OrbitValue } from "./orbit-charts.component";
import { StepperComponent } from "./stepper.component";

import { ButtonComponent } from "./button.component";
import { InputComponent } from "./input.component";
import { CardComponent } from "./card.component";
import { ToggleComponent } from "./toggle.component";
import { BadgeComponent } from "./badge.component";

const readiness: OrbitValue[] = [
  { label: "Design tokens", value: 100 },
  { label: "Core controls", value: 74 },
  { label: "Accessibility review", value: 48 },
  { label: "Documentation", value: 31 },
];

const meta: Meta = {
  title: "Foundations/Orbit",
  decorators: [applicationConfig({ providers: [provideRouter([])] }), moduleMetadata({ imports: [OrbitBarsComponent, OrbitGoalComponent, StepperComponent, ButtonComponent, InputComponent, CardComponent, ToggleComponent, BadgeComponent] })],
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj;

export const Dashboard: Story = {
  render: () => ({
    props: {
      readiness,
      steps: [
        { label: "Collect signals", subCaption: "Baseline captured" },
        { label: "Review readiness", subCaption: "Progress by workstream" },
        { label: "Set next target" },
      ],
    },
    template: `
      <main class="orbit-showcase">
        <header class="orbit-hero">
          <p class="orbit-kicker">ASDF / DESIGN STUDY 01</p>
          <h1>orbit<span>.</span></h1>
          <p>Release signals for a design system in motion.</p>
          <div class="orbit-swatches" aria-label="Orbit palette: electric blue, acid lime, and sunset gradient">
            <span></span><span></span><span></span>
          </div>
        </header>
        <div class="orbit-grid">
          <asdf-orbit-bars [values]="readiness"></asdf-orbit-bars>
          <asdf-orbit-goal heading="Review coverage" [value]="76"></asdf-orbit-goal>
        </div>
        <section class="orbit-workflow">
          <p class="orbit-kicker">WORKFLOW / 03</p>
          <h2>Next steps</h2>
          <asdf-stepper [steps]="steps" [activeStep]="1"></asdf-stepper>
        </section>
      </main>
    `,
  }),
};

export const ReleaseReadiness: Story = {
  args: { values: readiness },
  render: (args) => ({ props: args, template: '<div class="orbit-demo"><asdf-orbit-bars [values]="values"></asdf-orbit-bars></div>' }),
};

export const GoalRing: Story = {
  args: { value: 76 },
  render: (args) => ({ props: args, template: '<div class="orbit-demo"><asdf-orbit-goal [value]="value"></asdf-orbit-goal></div>' }),
};

export const EmptyAndComplete: Story = {
  render: () => ({
    template: '<div class="orbit-demo orbit-grid"><asdf-orbit-bars></asdf-orbit-bars><asdf-orbit-goal [value]="100"></asdf-orbit-goal></div>',
  }),
};

export const ComponentSet: Story = {
  render: () => ({
    template: `
      <main class="orbit-showcase">
        <header class="orbit-hero">
          <p class="orbit-kicker">ASDF / COMPONENT SET 02</p>
          <h1>orbit<span>.</span></h1>
          <p>Five components for a release workspace.</p>
        </header>
        <div class="orbit-grid orbit-component-set">
          <asdf-card title="Release settings" subtitle="Set up the next preview." [showPlaceholder]="false">
            <div class="orbit-stack">
              <asdf-input label="Release name" value="Orbit preview"></asdf-input>
              <asdf-input label="Deployment URL" value="Generated after build" [disabled]="true"></asdf-input>
              <asdf-toggle label="Email me when the preview is ready" [checked]="true"></asdf-toggle>
              <div class="orbit-row">
                <asdf-button label="Create preview" [primary]="true"></asdf-button>
                <asdf-button label="Cancel" [tertiary]="true"></asdf-button>
              </div>
            </div>
          </asdf-card>
          <asdf-card title="Release status" subtitle="Status labels stay readable without color." [showPlaceholder]="false">
            <div class="orbit-row">
              <asdf-badge label="Ready" type="success"></asdf-badge>
              <asdf-badge label="Needs review" type="warning"></asdf-badge>
              <asdf-badge label="Build failed" type="error"></asdf-badge>
              <asdf-badge label="Queued" type="neutral"></asdf-badge>
            </div>
          </asdf-card>
        </div>
      </main>
    `,
  }),
};
