/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import {
  ClientV1StaffReadTimeOffCommand,
  ClientV1StaffRemoveTimeOffCommand,
  ClientV1StaffUpsertTimeOffCommand,
} from '@amesio/typescript/v1';
import { api } from '../api';
import { withFirstFrame } from '../first-frame';
import { type ClientV1StaffReadTimeOffInput } from '../types/client-v1-staff-read-time-off/input';
import { type ClientV1StaffReadTimeOffOutput } from '../types/client-v1-staff-read-time-off/output';
import { type ClientV1StaffRemoveTimeOffInput } from '../types/client-v1-staff-remove-time-off/input';
import { type ClientV1StaffRemoveTimeOffOutput } from '../types/client-v1-staff-remove-time-off/output';
import { type ClientV1StaffUpsertTimeOffInput } from '../types/client-v1-staff-upsert-time-off/input';
import { type ClientV1StaffUpsertTimeOffOutput } from '../types/client-v1-staff-upsert-time-off/output';

/*
 * Module
 */

/**
 * staffApi
 *
 * RTK Query endpoints for the `staff` resource. Exported because
 * the base `api` is created with no endpoints, so only this handle types
 * `util.updateQueryData('<endpoint>', …)` and `endpoints.<endpoint>` by name.
 * `injectEndpoints` returns the same object as `api`: this adds no runtime.
 */
export const staffApi = api.injectEndpoints({
  endpoints: (build) => ({

    /**
     * clientV1StaffReadTimeOff
     *
     * List the time off the calling app wrote
     */
    clientV1StaffReadTimeOff: build.query<ClientV1StaffReadTimeOffOutput, ClientV1StaffReadTimeOffInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1StaffReadTimeOffCommand(arg as ClientV1StaffReadTimeOffInput),
      providesTags: (_result, _error, arg) => [
        { type: 'Staff', id: arg.params?.workspaceId },
        'Staff',
      ],
      extraOptions: {
        offline: {"resource":"staff","action":"read-time-off","kind":"read-one","tag":"Staff","idParam":"workspaceId","readOneEndpoint":"clientV1StaffReadTimeOff"},
      },
    }),

    /**
     * clientV1StaffRemoveTimeOff
     *
     * Withdraw time off the app wrote
     */
    clientV1StaffRemoveTimeOff: build.mutation<ClientV1StaffRemoveTimeOffOutput, ClientV1StaffRemoveTimeOffInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1StaffRemoveTimeOffCommand(arg as ClientV1StaffRemoveTimeOffInput),
      invalidatesTags: (_result, _error, arg) => [
        { type: 'Staff', id: arg.params?.externalRef },
        { type: 'Staff', id: 'LIST' },
      ],
      extraOptions: {
        offline: {"resource":"staff","action":"remove-time-off","kind":"delete","tag":"Staff","idParam":"externalRef","readOneEndpoint":"clientV1StaffReadTimeOff"},
      },
    }),

    /**
     * clientV1StaffUpsertTimeOff
     *
     * Write a staff member&#39;s time off under the app&#39;s own reference
     */
    clientV1StaffUpsertTimeOff: build.mutation<ClientV1StaffUpsertTimeOffOutput, ClientV1StaffUpsertTimeOffInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1StaffUpsertTimeOffCommand(arg as ClientV1StaffUpsertTimeOffInput),
      // The item and the lists, never the bare tag type: an edit of one
      // resource must not refetch every other read of its kind
      // (api-load-efficiency R10.2).
      invalidatesTags: (_result, _error, arg) => [
        { type: 'Staff', id: arg.params?.externalRef },
        { type: 'Staff', id: 'LIST' },
      ],
      extraOptions: {
        offline: {"resource":"staff","action":"upsert-time-off","kind":"update","tag":"Staff","idParam":"externalRef","readOneEndpoint":"clientV1StaffReadTimeOff"},
      },
    }),
  }),
});

/*
 * Module exports
 */

/** RTK Query lazy hook for the clientV1StaffReadTimeOff endpoint. */
export const { useLazyClientV1StaffReadTimeOffQuery } = staffApi;
/**
 * RTK Query hook for the clientV1StaffReadTimeOff endpoint. Its first render
 * returns what the device holds for the read when an offline runtime is
 * installed (`withFirstFrame`); without one it is RTK Query's own hook.
 */
export const useClientV1StaffReadTimeOffQuery = withFirstFrame(staffApi.useClientV1StaffReadTimeOffQuery, {
  endpointName: 'clientV1StaffReadTimeOff',
  offline: {"resource":"staff","action":"read-time-off","kind":"read-one","tag":"Staff","idParam":"workspaceId","readOneEndpoint":"clientV1StaffReadTimeOff"},
});
/** RTK Query mutation hook for the clientV1StaffRemoveTimeOff endpoint. */
export const { useClientV1StaffRemoveTimeOffMutation } = staffApi;
/** RTK Query mutation hook for the clientV1StaffUpsertTimeOff endpoint. */
export const { useClientV1StaffUpsertTimeOffMutation } = staffApi;
