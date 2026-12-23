import "server-only";
import { cache } from "react";
import { getDatabase } from "../../../database/client";
import { publicPolicy } from "../../../database/catalogue";
import { AccountError } from "../../../database/account-input";
import { informationDefinition, resolveInformation } from "../storefront-information";

export const loadInformation = cache(async (key: string) => {
  const definition = informationDefinition(key);
  if (!definition) return null;
  return resolveInformation(definition, async publicationKey => {
    try { return await publicPolicy(await getDatabase(), publicationKey); }
    catch (error) {
      if (error instanceof AccountError && error.status === 404) return null;
      throw error;
    }
  });
});
