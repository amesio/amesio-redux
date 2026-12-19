/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import { type MutationDefinition, type QueryDefinition } from '@reduxjs/toolkit/query/react';
import {
  ClientV1WorkspacesApproveBookingCommand,
  ClientV1WorkspacesArchiveClientCommand,
  ClientV1WorkspacesCancelBookingCommand,
  ClientV1WorkspacesCheckInBookingCommand,
  ClientV1WorkspacesCreateBookingCommand,
  ClientV1WorkspacesCreateClientCommand,
  ClientV1WorkspacesReadOneCommand,
  ClientV1WorkspacesListServiceTypesCommand,
  ClientV1WorkspacesReadWorkspaceBookingsCommand,
  ClientV1WorkspacesReadClientBookingsCommand,
  ClientV1WorkspacesListClientsCommand,
  ClientV1WorkspacesListSlotsCommand,
  ClientV1WorkspacesReadWorkspaceStaffCommand,
  ClientV1WorkspacesMarkNoShowCommand,
  ClientV1WorkspacesReadBookingTimelineCommand,
  ClientV1WorkspacesReadServiceTypeCommand,
  ClientV1WorkspacesReadWorkspaceBookingCommand,
  ClientV1WorkspacesReadClientCommand,
  ClientV1WorkspacesRejectBookingCommand,
  ClientV1WorkspacesRescheduleBookingCommand,
  ClientV1WorkspacesUpdateClientCommand,
  ClientV1WorkspacesUpsertClientCommand,
} from '@amesio/typescript/v1';
import {
  type AmesioApi,
  type AmesioBaseQuery,
  api,
  type ReducerPath,
  type TagType,
} from '../api.ts';
import { withFirstFrame } from '../first-frame.ts';
import { type ClientV1WorkspacesApproveBookingInput } from '../types/client-v1-workspaces-approve-booking/input.ts';
import { type ClientV1WorkspacesApproveBookingOutput } from '../types/client-v1-workspaces-approve-booking/output.ts';
import { type ClientV1WorkspacesArchiveClientInput } from '../types/client-v1-workspaces-archive-client/input.ts';
import { type ClientV1WorkspacesArchiveClientOutput } from '../types/client-v1-workspaces-archive-client/output.ts';
import { type ClientV1WorkspacesCancelBookingInput } from '../types/client-v1-workspaces-cancel-booking/input.ts';
import { type ClientV1WorkspacesCancelBookingOutput } from '../types/client-v1-workspaces-cancel-booking/output.ts';
import { type ClientV1WorkspacesCheckInBookingInput } from '../types/client-v1-workspaces-check-in-booking/input.ts';
import { type ClientV1WorkspacesCheckInBookingOutput } from '../types/client-v1-workspaces-check-in-booking/output.ts';
import { type ClientV1WorkspacesCreateBookingInput } from '../types/client-v1-workspaces-create-booking/input.ts';
import { type ClientV1WorkspacesCreateBookingOutput } from '../types/client-v1-workspaces-create-booking/output.ts';
import { type ClientV1WorkspacesCreateClientInput } from '../types/client-v1-workspaces-create-client/input.ts';
import { type ClientV1WorkspacesCreateClientOutput } from '../types/client-v1-workspaces-create-client/output.ts';
import { type ClientV1WorkspacesReadOneInput } from '../types/client-v1-workspaces-read-one/input.ts';
import { type ClientV1WorkspacesReadOneOutput } from '../types/client-v1-workspaces-read-one/output.ts';
import { type ClientV1WorkspacesListServiceTypesInput } from '../types/client-v1-workspaces-list-service-types/input.ts';
import { type ClientV1WorkspacesListServiceTypesOutput } from '../types/client-v1-workspaces-list-service-types/output.ts';
import { type ClientV1WorkspacesReadWorkspaceBookingsInput } from '../types/client-v1-workspaces-read-workspace-bookings/input.ts';
import { type ClientV1WorkspacesReadWorkspaceBookingsOutput } from '../types/client-v1-workspaces-read-workspace-bookings/output.ts';
import { type ClientV1WorkspacesReadClientBookingsInput } from '../types/client-v1-workspaces-read-client-bookings/input.ts';
import { type ClientV1WorkspacesReadClientBookingsOutput } from '../types/client-v1-workspaces-read-client-bookings/output.ts';
import { type ClientV1WorkspacesListClientsInput } from '../types/client-v1-workspaces-list-clients/input.ts';
import { type ClientV1WorkspacesListClientsOutput } from '../types/client-v1-workspaces-list-clients/output.ts';
import { type ClientV1WorkspacesListSlotsInput } from '../types/client-v1-workspaces-list-slots/input.ts';
import { type ClientV1WorkspacesListSlotsOutput } from '../types/client-v1-workspaces-list-slots/output.ts';
import { type ClientV1WorkspacesReadWorkspaceStaffInput } from '../types/client-v1-workspaces-read-workspace-staff/input.ts';
import { type ClientV1WorkspacesReadWorkspaceStaffOutput } from '../types/client-v1-workspaces-read-workspace-staff/output.ts';
import { type ClientV1WorkspacesMarkNoShowInput } from '../types/client-v1-workspaces-mark-no-show/input.ts';
import { type ClientV1WorkspacesMarkNoShowOutput } from '../types/client-v1-workspaces-mark-no-show/output.ts';
import { type ClientV1WorkspacesReadBookingTimelineInput } from '../types/client-v1-workspaces-read-booking-timeline/input.ts';
import { type ClientV1WorkspacesReadBookingTimelineOutput } from '../types/client-v1-workspaces-read-booking-timeline/output.ts';
import { type ClientV1WorkspacesReadServiceTypeInput } from '../types/client-v1-workspaces-read-service-type/input.ts';
import { type ClientV1WorkspacesReadServiceTypeOutput } from '../types/client-v1-workspaces-read-service-type/output.ts';
import { type ClientV1WorkspacesReadWorkspaceBookingInput } from '../types/client-v1-workspaces-read-workspace-booking/input.ts';
import { type ClientV1WorkspacesReadWorkspaceBookingOutput } from '../types/client-v1-workspaces-read-workspace-booking/output.ts';
import { type ClientV1WorkspacesReadClientInput } from '../types/client-v1-workspaces-read-client/input.ts';
import { type ClientV1WorkspacesReadClientOutput } from '../types/client-v1-workspaces-read-client/output.ts';
import { type ClientV1WorkspacesRejectBookingInput } from '../types/client-v1-workspaces-reject-booking/input.ts';
import { type ClientV1WorkspacesRejectBookingOutput } from '../types/client-v1-workspaces-reject-booking/output.ts';
import { type ClientV1WorkspacesRescheduleBookingInput } from '../types/client-v1-workspaces-reschedule-booking/input.ts';
import { type ClientV1WorkspacesRescheduleBookingOutput } from '../types/client-v1-workspaces-reschedule-booking/output.ts';
import { type ClientV1WorkspacesUpdateClientInput } from '../types/client-v1-workspaces-update-client/input.ts';
import { type ClientV1WorkspacesUpdateClientOutput } from '../types/client-v1-workspaces-update-client/output.ts';
import { type ClientV1WorkspacesUpsertClientInput } from '../types/client-v1-workspaces-upsert-client/input.ts';
import { type ClientV1WorkspacesUpsertClientOutput } from '../types/client-v1-workspaces-upsert-client/output.ts';

