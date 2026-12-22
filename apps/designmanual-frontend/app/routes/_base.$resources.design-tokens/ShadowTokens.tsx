import {
  Box,
  Code,
  Table,
  TableBody,
  TableCell,
  TableColumnHeader,
  TableHeader,
  TableRow,
  useColorMode,
} from "@vygruppen/spor-react";

import { CopyTokenToClipboard } from "./CopyTokenToClipBoard";
import { SharedTokenLayout } from "./SharedTokenLayout";
import { useDesignTokens } from "./utils";

export const ShadowTokens = () => (
  <SharedTokenLayout title="Skygger">
    <ShadowTokensTable />
  </SharedTokenLayout>
);

const ShadowTokensTable = () => {
  const designTokens = useDesignTokens();
  const { colorMode } = useColorMode();

  if (!designTokens) return null;

  const shadowTokens = Object.entries(designTokens.tokens.depth.shadow);

  const color = colorMode === "light" ? "_light" : "_dark";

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
          {shadowTokens.map(([token, value]) => (
            <TableRow key={token}>
              <TableCell>
                <Box width={8} height={8} boxShadow={token} borderRadius="xs" />
              </TableCell>
              <TableCell>
                <CopyTokenToClipboard>{token}</CopyTokenToClipboard>
              </TableCell>
              <TableCell>
                <Code>{value[color]}</Code>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
};
