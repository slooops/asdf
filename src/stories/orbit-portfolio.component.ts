import { Component, Input } from "@angular/core";
import {
  OrbitCapsuleComponent, OrbitPulseComponent, OrbitRampComponent, OrbitRouteComponent, OrbitTickScaleComponent,
  type OrbitMetric, type OrbitRampPoint,
} from "./orbit-instruments.component";

interface ReleaseSample {
  cycles: readonly OrbitRampPoint[];
  traffic: number;
  coverage: number;
  checks: number;
  replies: number;
  builds: readonly OrbitMetric[];
  docs: readonly OrbitMetric[];
}

const releases: Record<"preview" | "release", ReleaseSample> = {
  preview: {
    cycles: [
      { label: "Alpha", value: 4 }, { label: "Band", value: 9 }, { label: "Loop", value: 13 },
      { label: "Arc", value: 18 }, { label: "Orbit", value: 23, planned: true },
    ],
    traffic: 1840, coverage: 82, checks: 6, replies: 74,
    builds: [{ label: "Builds", value: "12" }, { label: "Regions", value: "3" }],
    docs: [{ label: "Stories", value: "38" }, { label: "Patterns", value: "18 / 22" }],
  },
  release: {
    cycles: [
      { label: "Alpha", value: 4 }, { label: "Band", value: 9 }, { label: "Loop", value: 13 },
      { label: "Arc", value: 18 }, { label: "Orbit", value: 23 },
    ],
    traffic: 2196, coverage: 100, checks: 10, replies: 92,
    builds: [{ label: "Builds", value: "16" }, { label: "Regions", value: "3" }],
    docs: [{ label: "Stories", value: "46" }, { label: "Patterns", value: "22 / 22" }],
  },
};

@Component({
  selector: "asdf-orbit-portfolio",
  standalone: true,
  imports: [OrbitRampComponent, OrbitTickScaleComponent, OrbitCapsuleComponent, OrbitRouteComponent, OrbitPulseComponent],
  templateUrl: "./orbit-portfolio.component.html",
  styleUrl: "./orbit-portfolio.component.css",
})
export class OrbitPortfolioComponent {
  @Input() mode: "dark" | "light" = "dark";
  protected phase: keyof typeof releases = "preview";
  protected get sample() { return releases[this.phase]; }

  protected story(path: string): string {
    return './?path=' + path + '&globals=orbitTheme:' + this.mode;
  }

  protected instrument(id: string): string {
    return this.story('/story/compounds-orbit-instruments--' + id);
  }
}
