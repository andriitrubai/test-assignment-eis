import type { ApiExtensionContext } from "@directus/extensions";

import { itemsServiceFactory } from "@eis/cms-common";

export const deleteExpiredContactRequests = async (context: ApiExtensionContext): Promise<void> => {
  try {
    const [requests] = await itemsServiceFactory(["contact_requests"], context);

    await requests.deleteByQuery(
      {
        filter: {
          retention_until: {
            _nnull: true,
            _lt: new Date().toISOString(),
          },
        },
      },
      { emitEvents: false },
    );
  } catch (error) {
    console.error("Contact request retention failed", error);
  }
};
