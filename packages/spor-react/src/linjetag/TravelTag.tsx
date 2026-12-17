"use client";
import {
  Box,
  BoxProps,
  RecipeVariantProps,
  SystemStyleObject,
  useSlotRecipe,
} from "@chakra-ui/react";
import {
  ErrorFill18Icon,
  ErrorFill24Icon,
  InformationFill18Icon,
  InformationFill24Icon,
  WarningFill18Icon,
  WarningFill24Icon,
} from "@vygruppen/spor-icon-react";
import { PropsWithChildren } from "react";

import { travelTagSlotRecipe } from "../theme/slot-recipes/travel-tag";
import { LineIcon, LineIconProps } from "./LineIcon";
import { LineText } from "./LineText";
import type { Size, Variant } from "./types";

type TravelTagVariantProps = RecipeVariantProps<typeof travelTagSlotRecipe>;

type DeviationLevels = "critical" | "major" | "minor" | "info" | "none";

type DefaultVariantProps = {
  variant: Variant;
};

type CustomVariantProps = {
  variant: "custom";
  /** When variant="custom", the foreground (icon) color of the tag */
  foregroundColor: string;
  /** When variant="custom", the background color of the tag */
  backgroundColor: string;
  /** When variant="custom", this is the icon you want to display.
   * It should be one of the other variants
   */
  customIconVariant: Variant;
};

type VariantProps = DefaultVariantProps | CustomVariantProps;

export type TravelTagProps = Omit<TravelTagVariantProps, "variant"> &
  VariantProps &
  PropsWithChildren<BoxProps> & {
    size?: Size;
    title: string;
    description?: string;
    descriptionProps?: BoxProps;
    titleProps?: BoxProps;
    deviationLevel?: DeviationLevels;
    disabled?: boolean;
    foregroundColor?: string;
    customIconVariant?: Variant;
    hideIcon?: boolean; //Todo: need better prop name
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
    case "major":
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

function mapToLineTextSize(size: Size): "xs" | "sm" | "md" | "lg" {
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

//Todo: maybe call the prop "hideIcon" ?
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
  hideIcon = false,
  ...rest
}: TravelTagProps & {
  ref?: React.Ref<HTMLDivElement>;
}) {
  const recipie = useSlotRecipe({ key: "travelTag" });
  const styles = recipie({
    variant: variant === "custom" ? undefined : variant,
    size,
    deviationLevel,
  });

  function getLineIconProps(): LineIconProps {
    if (variant === "custom") {
      return {
        variant: "custom",
        foregroundColor: foregroundColor,
        customIconVariant: customIconVariant,
        size: size,
        disabled: disabled,
        target: "travelTag",
      };
    }
    return {
      variant: variant,
      size: size,
      disabled: disabled,
      target: "travelTag",
    };
  }

  const showTitle = title && !hideIcon;

  return (
    <Box
      css={styles.container}
      aria-disabled={disabled}
      ref={ref}
      backgroundColor={disabled ? undefined : backgroundColor}
      {...rest}
    >
      {hideIcon ? (
        <LineText
          title={title}
          variant={variant === "custom" ? "train" : variant}
          size={mapToLineTextSize(size)}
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
      {renderDeviationLevelIcon(deviationLevel, size, styles.deviationIcon)}
    </Box>
  );
};
