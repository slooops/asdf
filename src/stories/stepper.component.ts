import { Component, Input } from "@angular/core";

@Component({
  selector: "asdf-stepper",
  standalone: true,
  template: `
    <ol class="steps" aria-label="Workflow progress">
      @for (step of steps; track $index) {
        <li class="step"
            [class.complete]="$index < activeStep"
            [attr.aria-current]="$index === activeStep ? 'step' : null">
          <span class="marker" aria-hidden="true">{{ $index < activeStep ? '✓' : $index + 1 }}</span>
          <span class="copy">
            <strong>{{ step.label }}</strong>
            @if (step.subCaption) { <span class="caption">{{ step.subCaption }}</span> }
            <span class="status">{{ $index < activeStep ? 'Complete' : $index === activeStep ? 'In progress' : 'Upcoming' }}</span>
          </span>
        </li>
      }
    </ol>
  `,
  styleUrls: ["./stepper.css"],
})
export class StepperComponent {
  @Input() steps: Array<{ label: string; subCaption?: string }> = [];

  /** Zero-based current step; use steps.length for a completed workflow. */
  @Input() activeStep = 0;
}
