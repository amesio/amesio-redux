/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import { type MutationDefinition, type QueryDefinition } from '@reduxjs/toolkit/query/react';
import {
  ClientV1WebhooksCreateOneCommand,
  ClientV1WebhooksDeleteOneCommand,
  ClientV1WebhooksReadOneCommand,
  ClientV1WebhooksReadDeliveriesCommand,
  ClientV1WebhooksReadManyCommand,
  ClientV1WebhooksReplayDeliveryCommand,
  ClientV1WebhooksRotateSecretCommand,
  ClientV1WebhooksTestOneCommand,
  ClientV1WebhooksUpdateOneCommand,
} from '@amesio/typescript/v1';
import {
  type AmesioApi,
  type AmesioBaseQuery,
  api,
  type ReducerPath,
  type TagType,
} from '../api.ts';
import { withFirstFrame } from '../first-frame.ts';
import { type ClientV1WebhooksCreateOneInput } from '../types/client-v1-webhooks-create-one/input.ts';
import { type ClientV1WebhooksCreateOneOutput } from '../types/client-v1-webhooks-create-one/output.ts';
import { type ClientV1WebhooksDeleteOneInput } from '../types/client-v1-webhooks-delete-one/input.ts';
import { type ClientV1WebhooksDeleteOneOutput } from '../types/client-v1-webhooks-delete-one/output.ts';
import { type ClientV1WebhooksReadOneInput } from '../types/client-v1-webhooks-read-one/input.ts';
import { type ClientV1WebhooksReadOneOutput } from '../types/client-v1-webhooks-read-one/output.ts';
import { type ClientV1WebhooksReadDeliveriesInput } from '../types/client-v1-webhooks-read-deliveries/input.ts';
import { type ClientV1WebhooksReadDeliveriesOutput } from '../types/client-v1-webhooks-read-deliveries/output.ts';
import { type ClientV1WebhooksReadManyInput } from '../types/client-v1-webhooks-read-many/input.ts';
import { type ClientV1WebhooksReadManyOutput } from '../types/client-v1-webhooks-read-many/output.ts';
import { type ClientV1WebhooksReplayDeliveryInput } from '../types/client-v1-webhooks-replay-delivery/input.ts';
import { type ClientV1WebhooksReplayDeliveryOutput } from '../types/client-v1-webhooks-replay-delivery/output.ts';
import { type ClientV1WebhooksRotateSecretInput } from '../types/client-v1-webhooks-rotate-secret/input.ts';
import { type ClientV1WebhooksRotateSecretOutput } from '../types/client-v1-webhooks-rotate-secret/output.ts';
import { type ClientV1WebhooksTestOneInput } from '../types/client-v1-webhooks-test-one/input.ts';
import { type ClientV1WebhooksTestOneOutput } from '../types/client-v1-webhooks-test-one/output.ts';
import { type ClientV1WebhooksUpdateOneInput } from '../types/client-v1-webhooks-update-one/input.ts';
import { type ClientV1WebhooksUpdateOneOutput } from '../types/client-v1-webhooks-update-one/output.ts';

/*
 * Module types
 */

/**
 * WebhooksDefinitions
 *
 * The `webhooks` resource's endpoints: each one's argument (the SDK
 * input, plus headers) and answer. Written out rather than inferred, so the
 * handle's type and its hooks' are part of the package's declared API (JSR
 * publishes no inferred export type).
 */
export type WebhooksDefinitions = {
  clientV1WebhooksReadOne: QueryDefinition<ClientV1WebhooksReadOneInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1WebhooksReadOneOutput, ReducerPath>;
  clientV1WebhooksReadDeliveries: QueryDefinition<ClientV1WebhooksReadDeliveriesInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1WebhooksReadDeliveriesOutput, ReducerPath>;
  clientV1WebhooksReadMany: QueryDefinition<ClientV1WebhooksReadManyInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1WebhooksReadManyOutput, ReducerPath>;
  clientV1WebhooksCreateOne: MutationDefinition<ClientV1WebhooksCreateOneInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1WebhooksCreateOneOutput, ReducerPath>;
  clientV1WebhooksDeleteOne: MutationDefinition<ClientV1WebhooksDeleteOneInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1WebhooksDeleteOneOutput, ReducerPath>;
  clientV1WebhooksReplayDelivery: MutationDefinition<ClientV1WebhooksReplayDeliveryInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1WebhooksReplayDeliveryOutput, ReducerPath>;
  clientV1WebhooksRotateSecret: MutationDefinition<ClientV1WebhooksRotateSecretInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1WebhooksRotateSecretOutput, ReducerPath>;
  clientV1WebhooksTestOne: MutationDefinition<ClientV1WebhooksTestOneInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1WebhooksTestOneOutput, ReducerPath>;
  clientV1WebhooksUpdateOne: MutationDefinition<ClientV1WebhooksUpdateOneInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1WebhooksUpdateOneOutput, ReducerPath>;
};

