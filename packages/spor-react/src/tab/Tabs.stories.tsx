import { Meta, StoryObj } from "@storybook/react";
import {
  FolderFill18Icon,
  FolderFill24Icon,
  FolderOutline18Icon,
  FolderOutline24Icon,
} from "@vygruppen/spor-icon-react";
import { Badge, Box } from "@vygruppen/spor-react";
import { useState } from "react";

import { Tabs, TabsList, TabsProps, TabsTrigger } from "./Tabs";

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  args: {
    variant: "core",
    type: "enclosed",
    size: "sm",
    fitted: false,
    justify: "start",
  },
  argTypes: {
    variant: { control: "select", options: ["core", "accent", "floating"] },
    type: { control: "select", options: ["line", "enclosed"] },
    size: { control: "select", options: ["xs", "sm", "md", "lg"] },
    fitted: { control: "boolean" },
    justify: { control: "select", options: ["start", "center", "end"] },
  },
} satisfies Meta<typeof Tabs>;

export default meta;

type Story = StoryObj<typeof meta>;

const variants = ["core", "accent", "floating"] as const;
const types = ["line", "enclosed"] as const;
const sizes = ["xs", "sm", "md", "lg"] as const;

// The story renders every value of these props, so a control for them would do nothing.
const disableControls = (...properties: (keyof TabsProps)[]) =>
  Object.fromEntries(
    properties.map((property) => [property, { control: false }]),
  );

const StoryTabs = (props: TabsProps) => (
  <Tabs defaultValue="coming" {...props}>
    <TabsList>
      <TabsTrigger value="coming">Kommende</TabsTrigger>
      <TabsTrigger value="completed">Fullført</TabsTrigger>
      <TabsTrigger value="cancelled">Avbestilt</TabsTrigger>
    </TabsList>
  </Tabs>
);

export const Default: Story = {
  render: (arguments_) => <StoryTabs {...arguments_} />,
};

export const Variants: Story = {
  argTypes: disableControls("variant"),
  render: (arguments_) => (
    <Box display="flex" flexDirection="column" gap={8}>
      {variants.map((variant) => (
        <Box key={variant}>
          <Box fontWeight="bold" marginBottom={2}>
            {variant}
          </Box>
          <StoryTabs {...arguments_} variant={variant} />
        </Box>
      ))}
    </Box>
  ),
};

export const Types: Story = {
  argTypes: disableControls("type"),
  render: (arguments_) => (
    <Box display="flex" flexDirection="column" gap={8}>
      {types.map((type) => (
        <Box key={type}>
          <Box fontWeight="bold" marginBottom={2}>
            {type}
          </Box>
          <StoryTabs {...arguments_} type={type} />
        </Box>
      ))}
    </Box>
  ),
};

export const Sizes: Story = {
  argTypes: disableControls("size"),
  render: (arguments_) => (
    <Box display="flex" flexDirection="column" gap={8}>
      {sizes.map((size) => (
        <Box key={size}>
          <Box fontWeight="bold" marginBottom={2}>
            {size}
          </Box>
          <StoryTabs {...arguments_} size={size} />
        </Box>
      ))}
    </Box>
  ),
};

const tabValues = ["coming", "completed", "cancelled"] as const;
const tabLabels = {
  coming: "Kommende",
  completed: "Fullført",
  cancelled: "Avbestilt",
};

type IconTabsProps = Omit<TabsProps, "children" | "value" | "onValueChange">;

const IconTabs = ({ size = "sm", ...props }: IconTabsProps) => {
  const [value, setValue] = useState<string>("coming");
  const small = size === "xs" || size === "sm";
  const FillIcon = small ? FolderFill18Icon : FolderFill24Icon;
  const OutlineIcon = small ? FolderOutline18Icon : FolderOutline24Icon;

  return (
    <Tabs
      {...props}
      size={size}
      value={value}
      onValueChange={(details) => setValue(details.value)}
    >
      <TabsList>
        {tabValues.map((tab) => (
          <TabsTrigger key={tab} value={tab}>
            {value === tab ? <FillIcon /> : <OutlineIcon />}
            {tabLabels[tab]}
            <Badge
              size={small ? "sm" : "md"}
              height={small ? "18px" : "24px"}
              minWidth={small ? "18px" : "24px"}
            >
              1
            </Badge>
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
};

export const WithIcons: Story = {
  render: (arguments_) => <IconTabs {...arguments_} />,
};

export const IconSizes: Story = {
  argTypes: disableControls("size"),
  render: (arguments_) => (
    <Box display="flex" flexDirection="column" gap={8}>
      {sizes.map((size) => (
        <Box key={size}>
          <Box fontWeight="bold" marginBottom={2}>
            {size}
          </Box>
          <IconTabs {...arguments_} size={size} />
        </Box>
      ))}
    </Box>
  ),
};