/*
 * Module types
 */

/**
 * WorkspacesDefinitions
 *
 * The `workspaces` resource's endpoints: each one's argument (the SDK
 * input, plus headers) and answer. Written out rather than inferred, so the
 * handle's type and its hooks' are part of the package's declared API (JSR
 * publishes no inferred export type).
 */
export type WorkspacesDefinitions = {
  clientV1WorkspacesReadOne: QueryDefinition<ClientV1WorkspacesReadOneInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1WorkspacesReadOneOutput, ReducerPath>;
  clientV1WorkspacesListServiceTypes: QueryDefinition<ClientV1WorkspacesListServiceTypesInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1WorkspacesListServiceTypesOutput, ReducerPath>;
  clientV1WorkspacesReadWorkspaceBookings: QueryDefinition<ClientV1WorkspacesReadWorkspaceBookingsInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1WorkspacesReadWorkspaceBookingsOutput, ReducerPath>;
  clientV1WorkspacesReadClientBookings: QueryDefinition<ClientV1WorkspacesReadClientBookingsInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1WorkspacesReadClientBookingsOutput, ReducerPath>;
  clientV1WorkspacesListClients: QueryDefinition<ClientV1WorkspacesListClientsInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1WorkspacesListClientsOutput, ReducerPath>;
  clientV1WorkspacesListSlots: QueryDefinition<ClientV1WorkspacesListSlotsInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1WorkspacesListSlotsOutput, ReducerPath>;
  clientV1WorkspacesReadWorkspaceStaff: QueryDefinition<ClientV1WorkspacesReadWorkspaceStaffInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1WorkspacesReadWorkspaceStaffOutput, ReducerPath>;
  clientV1WorkspacesReadBookingTimeline: QueryDefinition<ClientV1WorkspacesReadBookingTimelineInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1WorkspacesReadBookingTimelineOutput, ReducerPath>;
  clientV1WorkspacesReadServiceType: QueryDefinition<ClientV1WorkspacesReadServiceTypeInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1WorkspacesReadServiceTypeOutput, ReducerPath>;
  clientV1WorkspacesReadWorkspaceBooking: QueryDefinition<ClientV1WorkspacesReadWorkspaceBookingInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1WorkspacesReadWorkspaceBookingOutput, ReducerPath>;
  clientV1WorkspacesReadClient: QueryDefinition<ClientV1WorkspacesReadClientInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1WorkspacesReadClientOutput, ReducerPath>;
  clientV1WorkspacesApproveBooking: MutationDefinition<ClientV1WorkspacesApproveBookingInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1WorkspacesApproveBookingOutput, ReducerPath>;
  clientV1WorkspacesArchiveClient: MutationDefinition<ClientV1WorkspacesArchiveClientInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1WorkspacesArchiveClientOutput, ReducerPath>;
  clientV1WorkspacesCancelBooking: MutationDefinition<ClientV1WorkspacesCancelBookingInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1WorkspacesCancelBookingOutput, ReducerPath>;
  clientV1WorkspacesCheckInBooking: MutationDefinition<ClientV1WorkspacesCheckInBookingInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1WorkspacesCheckInBookingOutput, ReducerPath>;
  clientV1WorkspacesCreateBooking: MutationDefinition<ClientV1WorkspacesCreateBookingInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1WorkspacesCreateBookingOutput, ReducerPath>;
  clientV1WorkspacesCreateClient: MutationDefinition<ClientV1WorkspacesCreateClientInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1WorkspacesCreateClientOutput, ReducerPath>;
  clientV1WorkspacesMarkNoShow: MutationDefinition<ClientV1WorkspacesMarkNoShowInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1WorkspacesMarkNoShowOutput, ReducerPath>;
  clientV1WorkspacesRejectBooking: MutationDefinition<ClientV1WorkspacesRejectBookingInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1WorkspacesRejectBookingOutput, ReducerPath>;
  clientV1WorkspacesRescheduleBooking: MutationDefinition<ClientV1WorkspacesRescheduleBookingInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1WorkspacesRescheduleBookingOutput, ReducerPath>;
  clientV1WorkspacesUpdateClient: MutationDefinition<ClientV1WorkspacesUpdateClientInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1WorkspacesUpdateClientOutput, ReducerPath>;
  clientV1WorkspacesUpsertClient: MutationDefinition<ClientV1WorkspacesUpsertClientInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1WorkspacesUpsertClientOutput, ReducerPath>;
};

/*
 * Module
 */

/**
 * workspacesApi
 *
 * RTK Query endpoints for the `workspaces` resource. Exported because
 * the base `api` is created with no endpoints, so only this handle types
 * `util.updateQueryData('<endpoint>', …)` and `endpoints.<endpoint>` by name.
 * `injectEndpoints` returns the same object as `api`: this adds no runtime.
 */
