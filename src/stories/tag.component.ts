import { CommonModule } from "@angular/common";
import { Component, Input, Output, EventEmitter } from "@angular/core";

@Component({
  selector: "asdf-tag",
  standalone: true,
  imports: [CommonModule],
  styleUrls: ["./tag.component.css"],
  template: `
    <span
      [ngClass]="['asdf-tag', 'asdf-tag--' + size]"
      [ngStyle]="{
        'background-color': color,
        color: textColor
      }"
    >
      {{ label }}
      <button
        *ngIf="removable"
        type="button"
        class="asdf-tag-remove"
        [attr.aria-label]="'Remove ' + label"
        (click)="onRemove.emit()"
      >
        ✖
      </button>
    </span>
  `,
})
export class TagComponent {
  @Input() label: string = "Tag";
  @Input() color: string = "#d9caff";
  @Input() size: "small" | "medium" | "large" = "medium";
  @Input() removable: boolean = false;

  @Output() onRemove = new EventEmitter<void>();

  get textColor(): string {
    const rgb = this.hexToRgb(this.color);
    if (!rgb) return "#373c42"; // fallback to dark grey

    const linear = (channel: number) => {
      const c = channel / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    };
    const luminance = 0.2126 * linear(rgb.r) + 0.7152 * linear(rgb.g) + 0.0722 * linear(rgb.b);
    return luminance < 0.179 ? "#ffffff" : "#000000";
  }

  hexToRgb(hex: string): { r: number; g: number; b: number } | null {
    const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
    hex = hex.replace(shorthandRegex, (_, r, g, b) => r + r + g + g + b + b);

    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16),
        }
      : null;
  }
}
