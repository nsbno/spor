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
} from "@vygruppen/spor-react";
import { LoaderFunctionArgs, useLoaderData } from "react-router";

import { PortableText } from "~/features/portable-text/PortableText";
import { useHeaderOffset } from "~/root/layout/HeaderOffsetContext";
import { useBrand } from "~/utils/brand";
import { getClient } from "~/utils/sanity/client";
import { isDraftMode } from "~/utils/sanity/preview";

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
type SanityArticle = {
  title: string;
  slug: string;
  introduction?: unknown[];
  category?: {
    title: string;
    slug: string;
  };
  resourceLinks?: {
    linkType: "figma";
    url: string;
  };
  content: unknown[];
};

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const sanityClient = getClient();
  const draftMode = await isDraftMode(request);

  const article = await sanityClient.fetch<SanityArticle>(
    `*[_type == "article" && slug.current == "design-tokens"][0] {
        _id,
        title,
        "slug": slug.current,
        introduction,
        category->{
          title,
          "slug": slug.current
        },
        resourceLinks[linkType == "figma"],
        content[]{
          _type == 'reference' => @->,
          _type != 'reference' => @,
        }
      }`,
    {},
    { perspective: draftMode ? "previewDrafts" : "published" },
  );

  return {
    article,
  };
};

export default function DesignTokensPage() {
  const headerOffset = useHeaderOffset();
  const brand = useBrand();
  const { article } = useLoaderData<typeof loader>();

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
      <Box flex={1} minWidth={0} gap={4}>
        <Stack gap="4">
          <Heading as="h1" variant="xl-display">
            {article.title}
          </Heading>
          {article.introduction && (
            <Box marginBottom={2}>
              <PortableText value={article.introduction} />
            </Box>
          )}
          {article.content && (
            <Box marginBottom={4}>
              <PortableText value={article.content} />
            </Box>
          )}
        </Stack>

        <Flex marginTop="4" gap="6" alignItems="end">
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
            The Vy Utvikling theme is deprecated and will be removed in a future
            major version. Use Vy Teknologi instead.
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
