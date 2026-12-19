/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import {
  type Api,
  type BaseQueryFn,
  type coreModuleName,
  createApi,
  defaultSerializeQueryArgs,
  type EndpointDefinitions,
  type reactHooksModuleName,
} from '@reduxjs/toolkit/query/react';
// Nothing is used from it here: RTK Query's React module imports react-redux,
// an optional peer of @reduxjs/toolkit, and Deno resolves an optional peer
// only when the importing graph names the package itself. Under Node.js and a
// bundler it is the copy the application already installs.
import 'react-redux';
import {
  type BaseQueryArgs,
  type BaseQueryError,
  type BaseQueryExtraOptions,
  createBaseQuery,
} from './base-query.ts';

/*
 * Module types
 */

/**
 * The base query every endpoint sends through: an SDK command in, its answer
 * or a `BaseQueryError` out.
 */
export type AmesioBaseQuery = BaseQueryFn<BaseQueryArgs, unknown, BaseQueryError, BaseQueryExtraOptions>;

/**
 * The slice's key in the store.
 */
export type ReducerPath = 'amesioPublicApi';

/**
 * The API slice with the given endpoints, and RTK Query's core and React
 * hooks modules: `api` has none, each resource's handle its own. Written out
 * rather than inferred, so the slice's type is part of the package's declared
 * API (JSR publishes no inferred export type).
 */
export type AmesioApi<Definitions extends EndpointDefinitions = {}> = Api<
  AmesioBaseQuery,
  Definitions,
  ReducerPath,
  TagType,
  typeof coreModuleName | typeof reactHooksModuleName
>;

/*
 * Module
 */

/**
 * TAG_TYPES
 *
 * Cache tag types derived from API resource groups.
 */
export const TAG_TYPES: readonly ['Apps', 'Events', 'Finance', 'Staff', 'Users', 'Webhooks', 'Workspaces'] = [
  'Apps',
  'Events',
  'Finance',
  'Staff',
  'Users',
  'Webhooks',
  'Workspaces',
] as const;

/**
 * Union type of all valid cache tag type strings.
 */
export type TagType = typeof TAG_TYPES[number];

/**
 * api
 *
 * Empty API slice for the `public` domain.
 * Endpoints are injected per-resource via `api.injectEndpoints()` for tree-shaking.
 * Uses the Amesio TypeScript SDK (`@amesio/typescript`) as the HTTP transport.
 *
 * @see https://amesio.com/business/docs/api
 */
export const api: AmesioApi = createApi({
  reducerPath: 'amesioPublicApi',
  baseQuery: createBaseQuery(),
  tagTypes: [...TAG_TYPES],
  // Cache key excludes `headers` (auth / content-type — never query semantics) and
  // normalizes an absent arg to `{}`, so `useX()`, `useX({})`, and `useX({ headers })`
  // all resolve to ONE cache entry and share a single request. Without this,
  // inconsistent args across call sites (e.g. `undefined` vs `{}`) silently create
  // separate cache entries and duplicate the request for the same data.
  serializeQueryArgs: (params) => {
    const rest = { ...(params.queryArgs ?? {}) as Record<string, unknown> };
    delete rest['headers'];

    return defaultSerializeQueryArgs({ ...params, queryArgs: rest });
  },
  // Stale-while-revalidate, app-wide. Entries stay in memory for the session
  // (RTK's 60s default evicted a screen's data the moment it lost its last
  // subscriber, so every navigation paid a spinner), and a mount refetches in
  // the background once the entry is older than the window below — not on
  // every mount, which handed every screen a new data identity per navigation
  // for nothing. An entry restored from disk keeps its real fulfilled time, so
  // a stale one is refetched by the first screen to mount. With the offline
  // interceptor installed, a refetch while offline is served from the cache
  // instead of failing.
  keepUnusedDataFor: 6 * 60 * 60,
  refetchOnMountOrArgChange: 30,
  endpoints: () => ({}),
});

/**
 * The slice's reducer, to mount at `reducerPath`.
 */
export const reducer: AmesioApi['reducer'] = api.reducer;

/**
 * The slice's key in the store.
 */
export const reducerPath: ReducerPath = api.reducerPath;

/**
 * The slice's middleware, to add to the store's.
 */
export const middleware: AmesioApi['middleware'] = api.middleware;