export const workspacesApi: AmesioApi<WorkspacesDefinitions> = api.injectEndpoints({
  endpoints: (build) => ({

    /**
     * clientV1WorkspacesReadOne
     *
     * Read a single workspace
     */
    clientV1WorkspacesReadOne: build.query<ClientV1WorkspacesReadOneOutput, ClientV1WorkspacesReadOneInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1WorkspacesReadOneCommand(arg as ClientV1WorkspacesReadOneInput),
      providesTags: (_result, _error, arg) => [
        { type: 'Workspaces', id: arg.params?.workspaceId },
        'Workspaces',
      ],
      extraOptions: {
        offline: {"resource":"workspaces","action":"read-one","kind":"read-one","tag":"Workspaces","idParam":"workspaceId","listEndpoints":["clientV1WorkspacesListServiceTypes","clientV1WorkspacesListClients","clientV1WorkspacesListSlots"],"readOneEndpoint":"clientV1WorkspacesReadOne"},
      },
    }),

    /**
     * clientV1WorkspacesListServiceTypes
     *
     * List workspace service types
     */
    clientV1WorkspacesListServiceTypes: build.query<ClientV1WorkspacesListServiceTypesOutput, ClientV1WorkspacesListServiceTypesInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1WorkspacesListServiceTypesCommand(arg as ClientV1WorkspacesListServiceTypesInput),
      providesTags: ['Workspaces'],
      extraOptions: {
        offline: {"resource":"workspaces","action":"list-service-types","kind":"read-many","tag":"Workspaces","idParam":"workspaceId","listEndpoints":["clientV1WorkspacesListServiceTypes","clientV1WorkspacesListClients","clientV1WorkspacesListSlots"],"readOneEndpoint":"clientV1WorkspacesReadOne"},
      },
    }),

    /**
     * clientV1WorkspacesReadWorkspaceBookings
     *
     * List bookings for a workspace (paginated)
     */
    clientV1WorkspacesReadWorkspaceBookings: build.query<ClientV1WorkspacesReadWorkspaceBookingsOutput, ClientV1WorkspacesReadWorkspaceBookingsInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1WorkspacesReadWorkspaceBookingsCommand(arg as ClientV1WorkspacesReadWorkspaceBookingsInput),
      providesTags: (_result, _error, arg) => [
        { type: 'Workspaces', id: arg.params?.workspaceId },
        'Workspaces',
      ],
      extraOptions: {
        offline: {"resource":"workspaces","action":"read-workspace-bookings","kind":"read-one","tag":"Workspaces","idParam":"workspaceId","listEndpoints":["clientV1WorkspacesListServiceTypes","clientV1WorkspacesListClients","clientV1WorkspacesListSlots"],"readOneEndpoint":"clientV1WorkspacesReadOne"},
      },
    }),

    /**
     * clientV1WorkspacesReadClientBookings
     *
     * List a client&#39;s bookings
     */
    clientV1WorkspacesReadClientBookings: build.query<ClientV1WorkspacesReadClientBookingsOutput, ClientV1WorkspacesReadClientBookingsInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1WorkspacesReadClientBookingsCommand(arg as ClientV1WorkspacesReadClientBookingsInput),
      providesTags: (_result, _error, arg) => [
        { type: 'Workspaces', id: arg.params?.clientId },
        'Workspaces',
      ],
      extraOptions: {
        offline: {"resource":"workspaces","action":"read-client-bookings","kind":"read-one","tag":"Workspaces","idParam":"clientId","listEndpoints":["clientV1WorkspacesListServiceTypes","clientV1WorkspacesListClients","clientV1WorkspacesListSlots"],"readOneEndpoint":"clientV1WorkspacesReadOne"},
      },
    }),

    /**
     * clientV1WorkspacesListClients
     *
     * List workspace clients
     */
    clientV1WorkspacesListClients: build.query<ClientV1WorkspacesListClientsOutput, ClientV1WorkspacesListClientsInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1WorkspacesListClientsCommand(arg as ClientV1WorkspacesListClientsInput),
      providesTags: ['Workspaces'],
      extraOptions: {
        offline: {"resource":"workspaces","action":"list-clients","kind":"read-many","tag":"Workspaces","idParam":"workspaceId","listEndpoints":["clientV1WorkspacesListServiceTypes","clientV1WorkspacesListClients","clientV1WorkspacesListSlots"],"readOneEndpoint":"clientV1WorkspacesReadOne"},
      },
    }),

    /**
     * clientV1WorkspacesListSlots
     *
     * List the times a service can be booked
     */
    clientV1WorkspacesListSlots: build.query<ClientV1WorkspacesListSlotsOutput, ClientV1WorkspacesListSlotsInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1WorkspacesListSlotsCommand(arg as ClientV1WorkspacesListSlotsInput),
      providesTags: ['Workspaces'],
      extraOptions: {
        offline: {"resource":"workspaces","action":"list-slots","kind":"read-many","tag":"Workspaces","idParam":"workspaceId","listEndpoints":["clientV1WorkspacesListServiceTypes","clientV1WorkspacesListClients","clientV1WorkspacesListSlots"],"readOneEndpoint":"clientV1WorkspacesReadOne"},
      },
    }),

    /**
     * clientV1WorkspacesReadWorkspaceStaff
     *
     * List the members of a workspace
     */
    clientV1WorkspacesReadWorkspaceStaff: build.query<ClientV1WorkspacesReadWorkspaceStaffOutput, ClientV1WorkspacesReadWorkspaceStaffInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1WorkspacesReadWorkspaceStaffCommand(arg as ClientV1WorkspacesReadWorkspaceStaffInput),
      providesTags: (_result, _error, arg) => [
        { type: 'Workspaces', id: arg.params?.workspaceId },
        'Workspaces',
      ],
      extraOptions: {
        offline: {"resource":"workspaces","action":"read-workspace-staff","kind":"read-one","tag":"Workspaces","idParam":"workspaceId","listEndpoints":["clientV1WorkspacesListServiceTypes","clientV1WorkspacesListClients","clientV1WorkspacesListSlots"],"readOneEndpoint":"clientV1WorkspacesReadOne"},
      },
    }),

    /**
     * clientV1WorkspacesReadBookingTimeline
     *
     * Read the history of a booking
     */
    clientV1WorkspacesReadBookingTimeline: build.query<ClientV1WorkspacesReadBookingTimelineOutput, ClientV1WorkspacesReadBookingTimelineInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1WorkspacesReadBookingTimelineCommand(arg as ClientV1WorkspacesReadBookingTimelineInput),
      providesTags: (_result, _error, arg) => [
        { type: 'Workspaces', id: arg.params?.bookingId },
        'Workspaces',
      ],
      extraOptions: {
        offline: {"resource":"workspaces","action":"read-booking-timeline","kind":"read-one","tag":"Workspaces","idParam":"bookingId","listEndpoints":["clientV1WorkspacesListServiceTypes","clientV1WorkspacesListClients","clientV1WorkspacesListSlots"],"readOneEndpoint":"clientV1WorkspacesReadOne"},
      },
    }),

    /**
     * clientV1WorkspacesReadServiceType
     *
     * Read one service
     */
    clientV1WorkspacesReadServiceType: build.query<ClientV1WorkspacesReadServiceTypeOutput, ClientV1WorkspacesReadServiceTypeInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1WorkspacesReadServiceTypeCommand(arg as ClientV1WorkspacesReadServiceTypeInput),
      providesTags: (_result, _error, arg) => [
        { type: 'Workspaces', id: arg.params?.serviceTypeId },
        'Workspaces',
      ],
      extraOptions: {
        offline: {"resource":"workspaces","action":"read-service-type","kind":"read-one","tag":"Workspaces","idParam":"serviceTypeId","listEndpoints":["clientV1WorkspacesListServiceTypes","clientV1WorkspacesListClients","clientV1WorkspacesListSlots"],"readOneEndpoint":"clientV1WorkspacesReadOne"},
      },
    }),

    /**
     * clientV1WorkspacesReadWorkspaceBooking
     *
     * Read one booking of a workspace by ID
     */
    clientV1WorkspacesReadWorkspaceBooking: build.query<ClientV1WorkspacesReadWorkspaceBookingOutput, ClientV1WorkspacesReadWorkspaceBookingInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1WorkspacesReadWorkspaceBookingCommand(arg as ClientV1WorkspacesReadWorkspaceBookingInput),
      providesTags: (_result, _error, arg) => [
        { type: 'Workspaces', id: arg.params?.bookingId },
        'Workspaces',
      ],
      extraOptions: {
        offline: {"resource":"workspaces","action":"read-workspace-booking","kind":"read-one","tag":"Workspaces","idParam":"bookingId","listEndpoints":["clientV1WorkspacesListServiceTypes","clientV1WorkspacesListClients","clientV1WorkspacesListSlots"],"readOneEndpoint":"clientV1WorkspacesReadOne"},
      },
    }),

    /**
     * clientV1WorkspacesReadClient
     *
     * Read a workspace client by ID
     */
    clientV1WorkspacesReadClient: build.query<ClientV1WorkspacesReadClientOutput, ClientV1WorkspacesReadClientInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1WorkspacesReadClientCommand(arg as ClientV1WorkspacesReadClientInput),
      providesTags: (_result, _error, arg) => [
        { type: 'Workspaces', id: arg.params?.clientId },
        'Workspaces',
      ],
      extraOptions: {
        offline: {"resource":"workspaces","action":"read-client","kind":"read-one","tag":"Workspaces","idParam":"clientId","listEndpoints":["clientV1WorkspacesListServiceTypes","clientV1WorkspacesListClients","clientV1WorkspacesListSlots"],"readOneEndpoint":"clientV1WorkspacesReadOne"},
      },
    }),

    /**
     * clientV1WorkspacesApproveBooking
     *
     * Approve a workspace booking
     */
    clientV1WorkspacesApproveBooking: build.mutation<ClientV1WorkspacesApproveBookingOutput, ClientV1WorkspacesApproveBookingInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1WorkspacesApproveBookingCommand(arg as ClientV1WorkspacesApproveBookingInput),
      // The item and the lists, never the bare tag type: an edit of one
      // resource must not refetch every other read of its kind
      // (api-load-efficiency R10.2).
      invalidatesTags: (_result, _error, arg) => [
        { type: 'Workspaces', id: arg.params?.bookingId },
        { type: 'Workspaces', id: 'LIST' },
      ],
      extraOptions: {
        offline: {"resource":"workspaces","action":"approve-booking","kind":"other","tag":"Workspaces","idParam":"bookingId","listEndpoints":["clientV1WorkspacesListServiceTypes","clientV1WorkspacesListClients","clientV1WorkspacesListSlots"],"readOneEndpoint":"clientV1WorkspacesReadOne"},
      },
    }),

    /**
     * clientV1WorkspacesArchiveClient
     *
     * Archive a client
     */
    clientV1WorkspacesArchiveClient: build.mutation<ClientV1WorkspacesArchiveClientOutput, ClientV1WorkspacesArchiveClientInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1WorkspacesArchiveClientCommand(arg as ClientV1WorkspacesArchiveClientInput),
      invalidatesTags: (_result, _error, arg) => [
        { type: 'Workspaces', id: arg.params?.clientId },
        { type: 'Workspaces', id: 'LIST' },
      ],
      extraOptions: {
        offline: {"resource":"workspaces","action":"archive-client","kind":"delete","tag":"Workspaces","idParam":"clientId","listEndpoints":["clientV1WorkspacesListServiceTypes","clientV1WorkspacesListClients","clientV1WorkspacesListSlots"],"readOneEndpoint":"clientV1WorkspacesReadOne"},
      },
    }),

    /**
     * clientV1WorkspacesCancelBooking
     *
     * Cancel a booking of the workspace
     */
    clientV1WorkspacesCancelBooking: build.mutation<ClientV1WorkspacesCancelBookingOutput, ClientV1WorkspacesCancelBookingInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1WorkspacesCancelBookingCommand(arg as ClientV1WorkspacesCancelBookingInput),
      // The item and the lists, never the bare tag type: an edit of one
      // resource must not refetch every other read of its kind
      // (api-load-efficiency R10.2).
      invalidatesTags: (_result, _error, arg) => [
        { type: 'Workspaces', id: arg.params?.bookingId },
        { type: 'Workspaces', id: 'LIST' },
      ],
      extraOptions: {
        offline: {"resource":"workspaces","action":"cancel-booking","kind":"other","tag":"Workspaces","idParam":"bookingId","listEndpoints":["clientV1WorkspacesListServiceTypes","clientV1WorkspacesListClients","clientV1WorkspacesListSlots"],"readOneEndpoint":"clientV1WorkspacesReadOne"},
      },
    }),

    /**
     * clientV1WorkspacesCheckInBooking
     *
     * Check a booking in at the front desk
     */
    clientV1WorkspacesCheckInBooking: build.mutation<ClientV1WorkspacesCheckInBookingOutput, ClientV1WorkspacesCheckInBookingInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1WorkspacesCheckInBookingCommand(arg as ClientV1WorkspacesCheckInBookingInput),
      // The item and the lists, never the bare tag type: an edit of one
      // resource must not refetch every other read of its kind
      // (api-load-efficiency R10.2).
      invalidatesTags: (_result, _error, arg) => [
        { type: 'Workspaces', id: arg.params?.bookingId },
        { type: 'Workspaces', id: 'LIST' },
      ],
      extraOptions: {
        offline: {"resource":"workspaces","action":"check-in-booking","kind":"other","tag":"Workspaces","idParam":"bookingId","listEndpoints":["clientV1WorkspacesListServiceTypes","clientV1WorkspacesListClients","clientV1WorkspacesListSlots"],"readOneEndpoint":"clientV1WorkspacesReadOne"},
      },
    }),

    /**
     * clientV1WorkspacesCreateBooking
     *
     * Book a service for a client
     */
    clientV1WorkspacesCreateBooking: build.mutation<ClientV1WorkspacesCreateBookingOutput, ClientV1WorkspacesCreateBookingInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1WorkspacesCreateBookingCommand(arg as ClientV1WorkspacesCreateBookingInput),
      invalidatesTags: [{ type: 'Workspaces', id: 'LIST' }],
      extraOptions: {
        offline: {"resource":"workspaces","action":"create-booking","kind":"create","tag":"Workspaces","idParam":"workspaceId","listEndpoints":["clientV1WorkspacesListServiceTypes","clientV1WorkspacesListClients","clientV1WorkspacesListSlots"],"readOneEndpoint":"clientV1WorkspacesReadOne"},
      },
    }),

    /**
     * clientV1WorkspacesCreateClient
     *
     * Create a workspace client
     */
    clientV1WorkspacesCreateClient: build.mutation<ClientV1WorkspacesCreateClientOutput, ClientV1WorkspacesCreateClientInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1WorkspacesCreateClientCommand(arg as ClientV1WorkspacesCreateClientInput),
      invalidatesTags: [{ type: 'Workspaces', id: 'LIST' }],
      extraOptions: {
        offline: {"resource":"workspaces","action":"create-client","kind":"create","tag":"Workspaces","idParam":"workspaceId","listEndpoints":["clientV1WorkspacesListServiceTypes","clientV1WorkspacesListClients","clientV1WorkspacesListSlots"],"readOneEndpoint":"clientV1WorkspacesReadOne"},
      },
    }),

    /**
     * clientV1WorkspacesMarkNoShow
     *
     * Mark a booking as no-show
     */
    clientV1WorkspacesMarkNoShow: build.mutation<ClientV1WorkspacesMarkNoShowOutput, ClientV1WorkspacesMarkNoShowInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1WorkspacesMarkNoShowCommand(arg as ClientV1WorkspacesMarkNoShowInput),
      // The item and the lists, never the bare tag type: an edit of one
      // resource must not refetch every other read of its kind
      // (api-load-efficiency R10.2).
      invalidatesTags: (_result, _error, arg) => [
        { type: 'Workspaces', id: arg.params?.bookingId },
        { type: 'Workspaces', id: 'LIST' },
      ],
      extraOptions: {
        offline: {"resource":"workspaces","action":"mark-no-show","kind":"other","tag":"Workspaces","idParam":"bookingId","listEndpoints":["clientV1WorkspacesListServiceTypes","clientV1WorkspacesListClients","clientV1WorkspacesListSlots"],"readOneEndpoint":"clientV1WorkspacesReadOne"},
      },
    }),

    /**
     * clientV1WorkspacesRejectBooking
     *
     * Reject a workspace booking
     */
    clientV1WorkspacesRejectBooking: build.mutation<ClientV1WorkspacesRejectBookingOutput, ClientV1WorkspacesRejectBookingInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1WorkspacesRejectBookingCommand(arg as ClientV1WorkspacesRejectBookingInput),
      // The item and the lists, never the bare tag type: an edit of one
      // resource must not refetch every other read of its kind
      // (api-load-efficiency R10.2).
      invalidatesTags: (_result, _error, arg) => [
        { type: 'Workspaces', id: arg.params?.bookingId },
        { type: 'Workspaces', id: 'LIST' },
      ],
      extraOptions: {
        offline: {"resource":"workspaces","action":"reject-booking","kind":"other","tag":"Workspaces","idParam":"bookingId","listEndpoints":["clientV1WorkspacesListServiceTypes","clientV1WorkspacesListClients","clientV1WorkspacesListSlots"],"readOneEndpoint":"clientV1WorkspacesReadOne"},
      },
    }),

    /**
     * clientV1WorkspacesRescheduleBooking
     *
     * Move a booking to a new range
     */
    clientV1WorkspacesRescheduleBooking: build.mutation<ClientV1WorkspacesRescheduleBookingOutput, ClientV1WorkspacesRescheduleBookingInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1WorkspacesRescheduleBookingCommand(arg as ClientV1WorkspacesRescheduleBookingInput),
      // The item and the lists, never the bare tag type: an edit of one
      // resource must not refetch every other read of its kind
      // (api-load-efficiency R10.2).
      invalidatesTags: (_result, _error, arg) => [
        { type: 'Workspaces', id: arg.params?.bookingId },
        { type: 'Workspaces', id: 'LIST' },
      ],
      extraOptions: {
        offline: {"resource":"workspaces","action":"reschedule-booking","kind":"other","tag":"Workspaces","idParam":"bookingId","listEndpoints":["clientV1WorkspacesListServiceTypes","clientV1WorkspacesListClients","clientV1WorkspacesListSlots"],"readOneEndpoint":"clientV1WorkspacesReadOne"},
      },
    }),

    /**
     * clientV1WorkspacesUpdateClient
     *
     * Change a client
     */
    clientV1WorkspacesUpdateClient: build.mutation<ClientV1WorkspacesUpdateClientOutput, ClientV1WorkspacesUpdateClientInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1WorkspacesUpdateClientCommand(arg as ClientV1WorkspacesUpdateClientInput),
      // The response is written into the target read below, so only that
      // item's tag is invalidated: the bare tag type refetched every mounted
      // list of the resource on every edit (api-load-efficiency R10.1).
      invalidatesTags: (_result, _error, arg) => [
        { type: 'Workspaces', id: arg.params?.clientId },
      ],
      extraOptions: {
        offline: {"resource":"workspaces","action":"update-client","kind":"update","tag":"Workspaces","idParam":"clientId","listEndpoints":["clientV1WorkspacesListServiceTypes","clientV1WorkspacesListClients","clientV1WorkspacesListSlots"],"readOneEndpoint":"clientV1WorkspacesReadOne"},
      },
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(
            workspacesApi.util.updateQueryData('clientV1WorkspacesReadClient', { params: { workspaceId: arg.params?.workspaceId, clientId: arg.params?.clientId } } as Parameters<typeof workspacesApi.endpoints.clientV1WorkspacesReadClient.initiate>[0], (draft) => {
              Object.assign(draft, data);
            }),
          );
        }
        catch {
          /* mutation failed — invalidatesTags handles refetch */
        }
      },
    }),

    /**
     * clientV1WorkspacesUpsertClient
     *
     * Find a client by email, phone or external reference, and fill it or create it
     */
    clientV1WorkspacesUpsertClient: build.mutation<ClientV1WorkspacesUpsertClientOutput, ClientV1WorkspacesUpsertClientInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1WorkspacesUpsertClientCommand(arg as ClientV1WorkspacesUpsertClientInput),
      // The item and the lists, never the bare tag type: an edit of one
      // resource must not refetch every other read of its kind
      // (api-load-efficiency R10.2).
      invalidatesTags: (_result, _error, arg) => [
        { type: 'Workspaces', id: arg.params?.workspaceId },
        { type: 'Workspaces', id: 'LIST' },
      ],
      extraOptions: {
        offline: {"resource":"workspaces","action":"upsert-client","kind":"other","tag":"Workspaces","idParam":"workspaceId","listEndpoints":["clientV1WorkspacesListServiceTypes","clientV1WorkspacesListClients","clientV1WorkspacesListSlots"],"readOneEndpoint":"clientV1WorkspacesReadOne"},
      },
    }),
  }),
});

