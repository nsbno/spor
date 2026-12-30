import { Box, Button, slugify, Stack, Text } from "@vygruppen/spor-react";
import { Link, useLocation } from "react-router";

import { useHeadingsMenu } from "~/utils/useHeadingsMenu";

export const RightSidebar = () => {
  const rawHeadingsMenu = useHeadingsMenu();
  const onThisPageLinks = rawHeadingsMenu;
  const location = useLocation();
  const isSpor = location.pathname.includes("spor");

  return (
    <Stack gap={1} as="nav" paddingLeft="3">
      <Text fontWeight="bold" marginLeft={2}>
        {isSpor ? "On this page" : "På denne siden"}
      </Text>
      <Stack gap={1} as="ol">
        {onThisPageLinks?.map((section) => (
          <Box as="li" key={section.title}>
            <Button variant="ghost" size="sm" asChild>
              <Link to={`#${slugify(section.title)}`}>{section.title}</Link>
            </Button>
          </Box>
        ))}
      </Stack>
    </Stack>
  );
};
