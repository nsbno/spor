import {
  Box,
  Flex,
  Table,
  TableBody,
  TableCell,
  TableColumnHeader,
  TableHeader,
  TableRow,
} from "@vygruppen/spor-react";

import { LinkableHeading } from "~/features/portable-text/LinkableHeading";

import { CopyTokenToClipboard } from "../CopyTokenToClipBoard";
import { TokenColorKey, useDesignTokens } from "../utils/useDesignTokens";

type Props = {
  colorKey: TokenColorKey;
  name: string;
};

export const ColorTable = ({ name, colorKey }: Props) => {
  const designTokens = useDesignTokens();

  if (!designTokens?.tokens.themeColorTokens?.[colorKey]) return null;

  const { tokens, getFlattenedColors } = designTokens;

  const aliases = tokens.aliases;

  const colors = getFlattenedColors(colorKey);

  return (
    <Table size="md" colorPalette="white" tableLayout="auto" disableHover>
      <TableHeader>
        <TableRow>
          <TableColumnHeader>
            <LinkableHeading as="h3" variant="sm">
              {name}
            </LinkableHeading>
          </TableColumnHeader>
          <TableColumnHeader>Variable</TableColumnHeader>
          <TableColumnHeader>Value</TableColumnHeader>
        </TableRow>
      </TableHeader>
      <TableBody>
        {colors.map(({ name, value }) => {
          const alias = aliases.find(({ name }) => name === value);

          const tokenValue = `${colorKey}.${name}`.replace(".DEFAULT", "");

          return (
            <TableRow key={name} color="text">
              <TableCell maxWidth="20rem">
                <Flex gap="3" alignItems="center" overflow="hidden">
                  <Box
                    bg={tokenValue}
                    borderRadius="xs"
                    width="7"
                    height="7"
                    flexShrink={0}
                    border={
                      value.includes("white")
                        ? "1px solid rgba(0,0,0,0.40)"
                        : "none"
                    }
                  />

                  <CopyTokenToClipboard>{tokenValue}</CopyTokenToClipboard>
                </Flex>
              </TableCell>
              <TableCell>
                <CopyTokenToClipboard>{alias?.name}</CopyTokenToClipboard>
              </TableCell>
              <TableCell>
                <CopyTokenToClipboard>
                  {alias?.value ?? value}
                </CopyTokenToClipboard>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
};
