import { defineSlotRecipe } from "@chakra-ui/react";

import { tabsAnatomy } from "./anatomy";

export const tabsSlotRecipe = defineSlotRecipe({
  slots: tabsAnatomy.keys(),
  className: "spor-tabs",
  base: {
    root: {
      display: "flex",
      flexDirection: "column",
    },
    list: {
      display: "flex",
      alignItems: "center",
      gap: 0.5,
      width: "fit-content",
      position: "relative",
      overflow: "hidden",
    },

    trigger: {
      gap: 1,
    },

    indicator: {
      position: "absolute",
      top: "2.5px",
      left: 0,
      width: "var(--width)",
      height: "var(--height)",
      transform: "translate(var(--x), var(--y))",
      transition: "transform 0.2s ease, width 0.2s ease",
    },
  },
  variants: {
    fitted: {
      true: {
        list: {
          display: "flex",
          width: "auto",
        },
        trigger: {
          flex: 1,
          textAlign: "center",
          justifyContent: "center",
        },
      },
    },
    justify: {
      start: {
        list: {
          justifyContent: "flex-start",
        },
      },
      center: {
        list: {
          justifyContent: "center",
        },
      },
      end: {
        list: {
          justifyContent: "flex-end",
        },
      },
    },
    variant: {
      core: {
        list: {
          color: "text.core",
        },
        trigger: {
          color: "text.core",
        },
        _disabled: {
          backgroundColor: "surface.disabled",
          color: "surface.disabled",
        },
      },
      accent: {
        list: {
          backgroundColor: "surface.accent",
          color: "text.accent",
        },
        trigger: {
          color: "text.accent",

          _disabled: {
            backgroundColor: "surface.disabled",
            color: "icon.disabled",
          },
          "&:not([data-selected])": {
            _hover: {
              backgroundColor: "surface.accent.hover",
              _active: {
                backgroundColor: "surface.accent.active",
              },
            },
          },
        },
        indicator: {
          backgroundColor: "surface.brand",
        },
      },
      floating: {
        trigger: {
          color: "text.floating",
          _active: {
            backgroundColor: "surface.floating.active",
          },
        },
      },
    },
    type: {
      line: {
        list: {
          backgroundColor: "none",
          borderBottom: "sm",
          borderRadius: "none",
          overflow: "visible",
        },
        trigger: {
          display: "flex",
          cursor: "pointer",
          justifyContent: "center",
          alignItems: "center",
          transitionProperty: "common",
          transitionDuration: "normal",
          height: "calc(100% + 1px)",
          alignSelf: "flex-start",
          whiteSpace: "nowrap",
          position: "relative",
          // Always present (transparent) so changing the border colour never changes the box size
          borderTop: "sm",
          borderLeft: "sm",
          borderRight: "sm",
          borderColor: "transparent",
          ".spor-tabs__list:has(.spor-tabs__indicator) &[data-selected]": {
            transition: "color 0.2s ease",
          },
          _selected: {
            fontWeight: "bold",
          },
          // Invisible bold copy of the label so the tab is always as wide as its bold state
          "& [data-text]": {
            display: "inline-flex",
            flexDirection: "column",
            alignItems: "center",
          },
          "& [data-text]::after": {
            content: "attr(data-text)",
            fontWeight: "bold",
            height: 0,
            visibility: "hidden",
            overflow: "hidden",
            userSelect: "none",
            pointerEvents: "none",
          },
          borderTopLeftRadius: "xs",
          borderTopRightRadius: "xs",
        },
      },
      enclosed: {
        list: {
          borderRadius: "xl",
        },
        indicator: {
          borderRadius: "xl",
          backgroundColor: "surface.brand",
        },
        trigger: {
          fontWeight: "bold",
          display: "flex",
          cursor: "pointer",
          justifyContent: "center",
          alignItems: "center",
          transitionProperty: "common",
          transitionDuration: "normal",
          height: "100%",
          whiteSpace: "nowrap",
          borderRadius: "xl",
          position: "relative",
          ".spor-tabs__list:has(.spor-tabs__indicator) &": {
            transition: "color 0.2s ease",
          },
          _selected: {
            color: "text.brand",
            ".spor-tabs__list:not(:has(.spor-tabs__indicator)) &[data-selected]":
              {
                backgroundColor: "surface.brand",
                _hover: {
                  backgroundColor: "surface.brand",
                },
              },
          },
        },
      },
    },
    size: {
      xs: {
        list: {
          height: 5,
        },
        trigger: {
          paddingY: 0,
        },
        indicator: {
          top: "1px",
        },
      },
      sm: {
        list: {
          height: 6,
        },
      },
      md: {
        list: {
          height: 7,
        },
      },
      lg: {
        list: {
          height: 8,
        },
      },
    },
  },
  compoundVariants: [
    {
      variant: "core",
      type: "line",
      css: {
        list: {
          borderColor: "outline.disabled",
        },
        trigger: {
          color: "text.subtle",
          _selected: {
            color: "text.core",
            // Inset shadows draw the underline without taking up layout space, so the text never shifts
            // @ts-expect-error — valid CSS selector, not recognized by Chakra's shapes
            ".spor-tabs__list:not(:has(.spor-tabs__indicator)) &[data-selected]":
              {
                boxShadow: "inset 0 -2px 0 0 var(--spor-colors-outline-focus)",
              },
          },
          "&:not([data-selected])": {
            _hover: {
              backgroundColor: "surface.subtle",
              boxShadow:
                "inset 0 -1px 0 0 var(--spor-colors-outline-disabled)",
            },
          },
        },
      },
    },
    {
      variant: "core",
      type: "line",
      size: ["md", "lg"],
      css: {
        trigger: {
          _selected: {
            // @ts-expect-error — valid CSS selector, not recognized by Chakra's shapes
            ".spor-tabs__list:not(:has(.spor-tabs__indicator)) &[data-selected]":
              {
                boxShadow: "inset 0 -3px 0 0 var(--spor-colors-outline-focus)",
              },
          },
        },
      },
    },
    {
      variant: "accent",
      type: "line",
      css: {
        list: {
          borderColor: "outline.success",
        },
        trigger: {
          color: "text.accent",
          _selected: {
            backgroundColor: "surface.accent",
            borderColor: "outline.success",
          },
          "&:not([data-selected])": {
            _hover: { borderColor: "transparent" },
          },
        },
      },
    },
    {
      variant: "floating",
      type: "line",
      css: {
        list: {
          borderColor: "outline.floating",
        },
        trigger: {
          // Always present so hover/selection never changes the box size
          borderBottom: "sm",
          borderBottomColor: "transparent",
          _selected: {
            borderColor: "outline.floating",
            // Opaque so the trigger's 1px overlap hides the list's bottom border
            backgroundColor: "bg",
            borderBottomColor: "transparent",
          },
          "&:not([data-selected])": {
            _hover: {
              borderColor: "outline.floating.highlight",
            },
          },
        },
      },
    },
    {
      type: "enclosed",
      size: "xs",
      css: {
        list: { padding: "2px" },
        trigger: { paddingX: 1.5, fontSize: "mobile.xs" },
      },
    },
    {
      type: "enclosed",
      size: "sm",
      css: {
        list: { padding: 0.5 },
        trigger: { paddingX: 2, fontSize: "mobile.sm" },
      },
    },
    {
      type: "enclosed",
      size: "md",
      css: {
        list: { padding: 0.5 },
        trigger: { paddingX: 2, fontSize: "mobile.sm" },
      },
    },
    {
      type: "enclosed",
      size: "lg",
      css: {
        list: { padding: "4px" },
        trigger: { paddingX: 3, fontSize: "mobile.md" },
      },
    },
    {
      type: "line",
      size: "xs",
      css: { trigger: { paddingX: 1, fontSize: "mobile.xs" } },
    },
    {
      type: "line",
      size: "sm",
      css: { trigger: { paddingX: 1.5, fontSize: "mobile.sm" } },
    },
    {
      type: "line",
      size: "md",
      css: { trigger: { paddingX: 2, fontSize: "mobile.md" } },
    },
    {
      type: "line",
      size: "lg",
      css: {
        list: { gap: 1.5 },
        trigger: { paddingX: 3, fontSize: "mobile.md" },
      },
    },
    {
      type: "line",
      size: ["xs", "sm", "md"],
      css: { list: { gap: 1 } },
    },
    {
      variant: "core",
      type: "enclosed",
      css: {
        list: {
          border: "sm",
        },
        trigger: {
          margin: "1px",
          "&:not([data-selected])": {
            _hover: {
              margin: 0,
              border: "sm",
              borderColor: "outline.core.highlight",
              _active: {
                backgroundColor: "surface.core.active",
                outline: "none",
                outlineColor: "transparent",
              },
            },
          },
        },
      },
    },
    {
      variant: "accent",
      type: "enclosed",
      css: {
        list: {
          border: "none",
        },
        trigger: {
          "&:not([data-selected])": {
            _hover: {
              backgroundColor: "surface.ghost.hover",
              _active: {
                backgroundColor: "surface.core.active",
                outline: "none",
                outlineColor: "transparent",
              },
            },
          },
        },
      },
    },
    {
      variant: "floating",
      type: "enclosed",
      css: {
        list: {
          border: "sm",
          borderColor: "outline.floating",
          boxShadow:
            "0px 1px 3px 0px var(--spor-colors-surface-disabled, rgba(0, 0, 0, 0.10))",
        },
        trigger: {
          margin: "1px",
          "&:not([data-selected])": {
            _hover: {
              margin: 0,
              border: "sm",
              borderColor: "outline.floating.highlight",
              _active: {
                backgroundColor: "surface.floating.active",
                outline: "none",
                outlineColor: "transparent",
              },
            },
          },
        },
      },
    },
  ],
});
