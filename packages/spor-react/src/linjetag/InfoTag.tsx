"use client";
import {
  Box,
  BoxProps,
  RecipeVariantProps,
  useSlotRecipe,
} from "@chakra-ui/react";
import { PropsWithChildren } from "react";

import { infoTagSlotRecipe } from "../theme/slot-recipes/info-tag";
import { LineIcon } from "./LineIcon";
import type { Size, Variant } from "./types";

type InfoTagVariantProps = RecipeVariantProps<typeof infoTagSlotRecipe>;

type DefaultVariantProps = {
  variant: Variant;
  foregroundColor: never;
  customIconVariant: never;
};

export type CustomVariantProps = {
  variant: "custom";
  /** When variant="custom", the custom color of the icon */
  foregroundColor: string;
  /** When variant="custom", this is the icon you want to display.
   * It should be one of the other variants
   */
  customIconVariant: Variant;
};

type VariantProps = DefaultVariantProps | CustomVariantProps;

export type InfoTagProps = VariantProps &
  BoxProps &
  PropsWithChildren<InfoTagVariantProps> & {
    size?: Size;
    title: string;
    description?: string;
    descriptionProps?: BoxProps;
    titleProps?: BoxProps;
    disabled?: boolean;
  };
/**
 * An info tag component.
 *
 * Shows a line icon, a title and an optional description.
 *
 * ```tsx
 * <InfoTag variant="subway" title="3" description="Ringen" />
 * ```
 * They support three different sizes –`sm`, `md` and `lg`.
 *
 * ```tsx
 * <InfoTag
 *   variant="subway"
 *   size="lg"
 *   title="3"
 *   description="Ringen"
 * />
 * ```
 *
 * @see https://spor.vy.no/components/line-tags
 */
export const InfoTag = ({
  variant,
  size = "md",
  title,
  description,
  descriptionProps,
  foregroundColor,
  titleProps,
  customIconVariant,
  disabled,
  ...customProps
}: InfoTagProps) => {
  const recipe = useSlotRecipe({ key: "infoTag" });

  const styles = recipe({
    size,
    ...customProps,
  });

  const isCustom = variant === "custom";
  return (
    <Box css={styles.container}>
      {isCustom ? (
        <LineIcon
          variant="custom"
          size={size}
          backgroundColor={foregroundColor}
          customIconVariant={customIconVariant}
          disabled={disabled}
        />
      ) : (
        <LineIcon variant={variant} size={size} disabled={disabled} />
      )}
      <Box css={styles.textContainer}>
        {title && (
          <Box as="span" css={styles.title} {...titleProps}>
            {title}
          </Box>
        )}
        {title && description && " "}
        {description && (
          <Box as="span" css={styles.description} {...descriptionProps}>
            {description}
          </Box>
        )}
      </Box>
    </Box>
  );
};
