import { Component, Input } from "@angular/core";

export interface OrbitValue {
  label: string;
  /** Percentage of the scale, from 0 to 100. */
  value: number;
}

function percent(value: number): number {
  return Number.isFinite(value) ? Math.round(Math.min(100, Math.max(0, value))) : 0;
}

@Component({
  selector: "asdf-orbit-bars",
  standalone: true,
  template: `
    <section class="panel">
      <p class="eyebrow">RELEASE / 01</p>
      <h2>{{ heading }}</h2>
      @if (values.length) {
        <ul [attr.aria-label]="heading">
          @for (item of values; track $index) {
            <li>
              <span class="name">{{ item.label }}</span>
              <span class="amount">{{ scale(item.value) }}%</span>
              <span class="track" aria-hidden="true">
                <span class="fill" [style.inline-size.%]="scale(item.value)"></span>
              </span>
            </li>
          }
        </ul>
      } @else {
        <p class="empty">No progress data yet.</p>
      }
    </section>
  `,
  styles: [`
    :host {display:block;min-inline-size:0;font-family:var(--orbit-font,system-ui)}
    .panel {padding:clamp(1rem,4vw,1.75rem);border-radius:var(--orbit-radius,1.5rem);background:linear-gradient(145deg,var(--orbit-tint,#2c2452),var(--orbit-surface,#1c1b32) 72%);border:1px solid var(--orbit-border,#454264);color:var(--orbit-fg,#fbfaff)}
    .eyebrow, li {font: .6875rem var(--orbit-mono,monospace)}
    .eyebrow {margin:0;color:var(--orbit-emphasis,#efff46);letter-spacing:.12em}
    h2 {margin:.35rem 0 1.2rem;font-size:clamp(1.5rem,5vw,2.4rem);letter-spacing:-.045em}
    ul {display:grid;gap:.85rem;list-style:none;margin:0;padding:0}
    li {display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.32rem .75rem;align-items:center}
    .name {overflow-wrap:anywhere}
    .amount {font-variant-numeric:tabular-nums;color:var(--orbit-emphasis,#efff46)}
    .track {grid-column:1/-1;display:block;height:.5rem;background:var(--orbit-track,#514678);border-radius:.2rem;overflow:hidden}
    .fill {display:block;height:100%;border-radius:inherit;background:var(--orbit-sunset,linear-gradient(90deg,#ff9854,#a47aff))}
    .empty {margin:0;color:var(--orbit-fg,#fbfaff)}
  `],
})
export class OrbitBarsComponent {
  @Input() heading = "Release readiness";
  @Input() values: readonly OrbitValue[] = [];
  readonly scale = percent;
}

@Component({
  selector: "asdf-orbit-goal",
  standalone: true,
  template: `
    <section class="panel">
      <div>
        <p class="eyebrow">TARGET / 02</p>
        <h2>{{ heading }}</h2>
        <p class="value">{{ progress }}<span>%</span></p>
        <p class="detail">{{ progress === 100 ? 'Goal reached' : 'Of target reached' }}</p>
      </div>
      <svg viewBox="0 0 128 128" aria-hidden="true">
        <circle class="track" cx="64" cy="64" r="52" />
        <circle class="fill" cx="64" cy="64" r="52" pathLength="100"
                [attr.stroke-dasharray]="progress + ' 100'"
                [attr.visibility]="progress ? 'visible' : 'hidden'" />
      </svg>
    </section>
  `,
  styles: [`
    :host {display:block;min-inline-size:0;font-family:var(--orbit-font,system-ui)}
    .panel {display:grid;grid-template-columns:minmax(0,1fr) minmax(3.5rem,36%);align-items:center;gap:.65rem;padding:clamp(1rem,4vw,1.75rem);border:1px solid var(--orbit-border,#454264);border-radius:var(--orbit-radius,1.5rem);background:var(--orbit-surface,#1c1b32);color:var(--orbit-fg,#fbfaff)}
    .eyebrow,.detail {font:.6875rem var(--orbit-mono,monospace);margin:0}
    .eyebrow {color:var(--orbit-emphasis,#efff46);letter-spacing:.12em}
    h2 {font-size:clamp(1rem,3vw,1.45rem);margin:.4rem 0;overflow-wrap:anywhere}
    .value {font-size:clamp(2.2rem,7vw,4rem);font-weight:700;line-height:1;letter-spacing:-.07em;margin:.45rem 0;font-variant-numeric:tabular-nums}
    .value span {font-size:.45em;margin-inline-start:.15em}
    .detail {color:var(--orbit-fg-muted,#c9c6e0)}
    svg {width:100%;display:block;transform:rotate(-90deg)}
    circle {fill:none;stroke-width:13}
    .track {stroke:var(--orbit-border,#454264)}
    .fill {stroke:var(--orbit-goal-fill,#efff46);stroke-linecap:round}
  `],
})
export class OrbitGoalComponent {
  @Input() heading = "Daily goal";
  @Input() value = 0;
  get progress(): number { return percent(this.value); }
}
