const pageIdPattern = /^[1-9]\d{0,15}$/;

export const isPreviewPageId = (value: string): boolean => pageIdPattern.test(value);

export const toFrontendPreviewUrl = (webPublicUrl: string, pageId: string): string | null => {
  if (!isPreviewPageId(pageId)) return null;

  try {
    const url = new URL(webPublicUrl.trim());

    if (url.protocol !== "http:" && url.protocol !== "https:") return null;

    const path = url.pathname.replace(/\/$/, "");

    return `${url.origin}${path}/api/preview/pages/${pageId}`;
  } catch {
    return null;
  }
};

export const toFrontendRedirectUrl = (webPublicUrl: string, pageId: string): string | null => {
  const previewUrl = toFrontendPreviewUrl(webPublicUrl, pageId);

  return previewUrl === null ? null : `${previewUrl}?redirect=1`;
};

const escapeHtml = (value: string): string => {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
};

export const toPreviewPostDocument = (action: string, fields: Readonly<Record<string, string>>): string => {
  const inputs = Object.entries(fields)
    .map(([name, value]) => `<input type="hidden" name="${escapeHtml(name)}" value="${escapeHtml(value)}">`)
    .join("");

  return `<!doctype html><html><head><meta charset="utf-8"><title>Preview</title></head><body><form method="post" action="${escapeHtml(action)}">${inputs}</form><script>document.forms[0].submit()</script></body></html>`;
};
