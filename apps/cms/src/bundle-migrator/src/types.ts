/* eslint-disable @typescript-eslint/no-explicit-any */

import { Snapshot } from "@directus/types";

export type DataSnapshot = { [collection: string]: Record<string, any> };
export type FullSnapshot = Snapshot & { data: DataSnapshot };
