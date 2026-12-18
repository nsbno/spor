import { defineSlotRecipe } from "@chakra-ui/react";

import { linjetagAnatomy } from "./anatomy";

export const lineIconSlotRecipe = defineSlotRecipe({
  slots: linjetagAnatomy.keys(),
  className: "spor-line-icon",
  base: {
    iconContainer: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },
    icon: {
      color: "bg",
    },
    title: {
      color: "text",
    },
  },
  variants: {
    variant: {
      train: {
        iconContainer: {
          backgroundColor: "linjetag.tog",
        },
      },
      "local-train": {
        iconContainer: {
          backgroundColor: "linjetag.lokaltog",
        },
      },
      "region-train": {
        iconContainer: {
          backgroundColor: "linjetag.regiontog",
        },
      },
      "region-express-train": {
        iconContainer: {
          backgroundColor: "linjetag.regionEkspress",
        },
      },
      "long-distance-train": {
        iconContainer: {
          backgroundColor: "linjetag.fjerntog",
        },
      },
      "airport-express-train": {
        iconContainer: {
          backgroundColor: "linjetag.flytog",
        },
      },
      "vy-bus": {
        iconContainer: {
          backgroundColor: "linjetag.vyBuss",
        },
      },
      "local-bus": {
        iconContainer: {
          backgroundColor: "linjetag.lokalbuss",
        },
      },
      ferry: {
        iconContainer: {
          backgroundColor: "linjetag.ferge",
        },
      },
      subway: {
        iconContainer: {
          backgroundColor: "linjetag.tbane",
        },
      },
      tram: {
        iconContainer: {
          backgroundColor: "linjetag.trikk",
        },
      },
      "alt-transport": {
        iconContainer: {
          backgroundColor: "linjetag.altTransport",
        },
        icon: {
          // eslint-disable-next-line spor/use-semantic-tokens
          color: "darkGrey",
        },
      },
      other: {
        iconContainer: {
          backgroundColor: "linjetag.ukjent",
        },
      },
      walk: {
        title: {
          color: "text",
        },
        iconContainer: {
          backgroundColor: "none",
          borderWidth: "1px",
        },
        icon: {
          color: "text",
        },
      },
      custom: {
        iconContainer: {},
      },
    },
    size: {
      xs: {
        iconContainer: {
          height: "24px",
          width: "24px",
          borderRadius: "xs",
        },
      },
      sm: {
        iconContainer: {
          height: "30px",
          width: "30px",
          borderRadius: "0.5625rem", // 9 px
        },
      },
      md: {
        iconContainer: {
          height: "36px",
          width: "36px",
          borderRadius: "0.5625rem", // 9 px
        },
      },
      lg: {
        iconContainer: {
          height: "42px",
          width: "42px",
          borderRadius: "sm",
        },
      },
    },
    disabled: {
      true: {
        iconContainer: {
          backgroundColor: "surface.disabled",
          color: "icon.disabled",
        },
        icon: {
          color: "icon.disabled",
        },
      },
    },
  },
  defaultVariants: {
    size: "md",
  },
});
