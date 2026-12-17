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
      paddingX: 1,
    },
    title: {
      lineHeight: "normal",
      fontWeight: "bold",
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
    size: {
      xs: {
        textContainer: {
          height: "24px",
          minWidth: "24px",
          paddingX: 0.5,
          borderRadius: "xs",
        },
        title: {
          fontSize: "13px",
        },
      },
      sm: {
        textContainer: {
          height: "30px",
          minWidth: "30px",
          borderRadius: "0.5625rem", // 9px
        },
        title: {
          fontSize: "13px",
        },
      },
      md: {
        textContainer: {
          height: "36px",
          minWidth: "36px",
          borderRadius: "0.5625rem", // 9px
        },
        title: {
          fontSize: "mobile.sm",
        },
      },
      lg: {
        textContainer: {
          height: "42px",
          minWidth: "42px",
          borderRadius: "sm",
        },
        title: {
          fontSize: "mobile.md",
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
