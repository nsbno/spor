import { defineSlotRecipe } from "@chakra-ui/react";

import { travelTagAnatomy } from "./anatomy";

export const travelTagSlotRecipe = defineSlotRecipe({
  slots: travelTagAnatomy.keys(),
  className: "spor-travel-tag",
  base: {
    container: {
      position: "relative",
      display: "flex",
      alignItems: "center",
      padding: 0.5,
      backgroundColor: "surface.disabled",

      width: "fit-content",
      transitionDuration: "fast",
      transitionProperty: "common",
      "button&, a&": {
        boxShadow: "sm",
        _hover: {
          boxShadow: "md",
        },
        _active: {
          opacity: 0.5,
          boxShadow: "none",
        },
      },
      _disabled: {
        color: "text.disabled",
      },
    },
    textContainer: {
      color: "text",
      paddingRight: 0.5,
      whiteSpace: "nowrap",
    },
    title: {
      fontWeight: "bold",
      color: "text",
      "[aria-disabled=true] &": {
        color: "text.disabled",
      },
    },
    description: {
      fontWeight: "normal",
      "[aria-disabled=true] &": {
        color: "text.disabled",
      },
    },
    deviationIcon: {
      position: "absolute",
      top: "0",
      right: "0",
      transform: "translate(50%, -50%)",
      zIndex: "docked",
    },
  },
  variants: {
    deviationLevel: {
      critical: {
        container: {
          outline: "1px solid",
          outlineColor: "outline.critical.highlight",
        },
        deviationIcon: {
          background:
            "radial-gradient(circle closest-side, {colors.lightRed} 70%, transparent 70%)",
        },
      },
      major: {
        container: {
          outline: "1px solid",
          outlineColor: "outline.caution.highlight",
        },
        deviationIcon: {
          background:
            "radial-gradient(circle closest-side, {colors.toast} 70%, transparent 70%)",
        },
      },
      minor: {},
      info: {},
      none: {},
    },
    variant: {
      train: {},
      "local-train": {},
      "region-train": {},
      "region-express-train": {},
      "long-distance-train": {},
      "airport-express-train": {},
      "vy-bus": {},
      "local-bus": {},
      ferry: {},
      subway: {},
      tram: {},
      "alt-transport": {},
      other: {},
      walk: {
        container: {
          backgroundColor: "none",
        },

        textContainer: {
          position: "absolute",
          left: "0.875rem",
          bottom: 0,
        },

        title: {
          fontSize: "mobile.xs",
          fontWeight: "normal",
          color: "text",
        },
        description: {
          display: "none",
        },
      },
    },
    size: {
      sm: {
        container: {
          borderRadius: "sm",
        },
        iconContainer: {
          borderRadius: "xs",
        },
        textContainer: {
          marginLeft: 1,
          fontSize: "mobile.sm",
        },
      },
      md: {
        container: {
          borderRadius: "sm",
        },
        deviationIcon: {
          // The 18px icon extends 6px right and 7px above the tag.
          transform: "translate(33.333333%, -38.888889%)",
        },
        iconContainer: {
          borderRadius: "0.5625rem", // 9px
        },
        textContainer: {
          marginLeft: 1.5,
          fontSize: "mobile.sm",
        },
      },
      lg: {
        container: {
          borderRadius: "sm",
        },
        iconContainer: {
          borderRadius: "0.5625rem", // 9px
        },
        textContainer: {
          marginLeft: 2,
          fontSize: "mobile.md",
        },
      },
    },
  },
  defaultVariants: {
    size: "md",
  },
});
