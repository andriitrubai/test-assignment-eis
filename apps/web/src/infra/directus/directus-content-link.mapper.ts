import { toContentText } from "./directus-content-text.mapper";

import type { DirectusContentLink, DirectusContentMapperContext } from "./directus-content.types";

export const toContentLink = (link: DirectusContentLink | null | undefined, context: DirectusContentMapperContext) => {
  if (!link) {
    return null;
  }

  if (link.type === "raw_url") {
    const href = toContentText(link.raw_url);

    return href === null ? null : { type: "url", href };
  }

  if (link.type === "phone") {
    const phone = toContentText(link.raw_url)?.replace(/\s+/g, "") ?? "";

    return phone === "" ? null : { type: "phone", href: `tel:${phone}` };
  }

  if (link.type === "email") {
    const email = toContentText(link.raw_url);

    return email === null ? null : { type: "email", href: `mailto:${email}` };
  }

  if (link.type === "page") {
    const href = link.page ? context.resolvePagePath(link.page.id, context.locale) : null;

    return href === null ? null : { type: "page", href };
  }

  if (link.type === "contact_us_popup") {
    return { type: "action", action: "contact-popup" };
  }

  return null;
};
