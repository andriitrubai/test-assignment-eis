import type { PageNode } from "../models/page-tree.model";

export type PagesRepository = {
  findPublishedNodes: () => Promise<PageNode[]>;
};
