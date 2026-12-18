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

import './endpoints/apps';
import './endpoints/events';
import './endpoints/finance';
import './endpoints/staff';
import './endpoints/users';
import './endpoints/webhooks';
import './endpoints/workspaces';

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
  observeUploadProgress,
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
  type ObservedRequest,
  type OfflineKind,
  type OnUnauthorized,
  type PeekAnswer,
  type PeekRead,
  type PrepareHeaders,
  type ReplayableCommand,
  type TransportInterceptor,
  type TransportResult,
  type UploadListener,
  type UploadMatcher,
  type UploadProgress,
} from './base-query';
/** Re-exports all endpoint input/output types. */
export * from './types';
/** Re-exports each resource's RTK Query hooks and its typed api handle (e.g. `usersApi`). */
export * from './endpoints/apps';
export * from './endpoints/events';
export * from './endpoints/finance';
export * from './endpoints/staff';
export * from './endpoints/users';
export * from './endpoints/webhooks';
export * from './endpoints/workspaces';
