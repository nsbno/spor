"use client";
import {
  Box,
  BoxProps,
  RecipeVariantProps,
  useSlotRecipe,
} from "@chakra-ui/react";
import { PropsWithChildren } from "react";

import { lineTextSlotRecipe } from "../theme/slot-recipes/line-text";
import { Size, Variant } from "./types";

type LineTextVariantProps = RecipeVariantProps<typeof lineTextSlotRecipe>;

//Todo: Omit "walk" from variant?
type DefaultVariantProps = {
  variant: Variant;
};

type CustomVariantProps = {
  variant: "custom";
  /** When variant="custom", the custom color of the background*/
  backgroundColor: string;
};

type VariantProps = DefaultVariantProps | CustomVariantProps;

export type LineTextProps = Omit<LineTextVariantProps, "variant"> &
  VariantProps &
  PropsWithChildren<BoxProps> & {
    title: string;
    titleProps?: BoxProps;
    size?: Size;
    target?: string;
    backgroundColor?: string;
  };

/**
 * A line text component.
 *
 * Shows a line text with the correct color scheme.
 *
 * ```tsx
 * <LineText title="5" variant="subway" />
 * ```
 *
 * They support three different sizes - `sm`, `md` and `lg`.
 *
 * ```tsx
 * <LineText title="5" variant="subway" size="lg" />
 * ```
 *
 * If you require some one-off colors, but still want to use the line tag component,
 * you can do so like this:
 *
 * ```tsx
 * <LineText
 *  title="R10"
 *  variant="custom"
 *  backgroundColor="#b4da55"
 * />
 * ```
 *
 * @see https://spor.vy.no/components/line-tags
 */

export const LineText = function LineText({
  ref,
  variant,
  size = "md",
  disabled,
  style,
  target = "lineText",
  title,
  backgroundColor,
  ...rest
}: LineTextProps & {
  ref?: React.Ref<HTMLDivElement>;
}) {
  const recipe = useSlotRecipe({ key: "lineText" });
  const styles = recipe({ variant, size, disabled, ...rest });

  const targetPadding = () => {
    return target === "travelTag" ? 0.5 : 1;
  };

  const borderContainer = () => {
    return variant === "walk" && target === "travelTag" ? 0 : "1px";
  };

  //Todo: disabled design?
  return (
    <Box
      {...rest}
      ref={ref}
      css={{ ...styles.textContainer, ...style }}
      padding={targetPadding()}
      borderWidth={borderContainer()}
      borderColor={variant === "walk" ? "outline.core" : "transparent"}
      className={
        variant === "walk" || disabled
          ? undefined
          : ["light", rest.className].filter(Boolean).join(" ")
      }
      backgroundColor={disabled ? undefined : backgroundColor}
    >
      <Box as="span" css={styles.title} {...rest.titleProps}>
        {title}
      </Box>
    </Box>
  );
};
