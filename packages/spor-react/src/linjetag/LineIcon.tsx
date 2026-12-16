"use client";
import {
  Box,
  BoxProps,
  RecipeVariantProps,
  useSlotRecipe,
} from "@chakra-ui/react";
import { PropsWithChildren } from "react";

import { lineIconSlotRecipe } from "../theme/slot-recipes/line-icon";
import { LinjeTagIcon } from "./icons";
import { Size, Variant } from "./types";

type LineIconVariantProps = RecipeVariantProps<typeof lineIconSlotRecipe>;

type DefaultVariantProps = {
  variant: Variant;
  foregroundColor?: never;
  backgroundColor?: never;
  customIconVariant?: never;
};

export type CustomVariantProps = {
  variant: "custom";
  /** Deprecated. Use backgroundColor instead */
  foregroundColor?: string;
  /** When variant="custom", the custom color of the icon */
  backgroundColor: string;
  /** When variant="custom", this is the icon you want to display.
   * It should be one of the other variants
   */
  customIconVariant: Variant;
};

type VariantProps = DefaultVariantProps | CustomVariantProps;

export type LineIconProps = VariantProps &
  Exclude<BoxProps, "variant"> &
  PropsWithChildren<LineIconVariantProps> & {
    size?: Size;
    target?: string;
    label?: string;
  };

/**
 * A line icon component.
 *
 * Shows a line icon with the correct color scheme.
 *
 * ```tsx
 * <LineIcon variant="subway" />
 * ```
 *
 * They support three different sizes - `sm`, `md` and `lg`.
 *
 * ```tsx
 * <LineIcon variant="subway" size="lg" />
 * ```
 *
 * If you require some one-off colors, but still want to use the line tag component,
 * you can do so like this:
 *
 * ```tsx
 * <LineIcon
 *  variant="custom"
 *  customIconVariant="ferry"
 *  backgroundColor="#c0ffee"
 * />
 * ```
 *
 * @see https://spor.vy.no/components/line-tags
 */

export const LineIcon = function LineIcon({
  ref,
  variant,
  size = "md",
  disabled,
  style,
  target = "lineIcon",
  label,
  foregroundColor,
  backgroundColor,
  ...rest
}: LineIconProps & {
  ref?: React.Ref<HTMLDivElement>;
}) {
  const recipe = useSlotRecipe({ key: "lineIcon" });
  const styles = recipe({ variant, size, disabled, ...rest });

  const targetPadding = () => {
    return target === "travelTag" ? 0.5 : 1;
  };

  const borderContainer = () => {
    return variant === "walk" && target === "travelTag" ? 0 : "1px";
  };

  function getIconVariant() {
    if (variant === "custom") {
      if ("customIconVariant" in rest && rest.customIconVariant) {
        return rest.customIconVariant;
      }
      return "train";
    }
    return variant;
  }

  const customBackgroundStyle =
    variant === "custom" && (backgroundColor || foregroundColor)
      ? { backgroundColor: backgroundColor || foregroundColor }
      : undefined;

  return (
    <Box
      css={{ ...styles.iconContainer, ...style, ...customBackgroundStyle }}
      padding={targetPadding()}
      borderWidth={borderContainer()}
      borderColor={variant === "walk" ? "outline.core" : "transparent"}
      aria-label={label}
      ref={ref}
      className={
        variant === "walk" || disabled
          ? undefined
          : ["light", rest.className].filter(Boolean).join(" ")
      }
    >
      <LinjeTagIcon size={size} css={styles.icon} variant={getIconVariant()} />
    </Box>
  );
};
