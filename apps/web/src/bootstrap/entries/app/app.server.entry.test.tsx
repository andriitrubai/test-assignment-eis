import { isValidElement } from "react";
import { assert, describe, expect, it } from "vitest";

import { DocumentShell } from "../document.shell";
import { AppServerEntry } from "./app.server.entry";

import type { App } from "@/infra/types";

describe("AppServerEntry", () => {
  it("renders the document shell in Estonian", () => {
    const element = AppServerEntry({ children: null });

    assert(isValidElement<App.DocumentShellProps>(element));
    expect(element.type).toBe(DocumentShell);
    expect(element.props.lang).toBe("et");
  });
});
