import { componentWrapperDecorator } from "@storybook/angular";

export const instrumentFrame = (story: string) =>
  '<div class="orbit-demo"><div style="max-inline-size:43rem;margin-inline:auto">' + story + '</div></div>';

export const instrumentDecorators = [componentWrapperDecorator(instrumentFrame)];
export const instrumentParameters = { layout: "fullscreen" } as const;
export const text = { control: "text" } as const;
export const count = { control: { type: "number", min: 0, step: 1 } } as const;
export const percent = { control: { type: "range", min: 0, max: 100, step: 1 } } as const;
export const metricsControl = { control: "object", description: "A list of short label and value pairs." } as const;
