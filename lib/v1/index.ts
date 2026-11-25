/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

// Side-effect imports ensure injectEndpoints() runs for every resource,
// even when the consumer only imports `api` or `configure` (no hooks).
// Without these, bundlers like Turbopack may tree-shake the endpoint
// files and `api.endpoints.*` will be undefined at runtime.

import './endpoints/events';
import './endpoints/users';

/*
 * Module exports
 */

/** Core API slice, reducer, middleware, and cache tag constants. */
export {
  api,
  reducer,
  reducerPath,
  middleware,
  TAG_TYPES,
  type TagType,
} from './api';
/** SDK base query factory, configuration types, and the offline transport seam. */
export {
  configure,
  createBaseQuery,
  peekEpoch,
  peekRead,
  replayCommand,
  setInterceptor,
  subscribePeek,
  type BaseQueryArgs,
  type BaseQueryConfig,
  type BaseQueryError,
  type BaseQueryExtraOptions,
  type BaseQueryOptions,
  type InterceptContext,
  type OfflineEndpointMeta,
  type OfflineKind,
  type OnUnauthorized,
  type PeekAnswer,
  type PeekRead,
  type PrepareHeaders,
  type ReplayableCommand,
  type TransportInterceptor,
  type TransportResult,
} from './base-query';
/** Re-exports all endpoint input/output types. */
export * from './types';
/** Re-exports each resource's RTK Query hooks and its typed api handle (e.g. `usersApi`). */
export * from './endpoints/events';
export * from './endpoints/users';
