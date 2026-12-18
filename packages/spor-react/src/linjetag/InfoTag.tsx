"use client";
import {
  Box,
  BoxProps,
  RecipeVariantProps,
  useSlotRecipe,
} from "@chakra-ui/react";
import { PropsWithChildren } from "react";

import { infoTagSlotRecipe } from "../theme/slot-recipes/info-tag";
import { LineIcon, LineIconProps } from "./LineIcon";
import { LineText } from "./LineText";
import type { Size, Variant } from "./types";

type InfoTagVariantProps = RecipeVariantProps<typeof infoTagSlotRecipe>;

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
  customIconVariant: Variant; //Todo: should not be required if useLineText is true
};

type VariantProps = DefaultVariantProps | CustomVariantProps;

export type InfoTagProps = Omit<InfoTagVariantProps, "variant"> &
  VariantProps &
  PropsWithChildren<BoxProps> & {
    size?: Size;
    title: string;
    description?: string;
    descriptionProps?: BoxProps;
    titleProps?: BoxProps;
    disabled?: boolean;
    foregroundColor?: string;
    customIconVariant?: Variant;
    useLineText?: boolean;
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
 * If required, you can also override the colors and icons in these line tags:
 *
 * ```tsx
 * <InfoTag
 *  variant="custom"
 *  customIconVariant="ferry"
 *  foregroundColor="#b4da55"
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
  useLineText = false,
  ...rest
}: InfoTagProps) => {
  const recipe = useSlotRecipe({ key: "infoTag" });

  const styles = recipe({
    size,
    disabled,
    ...rest,
  });

  function getLineIconProps(): LineIconProps {
    if (variant === "custom") {
      return {
        variant: "custom",
        foregroundColor: foregroundColor,
        customIconVariant: customIconVariant,
        size: size,
        disabled: disabled,
      };
    }
    return {
      variant: variant,
      size: size,
      disabled: disabled,
    };
  }

  const showTitle = title && !useLineText;

  return (
    <Box css={styles.container} {...rest}>
      {useLineText ? (
        <LineText
          title={title}
          variant={variant === "custom" ? "train" : variant}
          size={size}
          disabled={disabled}
          titleProps={titleProps}
        />
      ) : (
        <LineIcon {...getLineIconProps()} />
      )}
      <Box css={styles.textContainer}>
        {showTitle && (
          <Box as="span" css={styles.title} {...titleProps}>
            {title}
          </Box>
        )}
        {showTitle && description && " "}
        {description && (
          <Box as="span" css={styles.description} {...descriptionProps}>
            {description}
          </Box>
        )}
      </Box>
    </Box>
  );
};
