import { toContentButtons, toContentText } from "@/infra/directus";

import { isServiceStatus, isServiceType } from "../../block-services-catalog/lib/services-catalog-options";

import type { DirectusBlockHeroService, DirectusBlockMapper } from "../../../../types/directus-page-blocks.types";

export const toBlockHeroServiceData: DirectusBlockMapper<DirectusBlockHeroService> = (item, context) => {
  const serviceType = context.serviceDetails?.service_type;
  const serviceStatus = context.serviceDetails?.status;

  return {
    breadcrumbs: context.pageTrail.map(({ title, href }) => ({ title, href })),
    serviceType: isServiceType(serviceType) ? serviceType : null,
    serviceStatus: isServiceStatus(serviceStatus) ? serviceStatus : null,
    title: toContentText(item.title),
    content: toContentText(item.content),
    buttons: toContentButtons(item.buttons, context),
  };
};
