import { createClient } from "contentful";

const spaceId = process.env.CONTENTFUL_SPACE_ID;
const accessToken = process.env.CONTENTFUL_ACCESS_TOKEN;
const environment = process.env.CONTENTFUL_ENVIRONMENT || "master";

/**
 * The Contentful Delivery API client, or `null` when the required env vars
 * aren't set. Callers should fall back to default content in that case
 * rather than throw, so the app still runs before Contentful is configured.
 */
export const contentfulClient =
  spaceId && accessToken
    ? createClient({
        space: spaceId,
        accessToken,
        environment,
      })
    : null;
