/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import {
  Client,
  Command,
  type ClientOptions,
  type CommandRequest,
  type HttpMethod,
  type HttpPath,
} from '@amesio/typescript/v1';
import { type BaseQueryApi, type BaseQueryFn } from '@reduxjs/toolkit/query/react';

/*
 * Module types
 */

/**
 * BaseQueryArgs
 *
 * A pre-built SDK Command instance ready to be sent via the Client.
 */
export type BaseQueryArgs = Command<CommandRequest>;

/**
 * BaseQueryError
 *
 * Error shape returned by the base query when an SDK request fails.
 */
export type BaseQueryError = {
  statusCode: string;
  body?: unknown;
  headers?: Record<string, unknown>;
};

/**
 * PrepareHeaders
 *
 * Callback invoked before every request to inject dynamic headers
 * (e.g. auth tokens). Return the headers to merge into the command.
 */
export type PrepareHeaders = () => Promise<Record<string, string>> | Record<string, string>;

/**
 * Statuses meaning "your identity was refused", as opposed to "you may not do
 * this". Both are worth one session-recovery attempt; anything else is a real
 * authorization failure that refreshing a token cannot fix.
 */
const RECOVERABLE_AUTH_STATUS = new Set([
  '401',
  '403',
]);

/**
 * OnUnauthorized
 *
 * Invoked once when a request comes back 401 or 403, giving the host a chance to
 * repair the session. Return `true` to retry the request with freshly prepared
 * headers, `false` to surface the refusal as-is.
 *
 * Without this hook an expired or revoked session is unrecoverable in-process:
 * every request goes out unauthenticated, every screen shows its generic empty
 * state, and nothing re-reads the session or routes the user back to sign-in —
 * the app looks broken until it is force-quit. Deliberately auth-agnostic, so
 * the SDK carries no knowledge of the identity provider.
 */
export type OnUnauthorized = () => Promise<boolean> | boolean;

/**
 * RouteTransport
 *
 * Where one command goes and whether it carries the host's cookies. Either
 * field may be absent; an absent field leaves the command as it was built.
 */
export type RouteTransport = {
  endpoint?: string;
  withCredentials?: boolean;
};

/**
 * ResolveTransport
 *
 * Chooses a `RouteTransport` for one command, or `undefined` to leave it alone.
 */
export type ResolveTransport = (command: BaseQueryArgs) => RouteTransport | undefined;

/**
 * OfflineKind
 *
 * What a route does to its resource, derived from the route's `action` when
 * this package was generated.
 */
export type OfflineKind =
  | 'create'
  | 'update'
  | 'delete'
  | 'read-one'
  | 'read-many'
  | 'read'
  | 'other';

/**
 * OfflineEndpointMeta
 *
 * Per-endpoint metadata attached as RTK `extraOptions.offline`. It is what an
 * offline-first transport interceptor needs to answer, queue and optimistically
 * apply a request without knowing the endpoint by name. Structurally identical
 * to `@amesio/web-kit/offline`'s `OfflineEndpointMeta`.
 */
export type OfflineEndpointMeta = {
  resource: string;
  action: string;
  kind: OfflineKind;
  tag: string;
  idParam?: string;
  listEndpoints?: string[];
  readOneEndpoint?: string;
};

/**
 * BaseQueryExtraOptions
 *
 * The per-endpoint `extraOptions` every generated endpoint declares.
 */
export type BaseQueryExtraOptions = {
  offline?: OfflineEndpointMeta;
};

/**
 * TransportResult
 *
 * The result shape the base query returns to RTK Query.
 */
export type TransportResult =
  | { data: unknown; meta?: Record<string, unknown> }
  | { error: BaseQueryError };

/**
 * InterceptContext
 *
 * What the base query hands the interceptor for one request.
 */
export type InterceptContext = {
  command: BaseQueryArgs;
  endpointName: string;
  type: 'query' | 'mutation';
  offline?: OfflineEndpointMeta;
  dispatch: BaseQueryApi['dispatch'];
  getState: BaseQueryApi['getState'];
};

/**
 * PeekRead
 *
 * A read as a query hook names it, before any request exists.
 */
export type PeekRead = {
  endpointName: string;
  arg: unknown;
  offline?: OfflineEndpointMeta;
};

/**
 * PeekAnswer
 *
 * What the device holds for a read, handed to the render that asks.
 */
