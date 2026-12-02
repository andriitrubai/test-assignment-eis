import { describe, expect, it } from "vitest";

import { toDirectusPreviewHeaders } from "./directus-preview.server";

describe("toDirectusPreviewHeaders", () => {
  it("sends the editor token with the browser identity", () => {
    expect(toDirectusPreviewHeaders({ token: "a.b.c", clientIp: "203.0.113.9", userAgent: "Browser/1.0" })).toEqual({
      authorization: "Bearer a.b.c",
      "x-preview-client-ip": "203.0.113.9",
      "x-preview-user-agent": "Browser/1.0",
    });
  });
});