/*
 * Module exports
 */

/** RTK Query lazy hook for the clientV1WorkspacesReadOne endpoint. */
export const useLazyClientV1WorkspacesReadOneQuery: AmesioApi<WorkspacesDefinitions>['useLazyClientV1WorkspacesReadOneQuery'] = workspacesApi.useLazyClientV1WorkspacesReadOneQuery;
/**
 * RTK Query hook for the clientV1WorkspacesReadOne endpoint. Its first render
 * returns what the device holds for the read when an offline runtime is
 * installed (`withFirstFrame`); without one it is RTK Query's own hook.
 */
export const useClientV1WorkspacesReadOneQuery: AmesioApi<WorkspacesDefinitions>['useClientV1WorkspacesReadOneQuery'] = withFirstFrame(workspacesApi.useClientV1WorkspacesReadOneQuery, {
  endpointName: 'clientV1WorkspacesReadOne',
  offline: {"resource":"workspaces","action":"read-one","kind":"read-one","tag":"Workspaces","idParam":"workspaceId","listEndpoints":["clientV1WorkspacesListServiceTypes","clientV1WorkspacesListClients","clientV1WorkspacesListSlots"],"readOneEndpoint":"clientV1WorkspacesReadOne"},
});
/** RTK Query lazy hook for the clientV1WorkspacesListServiceTypes endpoint. */
export const useLazyClientV1WorkspacesListServiceTypesQuery: AmesioApi<WorkspacesDefinitions>['useLazyClientV1WorkspacesListServiceTypesQuery'] = workspacesApi.useLazyClientV1WorkspacesListServiceTypesQuery;
/**
 * RTK Query hook for the clientV1WorkspacesListServiceTypes endpoint. Its first render
 * returns what the device holds for the read when an offline runtime is
 * installed (`withFirstFrame`); without one it is RTK Query's own hook.
 */