export type PeekAnswer = {
  data: unknown;
  source: 'cache' | 'replica' | 'queue';
};

/**
 * TransportInterceptor
 *
 * The seam an offline-first runtime plugs into. `before` may answer a request
 * without the network (a cached read, a queued write); `after` may replace the
 * network's answer (serve the cache on a transport failure, queue a write that
 * could not be sent). `peek` answers a query hook's first render,
 * synchronously, from what the device holds; `peekEpoch` moves, and
 * `subscribePeek` fires, whenever that answer may have changed. None is
 * required.
 */
export type TransportInterceptor = {
  before?: (context: InterceptContext) => Promise<TransportResult | undefined> | TransportResult | undefined;
  after?: (
    context: InterceptContext,
    outcome: TransportResult,
  ) => Promise<TransportResult | undefined> | TransportResult | undefined;
  peek?: (read: PeekRead) => PeekAnswer | undefined;
  peekEpoch?: () => number;
  subscribePeek?: (listener: () => void) => () => void;
};

/**
 * ReplayableCommand
 *
 * A serializable command, as an outbox stores it, that `replayCommand` turns
 * back into a request.
 */
export type ReplayableCommand = {
  path: string;
  method: string;
  input: {
    params?: Record<string, unknown>;
    query?: Record<string, unknown>;
    body?: unknown;
  };
  contentType?: string;
  /**
   * Send this one command to a host other than the configured client's.
   *
   * Absent — which is the normal case — it goes wherever `configure()` pointed.
   * Present, it overrides the base URL for this request alone, so a subset of
   * routes can live on a different host without a second client, a second
   * interceptor stack or a second compression layer.
   */
  endpoint?: string;
};

/**
 * BaseQueryConfig
 *
 * Extended options that include a `prepareHeaders` callback for
 * injecting dynamic headers (e.g. authentication tokens) per-request, an
 * optional `onUnauthorized` session-recovery hook, and an optional transport
 * `interceptor`.
 */
export type BaseQueryConfig = ClientOptions & {
  prepareHeaders?: PrepareHeaders;
  onUnauthorized?: OnUnauthorized;
  interceptor?: TransportInterceptor;
  /**
   * Chooses, per command, a host other than the client's and whether this
   * host's cookies go with it. Absent: every command goes where `configure()`
   * pointed, without credentials.
   */
  resolveTransport?: ResolveTransport;
};

/**
 * BaseQueryOptions
 *
 * Accepts either a configuration object or a pre-built Client instance.
 */
export type BaseQueryOptions = BaseQueryConfig | Client;

type Transport = {
  client: Client;
  prepareHeaders?: PrepareHeaders;
  onUnauthorized?: OnUnauthorized;
  resolveTransport?: ResolveTransport;
};

/*
 * Module variables
 */

let sharedClient: Client | null = null;
let sharedPrepareHeaders: PrepareHeaders | undefined;
let sharedOnUnauthorized: OnUnauthorized | undefined;
let sharedInterceptor: TransportInterceptor | undefined;
let sharedResolveTransport: ResolveTransport | undefined;
/* Moves when the interceptor itself is swapped; added to the interceptor's own epoch. */
let interceptorGeneration = 0;
let leaveInterceptorPeek: (() => void) | undefined;
const peekListeners = new Set<() => void>();

/*
 * Module
 */

const notifyPeekListeners = (): void => {
  peekListeners.forEach((listener) => {
    listener();
  });
};

const adoptInterceptor = (interceptor: TransportInterceptor | undefined): void => {
  leaveInterceptorPeek?.();
  sharedInterceptor = interceptor;
  leaveInterceptorPeek = interceptor?.subscribePeek?.(notifyPeekListeners);
  // The epoch only ever grows, whatever the next interceptor's own counter says.
  interceptorGeneration += 1_000_000;
  notifyPeekListeners();
};

/**
 * configure
 *
 * Sets the SDK Client options and optional `prepareHeaders` callback
 * used by the default `api` instance. Must be called before any
 * RTK Query endpoints are triggered (e.g. in your app's entry point).
 *
 * @example
 * ```ts
 * import { configure } from '@amesio/redux';
 *
 * configure({
 *   endpoint: 'https://api.example.com',
 *   prepareHeaders: async () => ({
 *     authorization: `Bearer ${await getToken()}`,
 *   }),
 * });
 * ```
 *
 * @param options - Configuration options including endpoint, headers, and optional prepareHeaders callback
 */
