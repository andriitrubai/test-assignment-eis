import type { EmptyStateFilesProps, EmptyStateRootProps } from "./empty-state.types";

export { EmptyStateRoot as Root } from "./empty-state-root.part";
export { EmptyStateFiles as Files } from "./empty-state-files.part";

export declare namespace Root {
  type Props = EmptyStateRootProps;
}

export declare namespace Files {
  type Props = EmptyStateFilesProps;
}
