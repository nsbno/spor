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
};

type CustomVariantProps = {
  variant: "custom";
  /** When variant="custom", the custom color of the icon */
  foregroundColor: string;
  /** When variant="custom", this is the icon you want to display.
   * It should be one of the other variants
   */
  customIconVariant: Variant;
};

type VariantProps = DefaultVariantProps | CustomVariantProps;

export type LineIconProps = Omit<LineIconVariantProps, "variant" | "size"> &
  VariantProps &
  PropsWithChildren<BoxProps> & {
    size?: Size;
    target?: string;
    label?: string;
    foregroundColor?: string;
    customIconVariant?: Variant;
  };

function mapToStylingSize(
  size: Size,
  variant: Variant | "custom",
  target?: string,
): "xs" | Size {
  if (target !== "travelTag" || variant === "walk") {
    return size;
  }

  switch (size) {
    case "sm": {
      return "xs";
    }
    case "md": {
      return "sm";
    }
    case "lg": {
      return "md";
    }
  }
}

const travelTagWalkStyling = {
  borderWidth: 0,
  backgroundColor: "surface.disabled",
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
 *  foregroundColor="#b4da55"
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
  const styles = recipe({
    variant,
    size: mapToStylingSize(size, variant, target),
    disabled,
    ...rest,
  });

  const getWalkStyling = () => {
    return variant === "walk" && target === "travelTag"
      ? travelTagWalkStyling
      : {};
  };

  function getIconVariant() {
    if (variant === "custom") {
      return rest.customIconVariant ?? "train";
    }
    return variant;
  }

  return (
    <Box
      {...rest}
      css={{ ...styles.iconContainer, ...getWalkStyling(), ...style }}
      borderColor={variant === "walk" ? "outline.core" : "transparent"}
      aria-label={rest["aria-label"] ?? label}
      padding={target === "travelTag" && variant !== "walk" ? 0.5 : 1}
      ref={ref}
      className={
        variant === "walk" || disabled
          ? undefined
          : ["light", rest.className].filter(Boolean).join(" ")
      }
      backgroundColor={
        disabled
          ? undefined
          : variant === "custom" && foregroundColor
            ? foregroundColor
            : backgroundColor
      }
    >
      <LinjeTagIcon size={size} css={styles.icon} variant={getIconVariant()} />
    </Box>
  );
};