/*
 * Module
 */

/**
 * webhooksApi
 *
 * RTK Query endpoints for the `webhooks` resource. Exported because
 * the base `api` is created with no endpoints, so only this handle types
 * `util.updateQueryData('<endpoint>', …)` and `endpoints.<endpoint>` by name.
 * `injectEndpoints` returns the same object as `api`: this adds no runtime.
 */
export const webhooksApi: AmesioApi<WebhooksDefinitions> = api.injectEndpoints({
  endpoints: (build) => ({

    /**
     * clientV1WebhooksReadOne
     *
     * Get a webhook subscription by ID
     */
    clientV1WebhooksReadOne: build.query<ClientV1WebhooksReadOneOutput, ClientV1WebhooksReadOneInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1WebhooksReadOneCommand(arg as ClientV1WebhooksReadOneInput),
      providesTags: (_result, _error, arg) => [
        { type: 'Webhooks', id: arg.params?.webhookId },
        'Webhooks',
      ],
      extraOptions: {
        offline: {"resource":"webhooks","action":"read-one","kind":"read-one","tag":"Webhooks","idParam":"webhookId","listEndpoints":["clientV1WebhooksReadMany"],"readOneEndpoint":"clientV1WebhooksReadOne"},
      },
    }),

    /**
     * clientV1WebhooksReadDeliveries
     *
     * List the delivery history of a webhook subscription (paginated)
     */
    clientV1WebhooksReadDeliveries: build.query<ClientV1WebhooksReadDeliveriesOutput, ClientV1WebhooksReadDeliveriesInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1WebhooksReadDeliveriesCommand(arg as ClientV1WebhooksReadDeliveriesInput),
      providesTags: (_result, _error, arg) => [
        { type: 'Webhooks', id: arg.params?.webhookId },
        'Webhooks',
      ],
      extraOptions: {
        offline: {"resource":"webhooks","action":"read-deliveries","kind":"read-one","tag":"Webhooks","idParam":"webhookId","listEndpoints":["clientV1WebhooksReadMany"],"readOneEndpoint":"clientV1WebhooksReadOne"},
      },
    }),

    /**
     * clientV1WebhooksReadMany
     *
     * List all webhook subscriptions
     */
    clientV1WebhooksReadMany: build.query<ClientV1WebhooksReadManyOutput, ClientV1WebhooksReadManyInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1WebhooksReadManyCommand(arg as ClientV1WebhooksReadManyInput),
      providesTags: (result) =>
        result && Array.isArray(result)
          ? [
              ...result.map((item: Record<string, unknown>) => ({
                type: 'Webhooks' as const,
                id: (item.id as string) ?? undefined,
              })),
              { type: 'Webhooks', id: 'LIST' },
            ]
          : [{ type: 'Webhooks', id: 'LIST' }],
      extraOptions: {
        offline: {"resource":"webhooks","action":"read-many","kind":"read-many","tag":"Webhooks","idParam":"webhookId","listEndpoints":["clientV1WebhooksReadMany"],"readOneEndpoint":"clientV1WebhooksReadOne"},
      },
    }),

    /**
     * clientV1WebhooksCreateOne
     *
     * Create a webhook subscription
     */
    clientV1WebhooksCreateOne: build.mutation<ClientV1WebhooksCreateOneOutput, ClientV1WebhooksCreateOneInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1WebhooksCreateOneCommand(arg as ClientV1WebhooksCreateOneInput),
      invalidatesTags: [{ type: 'Webhooks', id: 'LIST' }],
      extraOptions: {
        offline: {"resource":"webhooks","action":"create-one","kind":"create","tag":"Webhooks","idParam":"webhookId","listEndpoints":["clientV1WebhooksReadMany"],"readOneEndpoint":"clientV1WebhooksReadOne"},
      },
    }),

    /**
     * clientV1WebhooksDeleteOne
     *
     * Delete a webhook subscription
     */
    clientV1WebhooksDeleteOne: build.mutation<ClientV1WebhooksDeleteOneOutput, ClientV1WebhooksDeleteOneInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1WebhooksDeleteOneCommand(arg as ClientV1WebhooksDeleteOneInput),
      invalidatesTags: (_result, _error, arg) => [
        { type: 'Webhooks', id: arg.params?.webhookId },
        { type: 'Webhooks', id: 'LIST' },
      ],
      extraOptions: {
        offline: {"resource":"webhooks","action":"delete-one","kind":"delete","tag":"Webhooks","idParam":"webhookId","listEndpoints":["clientV1WebhooksReadMany"],"readOneEndpoint":"clientV1WebhooksReadOne"},
      },
    }),

    /**
     * clientV1WebhooksReplayDelivery
     *
     * Send a past delivery to the subscription again
     */
    clientV1WebhooksReplayDelivery: build.mutation<ClientV1WebhooksReplayDeliveryOutput, ClientV1WebhooksReplayDeliveryInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1WebhooksReplayDeliveryCommand(arg as ClientV1WebhooksReplayDeliveryInput),
      // The item and the lists, never the bare tag type: an edit of one
      // resource must not refetch every other read of its kind
      // (api-load-efficiency R10.2).
      invalidatesTags: (_result, _error, arg) => [
        { type: 'Webhooks', id: arg.params?.deliveryId },
        { type: 'Webhooks', id: 'LIST' },
      ],
      extraOptions: {
        offline: {"resource":"webhooks","action":"replay-delivery","kind":"other","tag":"Webhooks","idParam":"deliveryId","listEndpoints":["clientV1WebhooksReadMany"],"readOneEndpoint":"clientV1WebhooksReadOne"},
      },
    }),

    /**
     * clientV1WebhooksRotateSecret
     *
     * Rotate the signing secret of a webhook subscription
     */
    clientV1WebhooksRotateSecret: build.mutation<ClientV1WebhooksRotateSecretOutput, ClientV1WebhooksRotateSecretInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1WebhooksRotateSecretCommand(arg as ClientV1WebhooksRotateSecretInput),
      // The item and the lists, never the bare tag type: an edit of one
      // resource must not refetch every other read of its kind
      // (api-load-efficiency R10.2).
      invalidatesTags: (_result, _error, arg) => [
        { type: 'Webhooks', id: arg.params?.webhookId },
        { type: 'Webhooks', id: 'LIST' },
      ],
      extraOptions: {
        offline: {"resource":"webhooks","action":"rotate-secret","kind":"other","tag":"Webhooks","idParam":"webhookId","listEndpoints":["clientV1WebhooksReadMany"],"readOneEndpoint":"clientV1WebhooksReadOne"},
      },
    }),

    /**
     * clientV1WebhooksTestOne
     *
     * Send a test delivery to a webhook subscription
     */
    clientV1WebhooksTestOne: build.mutation<ClientV1WebhooksTestOneOutput, ClientV1WebhooksTestOneInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1WebhooksTestOneCommand(arg as ClientV1WebhooksTestOneInput),
      // The item and the lists, never the bare tag type: an edit of one
      // resource must not refetch every other read of its kind
      // (api-load-efficiency R10.2).
      invalidatesTags: (_result, _error, arg) => [
        { type: 'Webhooks', id: arg.params?.webhookId },
        { type: 'Webhooks', id: 'LIST' },
      ],
      extraOptions: {
        offline: {"resource":"webhooks","action":"test-one","kind":"other","tag":"Webhooks","idParam":"webhookId","listEndpoints":["clientV1WebhooksReadMany"],"readOneEndpoint":"clientV1WebhooksReadOne"},
      },
    }),

    /**
     * clientV1WebhooksUpdateOne
     *
     * Partial update of a webhook subscription
     */
    clientV1WebhooksUpdateOne: build.mutation<ClientV1WebhooksUpdateOneOutput, ClientV1WebhooksUpdateOneInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1WebhooksUpdateOneCommand(arg as ClientV1WebhooksUpdateOneInput),
      // The response is written into the target read below, so only that
      // item's tag is invalidated: the bare tag type refetched every mounted
      // list of the resource on every edit (api-load-efficiency R10.1).
      invalidatesTags: (_result, _error, arg) => [
        { type: 'Webhooks', id: arg.params?.webhookId },
      ],
      extraOptions: {
        offline: {"resource":"webhooks","action":"update-one","kind":"update","tag":"Webhooks","idParam":"webhookId","listEndpoints":["clientV1WebhooksReadMany"],"readOneEndpoint":"clientV1WebhooksReadOne"},
      },
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(
            webhooksApi.util.updateQueryData('clientV1WebhooksReadOne', { params: { webhookId: arg.params?.webhookId } } as Parameters<typeof webhooksApi.endpoints.clientV1WebhooksReadOne.initiate>[0], (draft) => {
              Object.assign(draft, data);
            }),
          );
        }
        catch {
          /* mutation failed — invalidatesTags handles refetch */
        }
      },
    }),
  }),
});

