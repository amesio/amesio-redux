/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import {
  ClientV1AppsCancelAddedEventCommand,
  ClientV1AppsUpdateAddedEventCommand,
} from '@amesio/typescript/v1';
import { api } from '../api';
import { type ClientV1AppsCancelAddedEventInput } from '../types/client-v1-apps-cancel-added-event/input';
import { type ClientV1AppsCancelAddedEventOutput } from '../types/client-v1-apps-cancel-added-event/output';
import { type ClientV1AppsUpdateAddedEventInput } from '../types/client-v1-apps-update-added-event/input';
import { type ClientV1AppsUpdateAddedEventOutput } from '../types/client-v1-apps-update-added-event/output';

/*
 * Module
 */

/**
 * appsApi
 *
 * RTK Query endpoints for the `apps` resource. Exported because
 * the base `api` is created with no endpoints, so only this handle types
 * `util.updateQueryData('<endpoint>', …)` and `endpoints.<endpoint>` by name.
 * `injectEndpoints` returns the same object as `api`: this adds no runtime.
 */
export const appsApi = api.injectEndpoints({
  endpoints: (build) => ({

    /**
     * clientV1AppsCancelAddedEvent
     *
     * Cancel an event the app added
     */
    clientV1AppsCancelAddedEvent: build.mutation<ClientV1AppsCancelAddedEventOutput, ClientV1AppsCancelAddedEventInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1AppsCancelAddedEventCommand(arg as ClientV1AppsCancelAddedEventInput),
      invalidatesTags: (_result, _error, arg) => [
        { type: 'Apps', id: arg.params?.externalRef },
        { type: 'Apps', id: 'LIST' },
      ],
      extraOptions: {
        offline: {"resource":"apps","action":"cancel-added-event","kind":"delete","tag":"Apps","idParam":"externalRef"},
      },
    }),

    /**
     * clientV1AppsUpdateAddedEvent
     *
     * Change an event the app added
     */
    clientV1AppsUpdateAddedEvent: build.mutation<ClientV1AppsUpdateAddedEventOutput, ClientV1AppsUpdateAddedEventInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1AppsUpdateAddedEventCommand(arg as ClientV1AppsUpdateAddedEventInput),
      // The item and the lists, never the bare tag type: an edit of one
      // resource must not refetch every other read of its kind
      // (api-load-efficiency R10.2).
      invalidatesTags: (_result, _error, arg) => [
        { type: 'Apps', id: arg.params?.externalRef },
        { type: 'Apps', id: 'LIST' },
      ],
      extraOptions: {
        offline: {"resource":"apps","action":"update-added-event","kind":"update","tag":"Apps","idParam":"externalRef"},
      },
    }),
  }),
});

/*
 * Module exports
 */

/** RTK Query mutation hook for the clientV1AppsCancelAddedEvent endpoint. */
export const { useClientV1AppsCancelAddedEventMutation } = appsApi;
/** RTK Query mutation hook for the clientV1AppsUpdateAddedEvent endpoint. */
export const { useClientV1AppsUpdateAddedEventMutation } = appsApi;