export const configure = (options: BaseQueryConfig): void => {
  const {
    prepareHeaders,
    onUnauthorized,
    interceptor,
    resolveTransport,
    ...clientOptions
  } = options;

  sharedClient = new Client(clientOptions);
  sharedPrepareHeaders = prepareHeaders;
  sharedOnUnauthorized = onUnauthorized;
  adoptInterceptor(interceptor);
  sharedResolveTransport = resolveTransport;
};

/**
 * setInterceptor
 *
 * Installs (or removes, with `undefined`) the transport interceptor on the
 * shared client after `configure()` ran. Exists because the interceptor is
 * typically built around the Redux store, which is built after the client.
 *
 * @param interceptor - The interceptor, or undefined to remove the current one
 */
export const setInterceptor = (interceptor: TransportInterceptor | undefined): void => {
  adoptInterceptor(interceptor);
};

/**
 * peekRead
 *
 * What the shared interceptor holds for a read, synchronously. Undefined when
 * no interceptor is installed or it does not peek (the hook then behaves as
 * RTK Query's own).
 *
 * @param read - The endpoint, its argument and its offline description
 * @returns The device's answer, or undefined
 */
export const peekRead = (read: PeekRead): PeekAnswer | undefined => sharedInterceptor?.peek?.(read);

/**
 * peekEpoch
 *
 * A number that moves whenever `peekRead` may answer differently.
 *
 * @returns The current epoch
 */
export const peekEpoch = (): number => interceptorGeneration + (sharedInterceptor?.peekEpoch?.() ?? 0);

/**
 * subscribePeek
 *
 * Be told when `peekEpoch` moves. Survives the interceptor being swapped.
 *
 * @param listener - Called with nothing; read `peekEpoch` again
 * @returns The unsubscribe
 */
export const subscribePeek = (listener: () => void): (() => void) => {
  peekListeners.add(listener);

  return () => {
    peekListeners.delete(listener);
  };
};

/**
 * sendThroughNetwork
 *
 * The network path shared by the base query and `replayCommand`: prepare
 * headers, send, and give the session-recovery hook one retry on a refused
 * identity. Never throws — a transport failure is a `FETCH_ERROR` result.
 */
const sendThroughNetwork = async (transport: Transport, command: BaseQueryArgs): Promise<TransportResult> => {
  // Routed once, before the first attempt, so a session-recovery retry and an
  // outbox replay (which comes through here too) go to the same host with the
  // same credentials as the original request.
  const routed = transport.resolveTransport?.(command);

  if (routed?.endpoint) {
    command.endpoint = routed.endpoint;
  }

  if (routed?.withCredentials) {
    command.withCredentials = true;
  }

  const applyHeaders = async (): Promise<void> => {
    if (!transport.prepareHeaders) {
      return;
    }

    const headers = await transport.prepareHeaders();

    // `command.input` is undefined for no-argument endpoints (e.g. a readMe
    // query called with no arg); the spreads must tolerate that, or the merge
    // throws "Cannot read properties of undefined (reading 'headers')".
    command.input = {
      ...(command.input ?? {}),
      headers: {
        ...(command.input?.headers ?? {}),
        ...headers,
      },
    } as typeof command.input;
  };

  // RTK Query's baseQuery must RETURN { data } / { error }, never throw.
  // `client.send` re-throws on a transport error (no HTTP response, e.g. the
  // dev API is down); surface it as a FETCH_ERROR result instead of letting
  // the throw propagate into RTK Query.
  const attempt = async (): Promise<{ success: boolean } | { transportError: string }> => {
    await applyHeaders();

    try {
      return await transport.client.send(command);
    } catch (error) {
      return {
        transportError: error instanceof Error ? error.message : String(error),
      };
    }
  };

  let outcome = await attempt();

  // One recovery pass on a rejected identity, never more: `onUnauthorized`
  // either repaired the session (retry with freshly prepared headers, which is
  // why applyHeaders runs inside `attempt`) or it did not, and retrying a
  // second time would only multiply requests against an endpoint that has
  // already refused twice.
  //
  // 403 counts, not just 401. A Lambda authorizer that runs and denies returns
  // `isAuthorized: false` on an HTTP API v2 simple response, which API Gateway
  // surfaces as 403 — 401 is what you get when no credential was sent at all
  // and the gateway rejects before invoking the authorizer. So an EXPIRED
  // token, the case recovery exists for, arrives here as 403 and used to walk
  // straight past this branch: the hook was wired up and never once fired.
  if (
    transport.onUnauthorized
    && !('transportError' in outcome)
    && !outcome.success
    && RECOVERABLE_AUTH_STATUS.has(String((outcome as unknown as Record<string, unknown>).statusCode))
    && await transport.onUnauthorized()
  ) {
    outcome = await attempt();
  }

  if ('transportError' in outcome) {
    return {
      error: {
        statusCode: 'FETCH_ERROR',
        body: outcome.transportError,
      },
    };
  }

  const result = outcome as unknown as Record<string, unknown>;

  if (result.success) {
    return {
      data: result.body,
      meta: {
        statusCode: result.statusCode,
        headers: result.headers,
      },
    };
  }

  return {
    error: {
      statusCode: result.statusCode as string,
      body: result.body,
      headers: result.headers as Record<string, unknown>,
    },
  };
};

