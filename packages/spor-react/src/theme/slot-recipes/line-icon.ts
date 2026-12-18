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
        },
        icon: {
          color: "text",
        },
      },
      custom: {
        iconContainer: {},
      },
    },
    //Todo: fix sizes. (are two px too big and sm on travel tag has incorrect border radius)
    size: {
      sm: {
        iconContainer: {
          borderRadius: "0.5625rem",
        },
      },
      md: {
        iconContainer: {
          borderRadius: "0.5625rem",
        },
      },
      lg: {
        iconContainer: {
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
