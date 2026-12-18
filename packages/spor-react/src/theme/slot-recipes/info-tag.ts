import { defineSlotRecipe } from "@chakra-ui/react";

import { infoTagAnatomy } from "./anatomy";
import { travelTagSlotRecipe } from "./travel-tag";

export const infoTagSlotRecipe = defineSlotRecipe({
  slots: infoTagAnatomy.keys(),
  className: "spor-info-tag",
  base: {
    ...travelTagSlotRecipe.base,
    textContainer: {
      color: "text",
    },
    container: {
      display: "flex",
      position: "relative",
      alignItems: "center",
    },
    title: {
      fontWeight: "bold",
    },
    description: {
      fontWeight: "normal",
    },
  },
  variants: {
    variant: {
      walk: {},
      ferry: {},
      subway: {},
      tram: {},
      train: {},
      "local-train": {},
      "region-train": {},
      "region-express-train": {},
      "long-distance-train": {},
      "airport-express-train": {},
      "vy-bus": {},
      "local-bus": {},
      other: {},
    },
    size: {
      sm: {
        ...travelTagSlotRecipe.variants?.size!.sm,
      },
      md: {
        ...travelTagSlotRecipe.variants?.size!.md,
      },
      lg: {
        ...travelTagSlotRecipe.variants?.size!.lg,
        textContainer: {
          marginLeft: 2,
          fontSize: "mobile.md",
        },
      },
    },
    disabled: {
      true: {
        title: {
          color: "text.disabled",
        },
        description: {
          color: "text.disabled",
        },
      },
    },
  },
  defaultVariants: {
    size: "md",
  },
});