const sharedTransport = (): Transport => ({
  client: sharedClient ?? new Client(),
  prepareHeaders: sharedPrepareHeaders,
  onUnauthorized: sharedOnUnauthorized,
  resolveTransport: sharedResolveTransport,
});

/**
 * replayCommand
 *
 * Sends a stored command through the shared client's network path — headers,
 * session recovery, nothing else. It deliberately bypasses the interceptor:
 * this is how an offline outbox drains, and a drain that were intercepted
 * would queue itself again.
 *
 * @param entry - The command as it was stored
 * @returns The transport result, never a throw
 */
export const replayCommand = (entry: ReplayableCommand): Promise<TransportResult> => {
  const command = new Command({
    path: entry.path as HttpPath,
    method: entry.method as HttpMethod,
    input: entry.input as CommandRequest['Input'],
    ...(entry.contentType ? {
      contentType: entry.contentType,
    } : {}),
    ...(entry.endpoint ? {
      endpoint: entry.endpoint,
    } : {}),
  });

  return sendThroughNetwork(sharedTransport(), command as BaseQueryArgs);
};

/**
 * createBaseQuery
 *
 * Creates a base query function for RTK Query that delegates HTTP calls
 * to the Amesio TypeScript SDK Client, with the transport interceptor (when
 * one is configured) consulted before and after the network.
 *
 * When called without arguments, uses the shared client set via `configure()`.
 * When called with options, creates an isolated client for that API instance.
 *
 * @param options - Optional client options or a pre-built Client instance; omit to use the shared client
 * @returns A BaseQueryFn compatible with RTK Query
 */
export const createBaseQuery = (
  options?: BaseQueryOptions
): BaseQueryFn<BaseQueryArgs, unknown, BaseQueryError, BaseQueryExtraOptions> => {
  const isolated = options !== undefined;
  const isClient = options instanceof Client;
  const isolatedPrepareHeaders = isolated && !isClient ? options.prepareHeaders : undefined;
  const isolatedOnUnauthorized = isolated && !isClient ? options.onUnauthorized : undefined;
  const isolatedInterceptor = isolated && !isClient ? options.interceptor : undefined;
  const isolatedResolveTransport = isolated && !isClient ? options.resolveTransport : undefined;
  const isolatedClient = isolated
    ? (isClient ? options : new Client(options))
    : null;

  return async (command, api, extraOptions) => {
    const transport: Transport = isolated
      ? {
        client: isolatedClient as Client,
        prepareHeaders: isolatedPrepareHeaders,
        onUnauthorized: isolatedOnUnauthorized,
        resolveTransport: isolatedResolveTransport,
      }
      : sharedTransport();
    const interceptor = isolated ? isolatedInterceptor : sharedInterceptor;

    if (!interceptor) {
      return sendThroughNetwork(transport, command);
    }

    const context: InterceptContext = {
      command,
      endpointName: api.endpoint,
      type: api.type,
      offline: extraOptions?.offline,
      dispatch: api.dispatch,
      getState: api.getState,
    };
    const answered = await interceptor.before?.(context);

    if (answered) {
      return answered;
    }

    const outcome = await sendThroughNetwork(transport, command);
    const replaced = await interceptor.after?.(context, outcome);

    return replaced ?? outcome;
  };
};
