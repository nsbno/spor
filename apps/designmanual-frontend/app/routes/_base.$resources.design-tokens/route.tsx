import { WarningOutline24Icon } from "@vygruppen/spor-icon-react";
import {
  Alert,
  Box,
  Brand,
  ClientOnly,
  Flex,
  Heading,
  Separator,
  Stack,
  Text,
} from "@vygruppen/spor-react";

import { useHeaderOffset } from "~/root/layout/HeaderOffsetContext";
import { useBrand } from "~/utils/brand";

import { RightSidebar } from "../_base/right-sidebar/RightSidebar";
import { AnimationTokens } from "./AnimationTokens";
import { BrandSwitcher } from "./BrandSwitcher";
import { BreakpointTokens } from "./BreakpointTokens";
import { ColorTokens } from "./color-tokens/ColorTokens";
import { LightmodeSwitch } from "./LightmodeSwitch";
import { OutlineTokens } from "./OutlineTokens";
import { RoundingTokens } from "./RoundingTokens";
import { ShadowTokens } from "./ShadowTokens";
import { SpacingTokens } from "./SpacingTokens";
import { TypographyTokens } from "./TypographyTokens";
import { ZIndexTokens } from "./ZIndexTokens";

export default function DesignTokensPage() {
  const headerOffset = useHeaderOffset();
  const brand = useBrand();

  const fallback = (
    <Flex gap="6" flexDirection="column" display="none">
      <Heading as="h2">Fargetokens</Heading>
      <Heading as="h2">Palett</Heading>
      <Heading as="h2">Typografi</Heading>
      <Heading as="h2">Avstander</Heading>
      <Heading as="h2">Avrunding</Heading>
      <Heading as="h2">Skygger</Heading>
      <Heading as="h2">Outlines</Heading>
      <Heading as="h2">Brekkpunkter</Heading>
      <Heading as="h2">Animasjon</Heading>
      <Heading as="h2">Z-indeks</Heading>
    </Flex>
  );
  return (
    <Flex gap={5} justifyContent="space-between">
      <Box flex={1} minWidth={0}>
        <Box paddingBottom="8">
          <Heading as="h1" variant="xl-display">
            Design tokens
          </Heading>
          <Stack paddingY={3}>
            <Text variant="sm">
              Design-tokens er alle verdiene som trengs for å bygge og
              vedlikeholde et designsystem. Disse verdiene kan representere alt
              som er definert i designet: en farge som en RGB-verdi,
              gjennomsiktighet som et tall, eller en enkel animasjon angitt med
              Bézier-koordinater. Vi bruker tokens i stedet for hardkodede
              verdier for å sikre fleksibilitet og konsistens på tvers av alle
              produktopplevelser.
            </Text>
            <Text variant="sm">
              Design-tokens er direkte integrert i komponentbiblioteket. De
              dekker ulike alternativer for skriftvekter, fargetemaer,
              komponenttilstander og mer.
            </Text>
          </Stack>

          <Flex gap="6" alignItems="end">
            <BrandSwitcher />
            <LightmodeSwitch />
          </Flex>

          {brand === Brand.VyUtvikling && (
            <Alert
              data-color="warning"
              icon={WarningOutline24Icon}
              title="Vy Utvikling is deprecated"
              role="status"
              aria-live="polite"
              marginTop={4}
            >
              The Vy Utvikling theme is deprecated and will be removed in a
              future major version. Use Vy Teknologi instead.
            </Alert>
          )}

          <Separator marginBottom={8} marginTop={4} />
          <ClientOnly fallback={fallback}>
            <Stack gap={9}>
              <ColorTokens />
              <TypographyTokens />
              <SpacingTokens />
              <RoundingTokens />
              <ShadowTokens />
              <OutlineTokens />
              <BreakpointTokens />
              <AnimationTokens />
              <ZIndexTokens />
            </Stack>
          </ClientOnly>
        </Box>

        <Box
          width="20%"
          display="none"
          position="fixed"
          overflow="auto"
          right={0}
          paddingTop={3}
          top={`${headerOffset}px`}
          transition="all .3s linear"
          height={`calc(100vh - ${headerOffset}px)`}
          css={{
            [`@media screen and (min-width: 1110px)`]: {
              display: "block",
            },
          }}
        >
          <RightSidebar />
        </Box>
      </Box>
      <Box
        width="20%"
        display="none"
        css={{
          [`@media screen and (min-width: 1110px)`]: {
            display: "block",
          },
        }}
      />
    </Flex>
  );
}
