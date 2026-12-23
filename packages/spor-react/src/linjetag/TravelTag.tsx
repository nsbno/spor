"use client";
import {
  Box,
  BoxProps,
  RecipeVariantProps,
  SystemStyleObject,
  useSlotRecipe,
} from "@chakra-ui/react";
import {
  CautionFill18Icon,
  CautionFill24Icon,
  ErrorFill18Icon,
  ErrorFill24Icon,
  InformationFill18Icon,
  InformationFill24Icon,
  WarningFill18Icon,
  WarningFill24Icon,
} from "@vygruppen/spor-icon-react";
import { PropsWithChildren } from "react";

import { travelTagSlotRecipe } from "../theme/slot-recipes/travel-tag";
import { LineIcon } from "./LineIcon";
import type { TagProps } from "./types";

type TravelTagVariantProps = RecipeVariantProps<typeof travelTagSlotRecipe>;

type DeviationLevels = "critical" | "major" | "minor" | "info" | "none";

export type TravelTagProps = TagProps &
  BoxProps &
  PropsWithChildren<TravelTagVariantProps> & {
    deviationLevel?: DeviationLevels;
    disabled?: boolean;
    foregroundColor?: string;
    /**
     * Needs to be defined if variant is custom
     */
    backgroundColor?: string;
    /**
     * Define a custom icon variant
     */
    customIconVariant?: string;
  };

/**
 * A travel tag component.
 *
 * Shows a line icon, a title and an optional description.
 *
 * ```tsx
 * <TravelTag variant="subway" title="3" description="Ringen" />
 * ```
 *
 * They support three different sizes - `sm`, `md` and `lg`.
 *
 * You can also render them with a deviation level to indicate an extra focus:
 *
 * You can add a "disabled" prop to the tag to make it look disabled (grey)
 *
 * ```tsx
 * <TravelTag
 *   variant="subway"
 *   title="3"
 *   description="Ringen"
 *   size="lg"
 *   deviationLevel="critical"
 * />
 * ```
 *
 * Travel tags can be clickable by passing an `as="button"` prop. They can also be disabled.
 *
 * ```tsx
 * <TravelTag
 *  as="button"
 *  onClick={handleClick}
 *  variant="subway"
 *  title="3"
 *  description="Ringen"
 * />
 * ```
 *
 * If required, you can also override the colors and icons in these travel tags:
 *
 * ```tsx
 * <TravelTag
 *   variant="custom"
 *   customIconVariant="ferry"
 *   foregroundColor="#b4da55"
 *   backgroundColor="#c0ffee"
 *   title="3"
 *   description="Ringen"
 * />
 * ```
 *
 * @see https://spor.vy.no/components/line-tags
 */

function renderDeviationLevelIcon(
  deviationLevel: DeviationLevels,
  size: TravelTagProps["size"],
  css: SystemStyleObject,
) {
  switch (deviationLevel) {
    case "critical": {
      return size === "lg" ? (
        <ErrorFill24Icon color="icon.critical.highlight" css={css} />
      ) : (
        <ErrorFill18Icon color="icon.critical.highlight" css={css} />
      );
    }
    case "major": {
      return size === "lg" ? (
        <CautionFill24Icon color="icon.caution.highlight" css={css} />
      ) : (
        <CautionFill18Icon color="icon.caution.highlight" css={css} />
      );
    }
    case "minor": {
      return size === "lg" ? (
        <WarningFill24Icon color="icon.warning.highlight" css={css} />
      ) : (
        <WarningFill18Icon color="icon.warning.highlight" css={css} />
      );
    }
    case "info": {
      return size === "lg" ? (
        <InformationFill24Icon color="icon.info.highlight" css={css} />
      ) : (
        <InformationFill18Icon color="icon.info.highlight" css={css} />
      );
    }
    default: {
      return null;
    }
  }
}

export const TravelTag = function TravelTag({
  ref,
  variant,
  size = "md",
  deviationLevel = "none",
  title,
  description,
  disabled,
  foregroundColor,
  backgroundColor,
  customIconVariant,
  descriptionProps,
  titleProps,
  ...rest
}: TravelTagProps & {
  ref?: React.Ref<HTMLDivElement>;
}) {
  const recipie = useSlotRecipe({ key: "travelTag" });
  const styles = recipie({
    variant,
    size,
    deviationLevel,
  });

  return (
    <Box
      css={styles.container}
      aria-disabled={disabled}
      ref={ref}
      backgroundColor={backgroundColor}
      {...rest}
    >
      <LineIcon
        variant={variant}
        size={size}
        foregroundColor={foregroundColor}
        backgroundColor={backgroundColor}
        customIconVariant={customIconVariant}
        disabled={disabled}
        target="travelTag"
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        {...(rest as any)} //Find a way to not use any here
      />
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
      {renderDeviationLevelIcon(deviationLevel, size, styles.deviationIcon)}
    </Box>
  );
};