/*
 * Module exports
 */

/** RTK Query lazy hook for the clientV1WebhooksReadOne endpoint. */
export const useLazyClientV1WebhooksReadOneQuery: AmesioApi<WebhooksDefinitions>['useLazyClientV1WebhooksReadOneQuery'] = webhooksApi.useLazyClientV1WebhooksReadOneQuery;
/**
 * RTK Query hook for the clientV1WebhooksReadOne endpoint. Its first render
 * returns what the device holds for the read when an offline runtime is
 * installed (`withFirstFrame`); without one it is RTK Query's own hook.
 */
export const useClientV1WebhooksReadOneQuery: AmesioApi<WebhooksDefinitions>['useClientV1WebhooksReadOneQuery'] = withFirstFrame(webhooksApi.useClientV1WebhooksReadOneQuery, {
  endpointName: 'clientV1WebhooksReadOne',
  offline: {"resource":"webhooks","action":"read-one","kind":"read-one","tag":"Webhooks","idParam":"webhookId","listEndpoints":["clientV1WebhooksReadMany"],"readOneEndpoint":"clientV1WebhooksReadOne"},
});
/** RTK Query lazy hook for the clientV1WebhooksReadDeliveries endpoint. */
export const useLazyClientV1WebhooksReadDeliveriesQuery: AmesioApi<WebhooksDefinitions>['useLazyClientV1WebhooksReadDeliveriesQuery'] = webhooksApi.useLazyClientV1WebhooksReadDeliveriesQuery;
/**
 * RTK Query hook for the clientV1WebhooksReadDeliveries endpoint. Its first render
 * returns what the device holds for the read when an offline runtime is
 * installed (`withFirstFrame`); without one it is RTK Query's own hook.
 */
