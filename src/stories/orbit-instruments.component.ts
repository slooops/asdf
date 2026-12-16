import { DecimalPipe } from "@angular/common";
import { Component, Input } from "@angular/core";

export interface OrbitRampPoint {
  label: string;
  value: number;
  planned?: boolean;
}

export interface OrbitMetric {
  label: string;
  value: string;
}

function nonnegative(value: number): number {
  return Number.isFinite(value) ? Math.max(0, value) : 0;
}

function ratio(value: number, target: number): number {
  return target > 0 && Number.isFinite(target) ? Math.min(1, nonnegative(value) / target) : 0;
}

let nextChartId = 0;

const panel = `
  :host { display:block; min-inline-size:0; font-family:var(--orbit-font,system-ui); color:var(--orbit-fg,#fbfaff); }
  .instrument { box-sizing:border-box; display:grid; align-content:start; gap:.8rem; block-size:100%; min-inline-size:0;
    padding:clamp(1rem,3vw,1.65rem); border:1px solid var(--orbit-border,#454264);
    border-radius:var(--orbit-radius,1.5rem); background:var(--orbit-surface,#1c1b32); }
  h3,.label,.reading,p,dl,dd {margin:0;overflow-wrap:anywhere}
  h3,.label,dt {font:400 .72rem/1.45 var(--orbit-mono,monospace); letter-spacing:.075em; color:var(--orbit-fg-muted,#c9c6e0)}
  h3 {text-transform:uppercase}
  .label {color:var(--orbit-emphasis,#efff46)}
  .reading {font-size:clamp(1.8rem,5vw,3.7rem);line-height:1;letter-spacing:-.075em;font-weight:700;font-variant-numeric:tabular-nums}
  .reading small {font-size:.42em;letter-spacing:0}
  .metrics {display:flex;flex-wrap:wrap;gap:.6rem 1.2rem}
  .metrics dd {font-weight:700}
  .track {background:var(--orbit-track,#514678);border-radius:999px;overflow:hidden}
  .fill {display:block;background:var(--orbit-instrument-beam,linear-gradient(90deg,#796aff,#3824ed));border-radius:inherit}
`;

@Component({
  selector: "asdf-orbit-ramp",
  standalone: true,
  imports: [DecimalPipe],
  template: `
    <section class="instrument">
      <h3>{{ heading }}</h3>
      <p class="reading">{{ total | number }} <small>{{ unit }}</small></p>
      @if (points.length) {
        <ul class="ramp" aria-label="Delivery by cycle">
          @for (point of points; track $index) {
            <li>
              <svg class="bar" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none"
                [style.--hue]="color($index)">
                <defs>
                  <linearGradient [id]="rampId + '-' + $index" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" class="bar-top"/>
                    <stop offset="100%" class="bar-base"/>
                  </linearGradient>
                </defs>
                <path [attr.d]="shape(point.value)" [class.planned]="point.planned"
                  [attr.fill]="'url(#' + rampId + '-' + $index + ')'" />
              </svg>
              <span class="label">{{ point.label }}</span>
              <span class="amount">{{ display(point.value) | number }}{{ point.planned ? ' target' : '' }}</span>
            </li>
          }
        </ul>
      } @else {
        <p>No cycles yet.</p>
      }
    </section>
  `,
  styles: [panel, `
    .ramp {display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,3rem),1fr));gap:.6rem;list-style:none;padding:0;margin:.4rem 0 0}
    li {min-inline-size:0;display:grid;gap:.28rem;text-align:center;align-content:start;overflow-wrap:anywhere}
    .bar {display:block;width:100%;height:6.25rem;overflow:visible}
    .bar-top {stop-color:var(--hue)}
    .bar-base {stop-color:color-mix(in srgb,var(--hue),#3824ed 27%)}
    .planned {fill:var(--orbit-track,#514678)}
    .amount {font-size:.75rem;color:var(--orbit-fg-muted,#c9c6e0)}
  `],
})
export class OrbitRampComponent {
  @Input() heading = "Delivery ramp";
  @Input() unit = "shipped";
  @Input() points: readonly OrbitRampPoint[] = [];
  protected readonly display = nonnegative;
  protected get total() { return this.points.reduce((total, point) => total + (point.planned ? 0 : nonnegative(point.value)), 0); }
  protected readonly rampId = 'orbit-ramp-' + nextChartId++;
  protected shape(value: number): string {
    const max = this.points.reduce((highest, point) => Math.max(highest, nonnegative(point.value)), 0);
    const height = 100 * ratio(value, max);
    if (!height) return '';
    const top = 100 - height;
    const left = top + .4 * height;
    const r = Math.min(7, height * .18);
    const slope = .4 * height / 100;
    return `M0 ${left + r} Q0 ${left} 8 ${left - 8 * slope} L92 ${top + 8 * slope}
      Q100 ${top} 100 ${top + r} V${100 - r} Q100 100 92 100 H8
      Q0 100 0 ${100 - r} Z`;
  }
  protected color(index: number): string {
    const palette = ["#ff9854", "#ff6b79", "#ed59a7", "#a47aff", "#3357ff"];
    return palette[Math.min(index, palette.length - 1)];
  }
}

