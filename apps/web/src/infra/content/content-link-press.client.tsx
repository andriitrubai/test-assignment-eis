"use client";

import { createContext, useCallback, useContext } from "react";

import { useRouter } from "@/infra/routing";

import { toContentLinkHref } from "./content-link-href";

import type { ReactNode } from "react";
import type { ContentLink } from "./content-link.schema";

export type ContentLinkActions = Partial<Record<Extract<ContentLink, { type: "action" }>["action"], () => void>>;

const ContentLinkActionsContext = createContext<ContentLinkActions>({});

type ContentLinkActionsProviderProps = {
  actions: ContentLinkActions;
  children?: ReactNode;
};

export const ContentLinkActionsProvider = ({ actions, children }: ContentLinkActionsProviderProps) => {
  return <ContentLinkActionsContext value={actions}>{children}</ContentLinkActionsContext>;
};

export const useContentLinkPress = () => {
  const router = useRouter();
  const actions = useContext(ContentLinkActionsContext);

  return useCallback(
    (link: ContentLink | null): (() => void) | undefined => {
      if (link?.type === "action") {
        return actions[link.action];
      }

      const href = toContentLinkHref(link);

      return href === null ? undefined : () => router.push(href);
    },
    [actions, router],
  );
};
