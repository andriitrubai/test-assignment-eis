import { EndpointExtensionContext } from "@directus/extensions";

import { adminAccountability } from "../constants";
import { FullSnapshot } from "../types";
import createDataSnapshot from "./create-data-snapshot";

const createSnapshot = async (context: EndpointExtensionContext): Promise<FullSnapshot> => {
  const { services, getSchema } = context;
  const { SchemaService } = services;
  const schema = await getSchema();
  const schemaService = new SchemaService({
    accountability: adminAccountability,
    schema,
  });
  const schemaSnapshot = await schemaService.snapshot();
  const dataSnapshot = await createDataSnapshot(null, context);

  return {
    ...schemaSnapshot,
    data: dataSnapshot,
  };
};

export default createSnapshot;