@Component({
  selector: "asdf-orbit-tick-scale",
  standalone: true,
  imports: [DecimalPipe],
  template: `
    <section class="instrument">
      <h3>{{ heading }}</h3>
      <div class="top">
        <p class="reading">{{ amount | number }} <small>{{ unit }}</small></p>
        @if (metrics.length) {
          <dl class="metrics">
            @for (metric of metrics; track $index) {
              <div><dt>{{ metric.label }}</dt><dd>{{ metric.value }}</dd></div>
            }
          </dl>
        }
      </div>
      @if (limit > 0) {
        <div class="axis" aria-hidden="true"><span>0</span><span>{{ limit / 2 | number }}</span><span>{{ limit | number }}</span></div>
        <div class="ticks" aria-hidden="true" [style.--position.%]="progress"><i></i></div>
        <p class="label">{{ progress | number:'1.0-0' }}% of {{ limit | number }} capacity</p>
      } @else {
        <p class="label">No capacity set</p>
      }
    </section>
  `,
  styles: [panel, `
    .top {display:flex;align-items:end;justify-content:space-between;flex-wrap:wrap;gap:1rem}
    .axis {display:flex;justify-content:space-between;gap:.3rem;font:.7rem var(--orbit-mono,monospace);color:var(--orbit-fg-muted,#c9c6e0)}
    .ticks,.ticks i {background:repeating-linear-gradient(90deg,var(--tick-color) 0 2px,transparent 2px 100%);background-size:calc(100% / 54) 100%}
    .ticks {position:relative;height:3rem;--tick-color:var(--orbit-track,#514678)}
    .ticks i {position:absolute;inset:0;clip-path:inset(0 calc(100% - var(--position)) 0 0);--tick-color:var(--orbit-emphasis,#efff46)}
  `],
})
export class OrbitTickScaleComponent {
  @Input() heading = "Signal capacity";
  @Input() unit = "events";
  @Input() value = 0;
  @Input() max = 0;
  @Input() metrics: readonly OrbitMetric[] = [];
  protected get amount() { return nonnegative(this.value); }
  protected get limit() { return nonnegative(this.max); }
  protected get progress() { return 100 * ratio(this.value, this.max); }
}

@Component({
  selector: "asdf-orbit-capsule",
  standalone: true,
  imports: [DecimalPipe],
  template: `
    <section class="instrument">
      <h3>{{ heading }}</h3>
      <div class="track" aria-hidden="true"><span class="fill" [style.inline-size.%]="progress"></span></div>
      <p class="reading">{{ progress | number:'1.0-0' }}<small>%</small></p>
      <p class="label">{{ description }}</p>
      <dl class="metrics">
        @for (metric of metrics; track $index) {
          <div><dt>{{ metric.label }}</dt><dd>{{ metric.value }}</dd></div>
        }
      </dl>
    </section>
  `,
  styles: [panel, `.instrument {background:linear-gradient(145deg,var(--orbit-tint,#342956),var(--orbit-surface,#1c1b32) 75%)} .track {height:1.65rem}.fill {height:100%}`],
})
export class OrbitCapsuleComponent {
  @Input() heading = "Library coverage";
  @Input() description = "Of the target reached";
  @Input() value = 0;
  @Input() metrics: readonly OrbitMetric[] = [];
  protected get progress() { return 100 * ratio(this.value, 100); }
}

