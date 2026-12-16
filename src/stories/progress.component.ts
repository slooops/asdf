import { CommonModule } from "@angular/common";
import { Component, Input } from "@angular/core";

@Component({
  selector: "asdf-progress",
  standalone: true,
  imports: [CommonModule],
  styleUrls: ["./progress.component.css"],
  template: `
    <div
      class="asdf-progress"
      role="progressbar"
      [attr.aria-label]="error ? 'Progress interrupted' : 'Progress'"
      [attr.aria-valuenow]="indeterminate ? null : normalizedProgress"
      [ngClass]="{
        'asdf-progress--indeterminate': indeterminate,
        'asdf-progress--error': error
      }"
    >
      <div
        class="asdf-progress-bar"
        [style.width.%]="indeterminate ? null : normalizedProgress"
        [style.backgroundColor]="error ? null : color"
      ></div>
    </div>
  `,
})
export class ProgressComponent {
  @Input() progress: number = 0;
  @Input() indeterminate: boolean = false;
  @Input() error: boolean = false;
  @Input() color: string = "";
  get normalizedProgress(): number {
    return Number.isFinite(this.progress) ? Math.min(100, Math.max(0, this.progress)) : 0;
  }
}
