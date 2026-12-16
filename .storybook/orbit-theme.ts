import { create } from "@storybook/theming/create";

export const orbitDarkTheme = create({
  base: "dark",
  brandTitle: "asdf / orbit",
  fontBase: '"Space Grotesk", system-ui, sans-serif',
  fontCode: '"Space Mono", ui-monospace, monospace',
  colorPrimary: "#a47aff",
  colorSecondary: "#efff46",
  appBg: "#100f22",
  appContentBg: "#1c1b32",
  appPreviewBg: "#100f22",
  appBorderColor: "#454264",
  textColor: "#fbfaff",
  textInverseColor: "#100f22",
  barBg: "#1c1b32",
  barTextColor: "#c9c6e0",
  barSelectedColor: "#efff46",
  inputBg: "#100f22",
  inputBorder: "#8179a9",
  inputTextColor: "#fbfaff",
});

export const orbitLightTheme = create({
  base: "light",
  brandTitle: "asdf / orbit",
  fontBase: '"Space Grotesk", system-ui, sans-serif',
  fontCode: '"Space Mono", ui-monospace, monospace',
  colorPrimary: "#5632c9",
  colorSecondary: "#3824ed",
  appBg: "#f1effa",
  appContentBg: "#fff",
  appPreviewBg: "#f1effa",
  appBorderColor: "#d4cbe5",
  textColor: "#1b1431",
  textInverseColor: "#fff",
  barBg: "#fff",
  barTextColor: "#574c6d",
  barSelectedColor: "#4324aa",
  inputBg: "#fff",
  inputBorder: "#81749b",
  inputTextColor: "#1b1431",
});

export function orbitMode(value: unknown): "light" | "dark" {
  return value === "light" ? "light" : "dark";
}

export function orbitThemeFor(mode: "light" | "dark") {
  return mode === "light" ? orbitLightTheme : orbitDarkTheme;
}