export const useClientV1WorkspacesListServiceTypesQuery: AmesioApi<WorkspacesDefinitions>['useClientV1WorkspacesListServiceTypesQuery'] = withFirstFrame(workspacesApi.useClientV1WorkspacesListServiceTypesQuery, {
  endpointName: 'clientV1WorkspacesListServiceTypes',
  offline: {"resource":"workspaces","action":"list-service-types","kind":"read-many","tag":"Workspaces","idParam":"workspaceId","listEndpoints":["clientV1WorkspacesListServiceTypes","clientV1WorkspacesListClients","clientV1WorkspacesListSlots"],"readOneEndpoint":"clientV1WorkspacesReadOne"},
});
/** RTK Query lazy hook for the clientV1WorkspacesReadWorkspaceBookings endpoint. */
export const useLazyClientV1WorkspacesReadWorkspaceBookingsQuery: AmesioApi<WorkspacesDefinitions>['useLazyClientV1WorkspacesReadWorkspaceBookingsQuery'] = workspacesApi.useLazyClientV1WorkspacesReadWorkspaceBookingsQuery;
/**
 * RTK Query hook for the clientV1WorkspacesReadWorkspaceBookings endpoint. Its first render
 * returns what the device holds for the read when an offline runtime is
 * installed (`withFirstFrame`); without one it is RTK Query's own hook.
 */
