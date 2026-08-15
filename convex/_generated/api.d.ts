/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as advisory from "../advisory.js";
import type * as auth from "../auth.js";
import type * as content from "../content.js";
import type * as donations from "../donations.js";
import type * as partners from "../partners.js";
import type * as programme from "../programme.js";
import type * as registrations from "../registrations.js";
import type * as seed from "../seed.js";
import type * as settings from "../settings.js";
import type * as speakers from "../speakers.js";
import type * as storage from "../storage.js";
import type * as team from "../team.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  advisory: typeof advisory;
  auth: typeof auth;
  content: typeof content;
  donations: typeof donations;
  partners: typeof partners;
  programme: typeof programme;
  registrations: typeof registrations;
  seed: typeof seed;
  settings: typeof settings;
  speakers: typeof speakers;
  storage: typeof storage;
  team: typeof team;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {};
