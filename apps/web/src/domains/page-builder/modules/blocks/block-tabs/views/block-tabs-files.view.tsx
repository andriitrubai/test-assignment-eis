import { Typography } from "@eis/dds-ui";

import { RichContent } from "@/infra/content/index.server";

import { BlockTabsFileCardView } from "./block-tabs-file-card.view";
import { blockTabsViewStyles as styles } from "./block-tabs.view.styles";

import type { BlockAttachmentsFileData } from "../../block-attachments/block-attachments.schema";

type BlockTabsFilesViewProps = {
  title: string | null;
  content: string | null;
  files: BlockAttachmentsFileData[];
};

export const BlockTabsFilesView = ({ title, content, files }: BlockTabsFilesViewProps) => (
  <div className={styles.section}>
    {title !== null && (
      <Typography.Heading component="h4" size="xs">
        {title}
      </Typography.Heading>
    )}
    <RichContent html={content} preset="base" className={styles.lead} />
    <div className={styles.files}>
      {files.map((file, index) => (
        <BlockTabsFileCardView key={`${index}-${file.href}`} file={file} />
      ))}
    </div>
  </div>
);
