import { BoxProps, Stack } from "@vygruppen/spor-react";

import { LinkableHeading } from "~/features/portable-text/LinkableHeading";

import { SharedTokenLayout } from "../SharedTokenLayout";
import { ColorTable } from "./ColorTable";
import { PaletteTable } from "./PaletteTable";

export function ColorTokens(props: BoxProps) {
  return (
    <SharedTokenLayout {...props} title="Fargetokens">
      <Stack gap="6">
        <ColorTable colorKey="bg" name="Background" />
        <ColorTable colorKey="text" name="Text" />
        <ColorTable colorKey="icon" name="Icon" />
        <ColorTable colorKey="outline" name="Outline" />
        <ColorTable colorKey="surface" name="Surface" />

        <LinkableHeading as="h2" variant="xl-display" marginBottom={2}>
          Palett
        </LinkableHeading>

        <PaletteTable colorKey="grey" />
        <PaletteTable colorKey="green" />
        <PaletteTable colorKey="blue" />
        <PaletteTable colorKey="yellow" />
        <PaletteTable colorKey="orange" />
        <PaletteTable colorKey="red" />
        <PaletteTable colorKey="teal" />
        <PaletteTable colorKey="pink" />
        <PaletteTable colorKey="violet" />
        <PaletteTable colorKey="white" />
        <PaletteTable colorKey="black" />
      </Stack>
    </SharedTokenLayout>
  );
}
