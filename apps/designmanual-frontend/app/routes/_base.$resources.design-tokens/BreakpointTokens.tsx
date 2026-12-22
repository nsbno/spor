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

export const BreakpointTokens = () => (
  <SharedTokenLayout title="Brekkpunkter">
    <BreakpointTokensTable />
  </SharedTokenLayout>
);

const BreakpointTokensTable = () => {
  const designTokens = useDesignTokens();

  if (!designTokens) return null;

  const breakpointTokens = Object.entries(designTokens.tokens.size.breakpoint);
  return (
    <Box>
      <Table disableHover>
        <TableHeader>
          <TableRow>
            <TableColumnHeader>Token</TableColumnHeader>
            <TableColumnHeader>Verdi</TableColumnHeader>
          </TableRow>
        </TableHeader>
        <TableBody>
          {breakpointTokens.map(([token, value]) => (
            <TableRow key={token}>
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