export const useClientV1WorkspacesReadWorkspaceBookingsQuery: AmesioApi<WorkspacesDefinitions>['useClientV1WorkspacesReadWorkspaceBookingsQuery'] = withFirstFrame(workspacesApi.useClientV1WorkspacesReadWorkspaceBookingsQuery, {
  endpointName: 'clientV1WorkspacesReadWorkspaceBookings',
  offline: {"resource":"workspaces","action":"read-workspace-bookings","kind":"read-one","tag":"Workspaces","idParam":"workspaceId","listEndpoints":["clientV1WorkspacesListServiceTypes","clientV1WorkspacesListClients","clientV1WorkspacesListSlots"],"readOneEndpoint":"clientV1WorkspacesReadOne"},
});
/** RTK Query lazy hook for the clientV1WorkspacesReadClientBookings endpoint. */
export const useLazyClientV1WorkspacesReadClientBookingsQuery: AmesioApi<WorkspacesDefinitions>['useLazyClientV1WorkspacesReadClientBookingsQuery'] = workspacesApi.useLazyClientV1WorkspacesReadClientBookingsQuery;
/**
 * RTK Query hook for the clientV1WorkspacesReadClientBookings endpoint. Its first render
 * returns what the device holds for the read when an offline runtime is
 * installed (`withFirstFrame`); without one it is RTK Query's own hook.
 */
