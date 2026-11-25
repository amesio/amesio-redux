/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import {
  ClientV1EventsCreateEventCommand,
  ClientV1EventsCreateEventInviteCommand,
} from '@amesio/typescript/v1';
import { api } from '../api';
import { type ClientV1EventsCreateEventInput } from '../types/client-v1-events-create-event/input';
import { type ClientV1EventsCreateEventOutput } from '../types/client-v1-events-create-event/output';
import { type ClientV1EventsCreateEventInviteInput } from '../types/client-v1-events-create-event-invite/input';
import { type ClientV1EventsCreateEventInviteOutput } from '../types/client-v1-events-create-event-invite/output';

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
export const eventsApi = api.injectEndpoints({
  endpoints: (build) => ({

    /**
     * clientV1EventsCreateEvent
     *
     * Create a new calendar event
     */
    clientV1EventsCreateEvent: build.mutation<ClientV1EventsCreateEventOutput, Omit<ClientV1EventsCreateEventInput, 'headers'> & { headers?: ClientV1EventsCreateEventInput['headers'] }>({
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
    clientV1EventsCreateEventInvite: build.mutation<ClientV1EventsCreateEventInviteOutput, Omit<ClientV1EventsCreateEventInviteInput, 'headers'> & { headers?: ClientV1EventsCreateEventInviteInput['headers'] }>({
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
export const { useClientV1EventsCreateEventMutation } = eventsApi;
/** RTK Query mutation hook for the clientV1EventsCreateEventInvite endpoint. */
export const { useClientV1EventsCreateEventInviteMutation } = eventsApi;