@Component({
  selector: "asdf-orbit-route",
  standalone: true,
  imports: [DecimalPipe],
  template: `
    <section class="instrument">
      <h3>{{ heading }}</h3>
      <div class="route">
        <div>
          <p class="reading">{{ amount | number }} <small>{{ unit }}</small></p>
          <svg viewBox="0 0 112 78" class="route-mark" aria-hidden="true">
            <circle cx="15" cy="15" r="7"/><circle cx="95" cy="62" r="7"/>
            <path d="M31 15h38a12 12 0 0 1 0 24H43a12 12 0 0 0 0 24h35"/>
          </svg>
          <p class="label">{{ progress | number:'1.0-0' }}% complete</p>
        </div>
        <div class="track" aria-hidden="true"><span class="fill" [style.block-size.%]="progress"></span></div>
      </div>
    </section>
  `,
  styles: [panel, `
    .route {display:grid;grid-template-columns:minmax(0,1fr) .95rem;gap:.65rem}
    .track {display:flex;align-items:end}
    .fill {inline-size:100%;background:var(--orbit-instrument-vertical,linear-gradient(0deg,#796aff,#3824ed))}
    .route-mark {display:block;width:min(5rem,100%);margin:.65rem 0;color:var(--orbit-emphasis,#efff46)}
    .route-mark circle {fill:currentColor}.route-mark path {fill:none;stroke:currentColor;stroke-width:5;stroke-linecap:round}
  `],
})
export class OrbitRouteComponent {
  @Input() heading = "Review route";
  @Input() unit = "checks";
  @Input() value = 0;
  @Input() target = 0;
  protected get amount() { return nonnegative(this.value); }
  protected get progress() { return 100 * ratio(this.value, this.target); }
}

@Component({
  selector: "asdf-orbit-pulse",
  standalone: true,
  imports: [DecimalPipe],
  template: `
    <section class="instrument">
      <h3>{{ heading }}</h3>
      <p class="reading">{{ progress | number:'1.0-0' }}<small>%</small></p>
      <div class="pulse">
        <p class="label">{{ caption }}</p>
        <svg class="dial" viewBox="0 0 100 100" aria-hidden="true">
          <defs>
            <linearGradient [id]="dialId" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" class="dial-start"/>
              <stop offset="80%" class="dial-end"/>
            </linearGradient>
          </defs>
          <circle class="dial-track" cx="50" cy="50" r="41"/>
          @if (progress > 0) {
            <circle class="dial-fill" cx="50" cy="50" r="41" pathLength="100"
              [attr.stroke]="'url(#' + dialId + ')'"
              [attr.stroke-dasharray]="progress === 100 ? null : progress + ' 100'"/>
          }
        </svg>
      </div>
    </section>
  `,
  styles: [panel, `
    .pulse {display:grid;grid-template-columns:minmax(0,1fr) min(37%,5rem);align-items:end;gap:.5rem}
    .dial {display:block;width:100%;aspect-ratio:1}
    .dial circle {fill:none;stroke-width:16}
    .dial-track {stroke:var(--orbit-track,#514678)}
    .dial-fill {stroke-linecap:round;transform:rotate(-90deg);transform-origin:center}
    .dial-start {stop-color:#ff9854}
    .dial-end {stop-color:var(--orbit-pulse-peak,#df5db6)}
  `],
})
export class OrbitPulseComponent {
  @Input() heading = "Feedback pulse";
  protected readonly dialId = 'orbit-pulse-' + nextChartId++;
  @Input() caption = "Response rate";
  @Input() value = 0;
  protected get progress() { return 100 * ratio(this.value, 100); }
}
