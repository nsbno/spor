import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableColumnHeader,
  TableHeader,
  TableRow,
} from "@vygruppen/spor-react";

import { CopyTokenToClipboard } from "./CopyTokenToClipBoard";
import { SharedTokenLayout } from "./SharedTokenLayout";
import { remToPx, useDesignTokens } from "./utils";

export const RoundingTokens = () => (
  <SharedTokenLayout title="Avrunding">
    <RoundingTokensTable />
  </SharedTokenLayout>
);

const RoundingTokensTable = () => {
  const designTokens = useDesignTokens();

  if (!designTokens) return null;

  const roundingTokens = Object.entries(
    designTokens.tokens.size["border-radius"],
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
          {roundingTokens.map(([token, value]) => (
            <TableRow key={token}>
              <TableCell>
                <Box
                  width="150px"
                  height="72px"
                  borderRadius={token}
                  border="md"
                  backgroundColor="surface.accent"
                  borderColor="outline"
                />
              </TableCell>

              <TableCell>
                <CopyTokenToClipboard>{token}</CopyTokenToClipboard>
              </TableCell>

              <TableCell>
                {remToPx(value)} / {value}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
};
