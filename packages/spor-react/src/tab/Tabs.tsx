"use client";
import {
  RecipeVariantProps,
  Tabs as ChakraTabs,
  TabsRootProps as ChakraTabsRootProps,
  TabsTriggerProps as ChakraTabsTriggerProps,
} from "@chakra-ui/react";
import { Children, PropsWithChildren } from "react";

import { tabsSlotRecipe } from "../theme/slot-recipes/tabs";

type TabsVariantProps = RecipeVariantProps<typeof tabsSlotRecipe>;

/**
 * Tabs are used to organize content into different sections.
 * They are used to display different types of content in the same space.
 *
 * @example
 * ```tsx
 * <Tabs defaultValue="coming" fitted>
 *  <TabsList>
 *    <TabsTrigger value="coming">
 *      Kommende
 *    </TabsTrigger>
 *    <TabsTrigger value="completed">
 *      Fullført
 *    </TabsTrigger>
 *    <TabsTrigger value="cancelled">
 *      Avbestilt
 *    </TabsTrigger>
 *  </TabsList>
 *  <TabsContent value="coming">
 *    <Heading>Kommende</heading>
 *    <Text>Kommende billeter</Text>
 *  </TabsContent>
 *  <TabsContent value="completed">
 *    <Heading>Fullført</heading>
 *    <Text>Fullført billeter</Text>
 *  </TabsContent>
 *  <TabsContent value="cancelled">
 *    <Heading>Avbestilt</heading>
 *    <Text>Avbestilte billeter</Text>
 *  </TabsContent>
 * </Tabs>
 * ```
 */

export type TabsProps = Exclude<
  ChakraTabsRootProps,
  "colorPalette" | "orientation"
> &
  PropsWithChildren<TabsVariantProps> & {
    /** Defaults to `core` */
    variant?: "core" | "accent" | "floating";
    type?: "line" | "enclosed";
    /** Defaults to `sm` */
    size?: "xs" | "sm" | "md" | "lg";
    /** If Tabs should take up the full width or not. Defaults to `false` */
    fitted?: boolean;
    /** Defaults to `start` */
    justify?: "start" | "center" | "end";
  };
export const Tabs = ({
  ref,
  ...props
}: TabsProps & {
  ref?: React.Ref<HTMLDivElement>;
}) => {
  const { variant = "core", size = "sm", type = "enclosed" } = props;
  return (
    <ChakraTabs.Root
      {...props}
      ref={ref}
      variant={variant}
      type={type}
      size={size}
    />
  );
};

export const TabsList = ChakraTabs.List;
/**
 * Text children are wrapped in a span carrying the label as `data-text`.
 * The recipe uses it to reserve the bold width, so selecting a tab doesn't shift its siblings.
 */
export const TabsTrigger = ({
  children,
  ...props
}: ChakraTabsTriggerProps & { ref?: React.Ref<HTMLButtonElement> }) => (
  <ChakraTabs.Trigger {...props}>
    {Children.map(children, (child) =>
      typeof child === "string" ? (
        <span data-text={child}>{child}</span>
      ) : (
        child
      ),
    )}
  </ChakraTabs.Trigger>
);
export const TabsIndicator = ChakraTabs.Indicator;
export const TabsContent = ChakraTabs.Content;
