import { addons } from "@storybook/manager-api";
import { GLOBALS_UPDATED, SET_GLOBALS } from "storybook/internal/core-events";
import { orbitDarkTheme, orbitMode, orbitThemeFor } from "./orbit-theme";

addons.setConfig({ theme: orbitDarkTheme });

addons.register("asdf/orbit-mode", (api) => {
  const apply = (globals = api.getGlobals()) => {
    const mode = orbitMode(globals?.["orbitTheme"]);
    document.documentElement.dataset["orbitTheme"] = mode;
    api.setOptions({ theme: orbitThemeFor(mode) });
  };

  api.on(SET_GLOBALS, ({ globals }) => apply(globals));
  api.on(GLOBALS_UPDATED, ({ globals }) => apply(globals));
  apply();
});
