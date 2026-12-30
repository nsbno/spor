import { DownloadOutline24Icon } from "@vygruppen/spor-icon-react";
import { Box, Button, Heading, Separator, Stack } from "@vygruppen/spor-react";
import { LoaderFunctionArgs, useLoaderData } from "react-router";

import { PortableText } from "~/features/portable-text/PortableText";
import { getClient } from "~/utils/sanity/client";
import { isDraftMode } from "~/utils/sanity/preview";

import { SearchBar } from "./SearchBar";
import { SearchFilterProvider } from "./SearchFilterContext";
import { SearchResults } from "./SearchResults";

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
    `*[_type == "article" && slug.current == "icon-library"][0] {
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

export default function IconsPage() {
  const { article } = useLoaderData<typeof loader>();
  return (
    <Stack gap={4}>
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
      <Box maxWidth={["100%", null, null, "50%"]} marginX="auto">
        <Button
          variant="primary"
          as="a"
          size="md"
          leftIcon={<DownloadOutline24Icon />}
          download="all-icons.zip"
          href="/resources/icon-library/all-icons.zip"
        >
          Last ned alle ikoner
        </Button>
      </Box>
      <Separator />
      <SearchFilterProvider>
        <SearchBar />
        <SearchResults />
      </SearchFilterProvider>
    </Stack>
  );
}