export const useClientV1WebhooksReadDeliveriesQuery: AmesioApi<WebhooksDefinitions>['useClientV1WebhooksReadDeliveriesQuery'] = withFirstFrame(webhooksApi.useClientV1WebhooksReadDeliveriesQuery, {
  endpointName: 'clientV1WebhooksReadDeliveries',
  offline: {"resource":"webhooks","action":"read-deliveries","kind":"read-one","tag":"Webhooks","idParam":"webhookId","listEndpoints":["clientV1WebhooksReadMany"],"readOneEndpoint":"clientV1WebhooksReadOne"},
});
/** RTK Query lazy hook for the clientV1WebhooksReadMany endpoint. */
export const useLazyClientV1WebhooksReadManyQuery: AmesioApi<WebhooksDefinitions>['useLazyClientV1WebhooksReadManyQuery'] = webhooksApi.useLazyClientV1WebhooksReadManyQuery;
/**
 * RTK Query hook for the clientV1WebhooksReadMany endpoint. Its first render
 * returns what the device holds for the read when an offline runtime is
 * installed (`withFirstFrame`); without one it is RTK Query's own hook.
 */
export const useClientV1WebhooksReadManyQuery: AmesioApi<WebhooksDefinitions>['useClientV1WebhooksReadManyQuery'] = withFirstFrame(webhooksApi.useClientV1WebhooksReadManyQuery, {
  endpointName: 'clientV1WebhooksReadMany',
  offline: {"resource":"webhooks","action":"read-many","kind":"read-many","tag":"Webhooks","idParam":"webhookId","listEndpoints":["clientV1WebhooksReadMany"],"readOneEndpoint":"clientV1WebhooksReadOne"},
});
/** RTK Query mutation hook for the clientV1WebhooksCreateOne endpoint. */
export const useClientV1WebhooksCreateOneMutation: AmesioApi<WebhooksDefinitions>['useClientV1WebhooksCreateOneMutation'] = webhooksApi.useClientV1WebhooksCreateOneMutation;
/** RTK Query mutation hook for the clientV1WebhooksDeleteOne endpoint. */
export const useClientV1WebhooksDeleteOneMutation: AmesioApi<WebhooksDefinitions>['useClientV1WebhooksDeleteOneMutation'] = webhooksApi.useClientV1WebhooksDeleteOneMutation;
/** RTK Query mutation hook for the clientV1WebhooksReplayDelivery endpoint. */
export const useClientV1WebhooksReplayDeliveryMutation: AmesioApi<WebhooksDefinitions>['useClientV1WebhooksReplayDeliveryMutation'] = webhooksApi.useClientV1WebhooksReplayDeliveryMutation;
/** RTK Query mutation hook for the clientV1WebhooksRotateSecret endpoint. */
export const useClientV1WebhooksRotateSecretMutation: AmesioApi<WebhooksDefinitions>['useClientV1WebhooksRotateSecretMutation'] = webhooksApi.useClientV1WebhooksRotateSecretMutation;
/** RTK Query mutation hook for the clientV1WebhooksTestOne endpoint. */
export const useClientV1WebhooksTestOneMutation: AmesioApi<WebhooksDefinitions>['useClientV1WebhooksTestOneMutation'] = webhooksApi.useClientV1WebhooksTestOneMutation;
/** RTK Query mutation hook for the clientV1WebhooksUpdateOne endpoint. */
export const useClientV1WebhooksUpdateOneMutation: AmesioApi<WebhooksDefinitions>['useClientV1WebhooksUpdateOneMutation'] = webhooksApi.useClientV1WebhooksUpdateOneMutation;