export const useClientV1WorkspacesReadClientBookingsQuery: AmesioApi<WorkspacesDefinitions>['useClientV1WorkspacesReadClientBookingsQuery'] = withFirstFrame(workspacesApi.useClientV1WorkspacesReadClientBookingsQuery, {
  endpointName: 'clientV1WorkspacesReadClientBookings',
  offline: {"resource":"workspaces","action":"read-client-bookings","kind":"read-one","tag":"Workspaces","idParam":"clientId","listEndpoints":["clientV1WorkspacesListServiceTypes","clientV1WorkspacesListClients","clientV1WorkspacesListSlots"],"readOneEndpoint":"clientV1WorkspacesReadOne"},
});
/** RTK Query lazy hook for the clientV1WorkspacesListClients endpoint. */
export const useLazyClientV1WorkspacesListClientsQuery: AmesioApi<WorkspacesDefinitions>['useLazyClientV1WorkspacesListClientsQuery'] = workspacesApi.useLazyClientV1WorkspacesListClientsQuery;
/**
 * RTK Query hook for the clientV1WorkspacesListClients endpoint. Its first render
 * returns what the device holds for the read when an offline runtime is
 * installed (`withFirstFrame`); without one it is RTK Query's own hook.
 */
export const useClientV1WorkspacesListClientsQuery: AmesioApi<WorkspacesDefinitions>['useClientV1WorkspacesListClientsQuery'] = withFirstFrame(workspacesApi.useClientV1WorkspacesListClientsQuery, {
  endpointName: 'clientV1WorkspacesListClients',
  offline: {"resource":"workspaces","action":"list-clients","kind":"read-many","tag":"Workspaces","idParam":"workspaceId","listEndpoints":["clientV1WorkspacesListServiceTypes","clientV1WorkspacesListClients","clientV1WorkspacesListSlots"],"readOneEndpoint":"clientV1WorkspacesReadOne"},
});
/** RTK Query lazy hook for the clientV1WorkspacesListSlots endpoint. */
export const useLazyClientV1WorkspacesListSlotsQuery: AmesioApi<WorkspacesDefinitions>['useLazyClientV1WorkspacesListSlotsQuery'] = workspacesApi.useLazyClientV1WorkspacesListSlotsQuery;
/**
 * RTK Query hook for the clientV1WorkspacesListSlots endpoint. Its first render
 * returns what the device holds for the read when an offline runtime is
 * installed (`withFirstFrame`); without one it is RTK Query's own hook.
 */
export const useClientV1WorkspacesListSlotsQuery: AmesioApi<WorkspacesDefinitions>['useClientV1WorkspacesListSlotsQuery'] = withFirstFrame(workspacesApi.useClientV1WorkspacesListSlotsQuery, {
  endpointName: 'clientV1WorkspacesListSlots',
  offline: {"resource":"workspaces","action":"list-slots","kind":"read-many","tag":"Workspaces","idParam":"workspaceId","listEndpoints":["clientV1WorkspacesListServiceTypes","clientV1WorkspacesListClients","clientV1WorkspacesListSlots"],"readOneEndpoint":"clientV1WorkspacesReadOne"},
});
/** RTK Query lazy hook for the clientV1WorkspacesReadWorkspaceStaff endpoint. */
export const useLazyClientV1WorkspacesReadWorkspaceStaffQuery: AmesioApi<WorkspacesDefinitions>['useLazyClientV1WorkspacesReadWorkspaceStaffQuery'] = workspacesApi.useLazyClientV1WorkspacesReadWorkspaceStaffQuery;
/**
 * RTK Query hook for the clientV1WorkspacesReadWorkspaceStaff endpoint. Its first render
 * returns what the device holds for the read when an offline runtime is
 * installed (`withFirstFrame`); without one it is RTK Query's own hook.
 */
export const useClientV1WorkspacesReadWorkspaceStaffQuery: AmesioApi<WorkspacesDefinitions>['useClientV1WorkspacesReadWorkspaceStaffQuery'] = withFirstFrame(workspacesApi.useClientV1WorkspacesReadWorkspaceStaffQuery, {
  endpointName: 'clientV1WorkspacesReadWorkspaceStaff',
  offline: {"resource":"workspaces","action":"read-workspace-staff","kind":"read-one","tag":"Workspaces","idParam":"workspaceId","listEndpoints":["clientV1WorkspacesListServiceTypes","clientV1WorkspacesListClients","clientV1WorkspacesListSlots"],"readOneEndpoint":"clientV1WorkspacesReadOne"},
});
/** RTK Query lazy hook for the clientV1WorkspacesReadBookingTimeline endpoint. */
export const useLazyClientV1WorkspacesReadBookingTimelineQuery: AmesioApi<WorkspacesDefinitions>['useLazyClientV1WorkspacesReadBookingTimelineQuery'] = workspacesApi.useLazyClientV1WorkspacesReadBookingTimelineQuery;
/**
 * RTK Query hook for the clientV1WorkspacesReadBookingTimeline endpoint. Its first render
 * returns what the device holds for the read when an offline runtime is
 * installed (`withFirstFrame`); without one it is RTK Query's own hook.
 */
export const useClientV1WorkspacesReadBookingTimelineQuery: AmesioApi<WorkspacesDefinitions>['useClientV1WorkspacesReadBookingTimelineQuery'] = withFirstFrame(workspacesApi.useClientV1WorkspacesReadBookingTimelineQuery, {
  endpointName: 'clientV1WorkspacesReadBookingTimeline',
  offline: {"resource":"workspaces","action":"read-booking-timeline","kind":"read-one","tag":"Workspaces","idParam":"bookingId","listEndpoints":["clientV1WorkspacesListServiceTypes","clientV1WorkspacesListClients","clientV1WorkspacesListSlots"],"readOneEndpoint":"clientV1WorkspacesReadOne"},
});
/** RTK Query lazy hook for the clientV1WorkspacesReadServiceType endpoint. */
export const useLazyClientV1WorkspacesReadServiceTypeQuery: AmesioApi<WorkspacesDefinitions>['useLazyClientV1WorkspacesReadServiceTypeQuery'] = workspacesApi.useLazyClientV1WorkspacesReadServiceTypeQuery;
/**
 * RTK Query hook for the clientV1WorkspacesReadServiceType endpoint. Its first render
 * returns what the device holds for the read when an offline runtime is
 * installed (`withFirstFrame`); without one it is RTK Query's own hook.
 */
