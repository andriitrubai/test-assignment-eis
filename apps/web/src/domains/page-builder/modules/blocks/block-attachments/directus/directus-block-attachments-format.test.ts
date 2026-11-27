import { describe, expect, it } from "vitest";

import { toFileFormat } from "./directus-block-attachments-format";

describe("toFileFormat", () => {
  it("takes the extension of the file name in upper case", () => {
    expect(toFileFormat("Volikirja näidis.docx", "application/octet-stream")).toBe("DOCX");
    expect(toFileFormat("report.Pdf", null)).toBe("PDF");
  });

  it("falls back to the MIME type when the name has no extension", () => {
    expect(toFileFormat("Infotunni Slaidid", "application/pdf")).toBe("PDF");
    expect(toFileFormat(null, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")).toBe("XLSX");
  });

  it("gives null for an unknown type", () => {
    expect(toFileFormat("Volikirja Näidis", "application/octet-stream")).toBeNull();
    expect(toFileFormat(null, null)).toBeNull();
  });
});
