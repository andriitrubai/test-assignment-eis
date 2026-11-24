import type { Metadata as NextMetadata } from "next";
import type { PropsWithChildren, ReactNode } from "react";
import type { AppRoutes, LayoutRoutes } from "@next-generated/routes";

export namespace App {
  export type EntryProps<P = unknown> = PropsWithChildren<P>;

  export type Entry<P = unknown> = (props: EntryProps<P>) => ReactNode;

  export type ProviderProps<P = unknown> = PropsWithChildren<P>;

  export type Provider<P = unknown> = (props: ProviderProps<P>) => ReactNode;

  export type DocumentShellProps = PropsWithChildren<{
    lang?: string;
    className?: string;
  }>;

  export type DocumentShell = (props: DocumentShellProps) => ReactNode;

  export type PageProps<Route extends AppRoutes> = globalThis.PageProps<Route>;

  export type Page<Route extends AppRoutes> = (props: PageProps<Route>) => ReactNode | Promise<ReactNode>;

  export type LayoutProps<Route extends LayoutRoutes> = globalThis.LayoutProps<Route>;

  export type Layout<Route extends LayoutRoutes> = (props: LayoutProps<Route>) => ReactNode | Promise<ReactNode>;

  export type Metadata = NextMetadata;
}
