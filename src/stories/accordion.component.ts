import { CommonModule } from "@angular/common";
import { Component, EventEmitter, Input, Output } from "@angular/core";

let nextPanelId = 0;

@Component({
  selector: "asdf-accordion",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="asdf-accordion" [class.borderless]="borderless">
      <button
        class="asdf-accordion-header"
        type="button"
        [attr.aria-expanded]="open"
        [attr.aria-controls]="panelId"
        (click)="toggleAccordion()"
      >
        {{ title }}
        <i
          class="asdf-icon {{
            open ? 'asdf-icon-caret-down' : 'asdf-icon-caret-right'
          }}"
        ></i>
      </button>

      <div class="asdf-accordion-wrapper" [class.open]="open" [id]="panelId" [hidden]="!open">
        <div class="asdf-accordion-content">
          <ng-content></ng-content>

          <!-- Optional placeholder -->
          <div
            *ngIf="showPlaceholder"
            class="placeholder-well"
            (mousemove)="updateCoords($event)"
          ></div>
        </div>
      </div>
    </div>
  `,
  styleUrls: ["./accordion.component.scss"],
})
export class AccordionComponent {
  readonly panelId = `asdf-accordion-panel-${++nextPanelId}`;
  @Input() title: string = "Accordion Title";
  @Input() open: boolean = false;
  @Input() borderless: boolean = false;
  @Input() showPlaceholder: boolean = true;

  @Output() openChange = new EventEmitter<boolean>();

  toggleAccordion() {
    this.open = !this.open;
    this.openChange.emit(this.open);
  }
  updateCoords(event: MouseEvent) {
    const target = event.target as HTMLElement;
    target.style.setProperty("--x", `${event.offsetX}px`);
    target.style.setProperty("--y", `${event.offsetY}px`);
  }
}
