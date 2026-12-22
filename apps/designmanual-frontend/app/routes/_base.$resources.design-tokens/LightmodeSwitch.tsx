import { ClientOnly } from "@chakra-ui/react";
import {
  ColorMode,
  Tabs,
  TabsList,
  TabsTrigger,
  useColorMode,
} from "@vygruppen/spor-react";

export const LightmodeSwitch = () => {
  const { colorMode, setColorMode } = useColorMode();

  return (
    <ClientOnly>
      <Tabs
        variant="accent"
        size="md"
        value={String(colorMode)}
        onValueChange={(v) => setColorMode(v.value as ColorMode)}
      >
        <TabsList onChange={(v) => console.log(v)}>
          <TabsTrigger value="light">Lys</TabsTrigger>

          <TabsTrigger value="dark">Mørk</TabsTrigger>
        </TabsList>
      </Tabs>
    </ClientOnly>
  );
};
