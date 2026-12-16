import { SettingsX1Outline24Icon } from "@vygruppen/spor-icon-react";
import {
  CardSelect,
  CardSelectContent,
  CardSelectTrigger,
  Stack,
  Switch,
  Text,
  useColorMode,
} from "@vygruppen/spor-react";

import { BrandSwitcher } from "~/features/brand-switcher/BrandSwitcher";

export const SiteSettings = () => {
  const { colorMode, toggleColorMode } = useColorMode();

  return (
    <CardSelect>
      <CardSelectTrigger
        icon={<SettingsX1Outline24Icon />}
        variant="ghost"
        withChevron={false}
        fontWeight="bold"
        minWidth="auto"
        title="Utseende"
      >
        <Text display={{ base: "none", lg: "block" }}>Utseende</Text>
      </CardSelectTrigger>
      <CardSelectContent>
        <Stack gap="4">
          <Text variant="sm">Endre utseendet på siden</Text>
          <Switch
            id="site-settings-dark-mode"
            size="sm"
            onChange={() => toggleColorMode()}
            defaultChecked={colorMode === "dark"}
            label="Mørk modus"
            whiteSpace="nowrap"
          />
          <BrandSwitcher />
        </Stack>
      </CardSelectContent>
    </CardSelect>
  );
};
