import { moduleMetadata, type Meta, type StoryObj } from "@storybook/angular";
import { OrbitBarsComponent, OrbitGoalComponent, type OrbitValue } from "./orbit-charts.component";
import { StepperComponent } from "./stepper.component";

const week: OrbitValue[] = [
  { label: "Sun", value: 22 }, { label: "Mon", value: 36 },
  { label: "Tue", value: 58 }, { label: "Wed", value: 82 },
  { label: "Thu", value: 68 }, { label: "Fri", value: 95 },
  { label: "Sat", value: 76 },
];

const meta: Meta = {
  title: "Foundations/Orbit",
  decorators: [moduleMetadata({ imports: [OrbitBarsComponent, OrbitGoalComponent, StepperComponent] })],
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj;

export const Dashboard: Story = {
  render: () => ({
    props: {
      week,
      steps: [
        { label: "Collect signals", subCaption: "Baseline captured" },
        { label: "Review activity", subCaption: "This week's trend" },
        { label: "Set next target" },
      ],
    },
    template: `
      <main class="orbit-showcase">
        <header class="orbit-hero">
          <p class="orbit-kicker">ASDF / DESIGN STUDY 01</p>
          <h1>orbit<span>.</span></h1>
          <p>Activity, goals, and what comes next.</p>
          <div class="orbit-swatches" aria-label="Orbit palette: electric blue, acid lime, and sunset gradient">
            <span></span><span></span><span></span>
          </div>
        </header>
        <div class="orbit-grid">
          <asdf-orbit-bars [values]="week"></asdf-orbit-bars>
          <asdf-orbit-goal [value]="76"></asdf-orbit-goal>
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

export const WeeklyBars: Story = {
  args: { values: week },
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
