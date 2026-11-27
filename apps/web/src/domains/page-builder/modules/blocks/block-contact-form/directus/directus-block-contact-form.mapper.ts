import { toContentLink, toContentText } from "@/infra/directus";

import type { DirectusBlockContactForm, DirectusBlockMapper } from "../../../../types/directus-page-blocks.types";

export const toBlockContactFormData: DirectusBlockMapper<DirectusBlockContactForm> = (item, context) => {
  return {
    title: toContentText(item.title),
    content: toContentText(item.content),
    formTitle: toContentText(item.form_title),
    items: (item.items ?? []).flatMap((contact) =>
      contact
        ? [
            {
              title: toContentText(contact.title),
              description: toContentText(contact.description),
              links: (contact.links ?? []).flatMap((junction) => {
                const link = junction?.link_with_icon_id;

                return link
                  ? [
                      {
                        label: toContentText(link.label),
                        link: toContentLink(link.link, context),
                        iconLeft: toContentText(link.icon_left),
                        iconRight: toContentText(link.icon_right),
                      },
                    ]
                  : [];
              }),
            },
          ]
        : [],
    ),
  };
};
