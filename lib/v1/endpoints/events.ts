/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import { type MutationDefinition, type QueryDefinition } from '@reduxjs/toolkit/query/react';
import {
  ClientV1EventsCreateEventCommand,
  ClientV1EventsCreateEventInviteCommand,
} from '@amesio/typescript/v1';
import {
  type AmesioApi,
  type AmesioBaseQuery,
  api,
  type ReducerPath,
  type TagType,
} from '../api.ts';
import { type ClientV1EventsCreateEventInput } from '../types/client-v1-events-create-event/input.ts';
import { type ClientV1EventsCreateEventOutput } from '../types/client-v1-events-create-event/output.ts';
import { type ClientV1EventsCreateEventInviteInput } from '../types/client-v1-events-create-event-invite/input.ts';
import { type ClientV1EventsCreateEventInviteOutput } from '../types/client-v1-events-create-event-invite/output.ts';

/*
 * Module types
 */

/**
 * EventsDefinitions
 *
 * The `events` resource's endpoints: each one's argument (the SDK
 * input, plus headers) and answer. Written out rather than inferred, so the
 * handle's type and its hooks' are part of the package's declared API (JSR
 * publishes no inferred export type).
 */
export type EventsDefinitions = {
  clientV1EventsCreateEvent: MutationDefinition<ClientV1EventsCreateEventInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1EventsCreateEventOutput, ReducerPath>;
  clientV1EventsCreateEventInvite: MutationDefinition<ClientV1EventsCreateEventInviteInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1EventsCreateEventInviteOutput, ReducerPath>;
};

/*
 * Module
 */

/**
 * eventsApi
 *
 * RTK Query endpoints for the `events` resource. Exported because
 * the base `api` is created with no endpoints, so only this handle types
 * `util.updateQueryData('<endpoint>', …)` and `endpoints.<endpoint>` by name.
 * `injectEndpoints` returns the same object as `api`: this adds no runtime.
 */
export const eventsApi: AmesioApi<EventsDefinitions> = api.injectEndpoints({
  endpoints: (build) => ({

    /**
     * clientV1EventsCreateEvent
     *
     * Create a new calendar event
     */
    clientV1EventsCreateEvent: build.mutation<ClientV1EventsCreateEventOutput, ClientV1EventsCreateEventInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1EventsCreateEventCommand(arg as ClientV1EventsCreateEventInput),
      invalidatesTags: [{ type: 'Events', id: 'LIST' }],
      extraOptions: {
        offline: {"resource":"events","action":"create-event","kind":"create","tag":"Events"},
      },
    }),

    /**
     * clientV1EventsCreateEventInvite
     *
     * Invite a user to an event
     */
    clientV1EventsCreateEventInvite: build.mutation<ClientV1EventsCreateEventInviteOutput, ClientV1EventsCreateEventInviteInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1EventsCreateEventInviteCommand(arg as ClientV1EventsCreateEventInviteInput),
      invalidatesTags: [{ type: 'Events', id: 'LIST' }],
      extraOptions: {
        offline: {"resource":"events","action":"create-event-invite","kind":"create","tag":"Events","idParam":"eventId"},
      },
    }),
  }),
});

/*
 * Module exports
 */

/** RTK Query mutation hook for the clientV1EventsCreateEvent endpoint. */
export const useClientV1EventsCreateEventMutation: AmesioApi<EventsDefinitions>['useClientV1EventsCreateEventMutation'] = eventsApi.useClientV1EventsCreateEventMutation;
/** RTK Query mutation hook for the clientV1EventsCreateEventInvite endpoint. */
export const useClientV1EventsCreateEventInviteMutation: AmesioApi<EventsDefinitions>['useClientV1EventsCreateEventInviteMutation'] = eventsApi.useClientV1EventsCreateEventInviteMutation;
