import { isValidElement } from "react";
import { assert, describe, expect, it } from "vitest";

import { loadMessages } from "@/infra/localization";

import { DocumentShell } from "../document.shell";
import { AppServerEntry } from "./app.server.entry";

import type { App } from "@/infra/types";

describe("AppServerEntry", () => {
  it.each(["et", "en"] as const)("renders the document shell in %s", async (locale) => {
    const element = AppServerEntry({ children: null, locale, messages: await loadMessages(locale) });

    assert(isValidElement<App.DocumentShellProps>(element));
    expect(element.type).toBe(DocumentShell);
    expect(element.props.lang).toBe(locale);
  });
});
