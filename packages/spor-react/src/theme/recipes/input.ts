import { defineRecipe } from "@chakra-ui/react";

/* FYI: The styling in this file is also used in Textarea */

export const inputRecipe = defineRecipe({
  base: {
    appearance: "none",
    width: "100%",
    outline: "none",
    border: 0,
    borderRadius: "sm",
    transitionProperty: "common",
    transitionDuration: "fast",
    color: "text",
    position: "relative",

    _disabled: {
      backgroundColor: "surface.disabled",
      outline: "1px solid",
      outlineColor: "outline.disabled",
      pointerEvents: "none",
    },
    _invalid: {
      outline: "2px solid",
      outlineColor: "outline.error",
      _active: {
        outline: "2px solid",
        outlineColor: "outline.error",
      },
      _focus: {
        outline: "2px solid",
        outlineColor: "outline.error",
      },
      _hover: {
        outline: "2px solid",
        outlineColor: "outline.core",
      },
    },
  },
  variants: {
    variant: {
      core: {
        backgroundColor: "transparent",
        outline: "1px solid",
        outlineColor: "outline.core",
        _hover: {
          outline: "2px solid",
          outlineColor: "outline.core.highlight",
          _active: {
            outline: "1px solid",
            outlineColor: "outline.disabled",
            backgroundColor: "surface.core.active",
          },
        },
        _focus: {
          outline: "2px solid",
          outlineColor: "outline.focus",
        },
        "&:-webkit-autofill, &:-webkit-autofill:focus": {
          _light: {
            boxShadow: "0 0 0 1000px var(--spor-colors-surface-info) inset",
          },
          _dark: {
            boxShadow:
              "0 0 0 1000px var(--spor-colors-surface-info-active) inset",
          },
          WebkitTextFillColor: "var(--spor-colors-text)",
        },
      },
      floating: {
        boxShadow: "sm",
        bg: "surface.floating",
        outline: "1px solid",
        outlineColor: "outline.floating",

        _hover: {
          outline: "1px solid",
          outlineColor: "outline.floating.highlight",
        },
        _active: {
          outline: "1px solid",
          outlineColor: "outline.neutral",
          backgroundColor: "surface.floating.active",
        },
        focus: {
          outline: "1px solid",
          outlineColor: "outline.focus",
        },
        "&:-webkit-autofill, &:-webkit-autofill:focus": {
          _light: {
            boxShadow: "0 0 0 1000px var(--spor-colors-surface-info) inset",
          },
          _dark: {
            boxShadow:
              "0 0 0 1000px var(--spor-colors-surface-info-active) inset",
          },
          WebkitTextFillColor: "var(--spor-colors-text)",
        },
      },
    },
    size: {
      sm: {
        paddingTop: 2,
        minHeight: 7,
        fontSize: "xs",
        paddingX: 2,
      },
      md: {
        paddingX: 3,
        paddingTop: 3,
        minHeight: 8,
        fontSize: "mobile.md",
      },
    },
  },
  defaultVariants: {
    variant: "core",
    size: "md",
  },
});
