import {
  Box,
  Code,
  Table,
  TableBody,
  TableCell,
  TableColumnHeader,
  TableHeader,
  TableRow,
} from "@vygruppen/spor-react";

import { CopyTokenToClipboard } from "./CopyTokenToClipBoard";
import { SharedTokenLayout } from "./SharedTokenLayout";
import { useDesignTokens } from "./utils";

export const AnimationTokens = () => (
  <SharedTokenLayout title="Animasjon">
    <AnimationTokensTable />
  </SharedTokenLayout>
);

const AnimationTokensTable = () => {
  const designTokens = useDesignTokens();

  if (!designTokens) return null;

  const animationTokens = Object.entries(designTokens.tokens.time.transition);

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
          {animationTokens.map(([token, value]) => (
            <TableRow key={token}>
              <TableCell>
                <Box
                  width="8"
                  height="8"
                  borderRadius="sm"
                  border="md"
                  backgroundColor="surface.accent"
                  borderColor="outline"
                  animation={`${value} infinite alternate`}
                  style={{
                    animationName: "exampleAnimation",
                  }}
                />
              </TableCell>
              <TableCell>
                <CopyTokenToClipboard>{token}</CopyTokenToClipboard>
              </TableCell>
              <TableCell>
                <Box>
                  <Code>{value}</Code>
                </Box>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <style>{`
        @keyframes exampleAnimation {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(10px);
          }
        }
      `}</style>
    </Box>
  );
};
