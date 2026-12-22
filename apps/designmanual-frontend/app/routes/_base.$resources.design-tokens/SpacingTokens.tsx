import {
  Box,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableColumnHeader,
  TableHeader,
  TableRow,
} from "@vygruppen/spor-react";
import { Fragment } from "react";

import { CopyTokenToClipboard } from "./CopyTokenToClipBoard";
import { SharedTokenLayout } from "./SharedTokenLayout";
import { remToPx, useDesignTokens } from "./utils";

export const SpacingTokens = () => (
  <SharedTokenLayout title="Avstander">
    <Stack gap={9}>
      <SpacingTokensTable />
    </Stack>
  </SharedTokenLayout>
);

const SpacingTokensTable = () => {
  const designTokens = useDesignTokens();

  if (!designTokens) return null;

  const spacingTokens = Object.entries(
    designTokens.tokens.size.spacing,
  ).toSorted(
    ([keyA], [keyB]) => Number.parseFloat(keyA) - Number.parseFloat(keyB),
  );

  return (
    <Box>
      <Table disableHover>
        <TableHeader>
          <TableRow>
            <TableColumnHeader>Eksempel</TableColumnHeader>
            <TableColumnHeader>Token</TableColumnHeader>
            <TableColumnHeader>Verdi</TableColumnHeader>
          </TableRow>
        </TableHeader>
        <TableBody>
          {spacingTokens.map(([token, variable]) => (
            <Fragment key={token}>
              <TableRow>
                <TableCell>
                  <Box
                    width={variable as string}
                    height={variable as string}
                    backgroundColor="surface.highlight"
                  />
                </TableCell>
                <TableCell>
                  <CopyTokenToClipboard>{token}</CopyTokenToClipboard>
                </TableCell>
                <TableCell>
                  {remToPx(variable)} / {variable}
                </TableCell>
              </TableRow>
            </Fragment>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
};
