import { defineSlotRecipe } from "@chakra-ui/react";

import { lineTextAnatomy } from "./anatomy";

//Todo: add different text sized based on size
export const lineTextSlotRecipe = defineSlotRecipe({
  slots: lineTextAnatomy.keys(),
  className: "spor-line-text",
  base: {
    textContainer: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center",
    },
    title: {
      lineHeight: "normal",
      fontWeight: "700",
      color: "text.brand",
      "[aria-disabled=true] &": {
        color: "text.disabled",
      },
    },
  },
  variants: {
    variant: {
      train: {
        textContainer: {
          backgroundColor: "linjetag.tog",
        },
      },
      "local-train": {
        textContainer: {
          backgroundColor: "linjetag.lokaltog",
        },
      },
      "region-train": {
        textContainer: {
          backgroundColor: "linjetag.regiontog",
        },
      },
      "region-express-train": {
        textContainer: {
          backgroundColor: "linjetag.regionEkspress",
        },
      },
      "long-distance-train": {
        textContainer: {
          backgroundColor: "linjetag.fjerntog",
        },
      },
      "airport-express-train": {
        textContainer: {
          backgroundColor: "linjetag.flytog",
        },
      },
      "vy-bus": {
        textContainer: {
          backgroundColor: "linjetag.vyBuss",
        },
      },
      "local-bus": {
        textContainer: {
          backgroundColor: "linjetag.lokalbuss",
        },
      },
      ferry: {
        textContainer: {
          backgroundColor: "linjetag.ferge",
        },
      },
      subway: {
        textContainer: {
          backgroundColor: "linjetag.tbane",
        },
      },
      tram: {
        textContainer: {
          backgroundColor: "linjetag.trikk",
        },
      },
      "alt-transport": {
        textContainer: {
          backgroundColor: "linjetag.altTransport",
        },
        title: {
          color: "text",
        },
      },
      other: {
        textContainer: {
          backgroundColor: "linjetag.ukjent",
        },
      },
      walk: {
        textContainer: {
          backgroundColor: "none",
        },
      },
      custom: {
        textContainer: {},
      },
    },
    //Todo: sizes matched design, but current line tags are 2px larger than design
    //Todo: adjust min x padding
    size: {
      xs: {
        textContainer: {
          borderRadius: "0.5625rem",
          height: "24px",
          minWidth: "24px",
        },
        title: {
          fontSize: "13px",
        },
      },
      sm: {
        textContainer: {
          borderRadius: "0.5625rem",
          height: "30px",
          minWidth: "30px",
        },
        title: {
          fontSize: "13px",
        },
      },
      md: {
        textContainer: {
          borderRadius: "0.5625rem",
          height: "36px",
          minWidth: "36px",
        },
        title: {
          fontSize: "16px",
        },
      },
      lg: {
        textContainer: {
          borderRadius: "sm",
          height: "42px",
          minWidth: "42px",
        },
        title: {
          fontSize: "18px",
        },
      },
    },
    disabled: {
      true: {
        textContainer: {
          backgroundColor: "surface.disabled",
        },
        title: {
          color: "text.disabled",
        },
      },
    },
  },
  defaultVariants: {
    size: "md",
  },
});