export const useClientV1WorkspacesReadServiceTypeQuery: AmesioApi<WorkspacesDefinitions>['useClientV1WorkspacesReadServiceTypeQuery'] = withFirstFrame(workspacesApi.useClientV1WorkspacesReadServiceTypeQuery, {
  endpointName: 'clientV1WorkspacesReadServiceType',
  offline: {"resource":"workspaces","action":"read-service-type","kind":"read-one","tag":"Workspaces","idParam":"serviceTypeId","listEndpoints":["clientV1WorkspacesListServiceTypes","clientV1WorkspacesListClients","clientV1WorkspacesListSlots"],"readOneEndpoint":"clientV1WorkspacesReadOne"},
});
/** RTK Query lazy hook for the clientV1WorkspacesReadWorkspaceBooking endpoint. */
export const useLazyClientV1WorkspacesReadWorkspaceBookingQuery: AmesioApi<WorkspacesDefinitions>['useLazyClientV1WorkspacesReadWorkspaceBookingQuery'] = workspacesApi.useLazyClientV1WorkspacesReadWorkspaceBookingQuery;
/**
 * RTK Query hook for the clientV1WorkspacesReadWorkspaceBooking endpoint. Its first render
 * returns what the device holds for the read when an offline runtime is
 * installed (`withFirstFrame`); without one it is RTK Query's own hook.
 */
export const useClientV1WorkspacesReadWorkspaceBookingQuery: AmesioApi<WorkspacesDefinitions>['useClientV1WorkspacesReadWorkspaceBookingQuery'] = withFirstFrame(workspacesApi.useClientV1WorkspacesReadWorkspaceBookingQuery, {
  endpointName: 'clientV1WorkspacesReadWorkspaceBooking',
  offline: {"resource":"workspaces","action":"read-workspace-booking","kind":"read-one","tag":"Workspaces","idParam":"bookingId","listEndpoints":["clientV1WorkspacesListServiceTypes","clientV1WorkspacesListClients","clientV1WorkspacesListSlots"],"readOneEndpoint":"clientV1WorkspacesReadOne"},
});
/** RTK Query lazy hook for the clientV1WorkspacesReadClient endpoint. */
export const useLazyClientV1WorkspacesReadClientQuery: AmesioApi<WorkspacesDefinitions>['useLazyClientV1WorkspacesReadClientQuery'] = workspacesApi.useLazyClientV1WorkspacesReadClientQuery;
/**
 * RTK Query hook for the clientV1WorkspacesReadClient endpoint. Its first render
 * returns what the device holds for the read when an offline runtime is
 * installed (`withFirstFrame`); without one it is RTK Query's own hook.
 */
export const useClientV1WorkspacesReadClientQuery: AmesioApi<WorkspacesDefinitions>['useClientV1WorkspacesReadClientQuery'] = withFirstFrame(workspacesApi.useClientV1WorkspacesReadClientQuery, {
  endpointName: 'clientV1WorkspacesReadClient',
  offline: {"resource":"workspaces","action":"read-client","kind":"read-one","tag":"Workspaces","idParam":"clientId","listEndpoints":["clientV1WorkspacesListServiceTypes","clientV1WorkspacesListClients","clientV1WorkspacesListSlots"],"readOneEndpoint":"clientV1WorkspacesReadOne"},
});
/** RTK Query mutation hook for the clientV1WorkspacesApproveBooking endpoint. */
export const useClientV1WorkspacesApproveBookingMutation: AmesioApi<WorkspacesDefinitions>['useClientV1WorkspacesApproveBookingMutation'] = workspacesApi.useClientV1WorkspacesApproveBookingMutation;
/** RTK Query mutation hook for the clientV1WorkspacesArchiveClient endpoint. */
export const useClientV1WorkspacesArchiveClientMutation: AmesioApi<WorkspacesDefinitions>['useClientV1WorkspacesArchiveClientMutation'] = workspacesApi.useClientV1WorkspacesArchiveClientMutation;
/** RTK Query mutation hook for the clientV1WorkspacesCancelBooking endpoint. */
export const useClientV1WorkspacesCancelBookingMutation: AmesioApi<WorkspacesDefinitions>['useClientV1WorkspacesCancelBookingMutation'] = workspacesApi.useClientV1WorkspacesCancelBookingMutation;
/** RTK Query mutation hook for the clientV1WorkspacesCheckInBooking endpoint. */
export const useClientV1WorkspacesCheckInBookingMutation: AmesioApi<WorkspacesDefinitions>['useClientV1WorkspacesCheckInBookingMutation'] = workspacesApi.useClientV1WorkspacesCheckInBookingMutation;
/** RTK Query mutation hook for the clientV1WorkspacesCreateBooking endpoint. */
export const useClientV1WorkspacesCreateBookingMutation: AmesioApi<WorkspacesDefinitions>['useClientV1WorkspacesCreateBookingMutation'] = workspacesApi.useClientV1WorkspacesCreateBookingMutation;
/** RTK Query mutation hook for the clientV1WorkspacesCreateClient endpoint. */
export const useClientV1WorkspacesCreateClientMutation: AmesioApi<WorkspacesDefinitions>['useClientV1WorkspacesCreateClientMutation'] = workspacesApi.useClientV1WorkspacesCreateClientMutation;
/** RTK Query mutation hook for the clientV1WorkspacesMarkNoShow endpoint. */
export const useClientV1WorkspacesMarkNoShowMutation: AmesioApi<WorkspacesDefinitions>['useClientV1WorkspacesMarkNoShowMutation'] = workspacesApi.useClientV1WorkspacesMarkNoShowMutation;
/** RTK Query mutation hook for the clientV1WorkspacesRejectBooking endpoint. */
export const useClientV1WorkspacesRejectBookingMutation: AmesioApi<WorkspacesDefinitions>['useClientV1WorkspacesRejectBookingMutation'] = workspacesApi.useClientV1WorkspacesRejectBookingMutation;
/** RTK Query mutation hook for the clientV1WorkspacesRescheduleBooking endpoint. */
export const useClientV1WorkspacesRescheduleBookingMutation: AmesioApi<WorkspacesDefinitions>['useClientV1WorkspacesRescheduleBookingMutation'] = workspacesApi.useClientV1WorkspacesRescheduleBookingMutation;
/** RTK Query mutation hook for the clientV1WorkspacesUpdateClient endpoint. */
export const useClientV1WorkspacesUpdateClientMutation: AmesioApi<WorkspacesDefinitions>['useClientV1WorkspacesUpdateClientMutation'] = workspacesApi.useClientV1WorkspacesUpdateClientMutation;
/** RTK Query mutation hook for the clientV1WorkspacesUpsertClient endpoint. */
export const useClientV1WorkspacesUpsertClientMutation: AmesioApi<WorkspacesDefinitions>['useClientV1WorkspacesUpsertClientMutation'] = workspacesApi.useClientV1WorkspacesUpsertClientMutation;
