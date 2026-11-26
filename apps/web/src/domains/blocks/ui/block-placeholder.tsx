import { Container, Section, Stack, Typography } from "@eis/dds-ui";

import type { BlockKey } from "../models/block.model";

export type BlockPlaceholderProps = {
  blockKey: BlockKey;
  heading: "h1" | "h2";
  title: string | null;
  data: object;
};

const dataStyle = { margin: 0, whiteSpace: "pre-wrap", overflowWrap: "anywhere" } as const;

export const BlockPlaceholder = ({ blockKey, heading, title, data }: BlockPlaceholderProps) => {
  return (
    <Section data-block={blockKey}>
      <Container>
        <Stack direction="column" gap="sm">
          <Typography.Text size="sm" color="muted">
            {blockKey}
          </Typography.Text>
          {title === null ? null : <Typography.Heading component={heading}>{title}</Typography.Heading>}
          <pre style={dataStyle}>{JSON.stringify(data, null, 2)}</pre>
        </Stack>
      </Container>
    </Section>
  );
};
