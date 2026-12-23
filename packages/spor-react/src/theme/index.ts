import {
  createSystem,
  defaultBaseConfig,
  defineConfig,
  type SystemContext,
} from "@chakra-ui/react";

import { Brand } from "./brand";
import { recipes } from "./recipes";
import { semanticTokens } from "./semantic-tokens";
import { slotRecipes } from "./slot-recipes";
import { tokens } from "./tokens";
import { animationStyles } from "./tokens/animation-styles";
import { breakpoints } from "./tokens/breakpoints";
import { config } from "./tokens/config";
import { globalCss } from "./tokens/global-css";
import { keyframes } from "./tokens/keyframes";
import { textStyles } from "./tokens/text-styles";

export type { SporStatusToken } from "./tokens/global-css";
export { createSystem, defineConfig } from "@chakra-ui/react";

const generateTheme = (brand: Brand) => {
  return defineConfig({
    ...config,
    globalCss,
    theme: {
      breakpoints,
      keyframes,
      tokens,
      semanticTokens: semanticTokens[brand],
      recipes,
      slotRecipes,
      textStyles,
      animationStyles,
    },
  });
};

const systems: Partial<Record<Brand, SystemContext>> = {};

/** Creating a system is expensive, so each brand's is created when first used. */
const getSystem = (brand: Brand): SystemContext =>
  (systems[brand] ??= createSystem(defaultBaseConfig, generateTheme(brand)));

export const themes = {
  get [Brand.VyDigital]() {
    return getSystem(Brand.VyDigital);
  },
  get [Brand.CargoNet]() {
    return getSystem(Brand.CargoNet);
  },
  get [Brand.VyUtvikling]() {
    return getSystem(Brand.VyUtvikling);
  },
  get [Brand.VyTeknologi]() {
    return getSystem(Brand.VyTeknologi);
  },
};

// Annotated so that bundlers can drop it from apps that use another theme
export const system = /* @__PURE__ */ getSystem(Brand.VyDigital);
