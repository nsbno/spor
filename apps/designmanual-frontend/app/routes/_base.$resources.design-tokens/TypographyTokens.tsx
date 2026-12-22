import {
  Box,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableColumnHeader,
  TableHeader,
  TableRow,
  Text,
} from "@vygruppen/spor-react";
import { Fragment } from "react";

import { LinkableHeading } from "~/features/portable-text/LinkableHeading";

import { CopyTokenToClipboard } from "./CopyTokenToClipBoard";
import { SharedTokenLayout } from "./SharedTokenLayout";
import { remToPx, useDesignTokens } from "./utils";

export const TypographyTokens = () => (
  <SharedTokenLayout title="Typografi">
    <Stack gap={9}>
      <TypographyTokenTable viewportSize="mobile" title="Mobile" />
      <TypographyTokenTable viewportSize="desktop" title="Desktop" />
    </Stack>
  </SharedTokenLayout>
);

type TypographyTokenTableProps = {
  viewportSize: "mobile" | "desktop";
  title: string;
};

const TypographyTokenTable = ({
  viewportSize,
  title,
}: TypographyTokenTableProps) => {
  const designTokens = useDesignTokens();

  if (!designTokens) return null;

  const fontTokensList = Object.entries(
    designTokens.tokens.font.style,
  ).toReversed();

  return (
    <Box>
      <LinkableHeading variant="lg" as="h3">
        {title}
      </LinkableHeading>
      <Table disableHover>
        <TableHeader>
          <TableRow>
            <TableColumnHeader>Token</TableColumnHeader>
            <TableColumnHeader>Verdi</TableColumnHeader>
          </TableRow>
        </TableHeader>
        <TableBody>
          {fontTokensList.map(([token, value]) => (
            <Fragment key={token}>
              <TableRow>
                <TableCell>
                  <CopyTokenToClipboard copyValue={`"${token}"`}>
                    <Text variant={token}>{token}</Text>
                  </CopyTokenToClipboard>
                </TableCell>

                <TableCell>
                  {remToPx(value["font-size"][viewportSize])} /{" "}
                  {value["font-size"][viewportSize]}
                </TableCell>
              </TableRow>
            </Fragment>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
};
