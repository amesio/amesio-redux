/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import { createApi, defaultSerializeQueryArgs } from '@reduxjs/toolkit/query/react';
import { createBaseQuery } from './base-query';

/*
 * Module
 */

/**
 * TAG_TYPES
 *
 * Cache tag types derived from API resource groups.
 */
export const TAG_TYPES = [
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
export const api = createApi({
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
 * Pre-configured reducer, reducerPath, and middleware exports from the API slice.
 */
export const { reducer, reducerPath, middleware } = api;
