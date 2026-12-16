import { GLOBALS_UPDATED } from "storybook/internal/core-events";
import { DocsContainer, type DocsContainerProps } from "@storybook/blocks";
import { createElement, useEffect, useState, type PropsWithChildren } from "react";
import { orbitMode, orbitThemeFor } from "./orbit-theme";

export function OrbitDocsContainer(props: PropsWithChildren<DocsContainerProps>) {
  const { context } = props;
  const [mode, setMode] = useState(() => {
    const story = context.componentStories()[0];
    return orbitMode(story && context.getStoryContext(story)["globals"]["orbitTheme"]);
  });

  useEffect(() => {
    const sync = ({ globals }: { globals: Record<string, unknown> }) =>
      setMode(orbitMode(globals["orbitTheme"]));
    context.channel.on(GLOBALS_UPDATED, sync);
    return () => { context.channel.off(GLOBALS_UPDATED, sync); };
  }, [context.channel]);

  useEffect(() => {
    document.documentElement.dataset["orbitTheme"] = mode;
  }, [mode]);

  return createElement(DocsContainer, { ...props, theme: orbitThemeFor(mode) });
}
