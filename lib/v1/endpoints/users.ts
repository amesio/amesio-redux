/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import { type MutationDefinition, type QueryDefinition } from '@reduxjs/toolkit/query/react';
import {
  ClientV1UsersWhoamiCommand,
} from '@amesio/typescript/v1';
import {
  type AmesioApi,
  type AmesioBaseQuery,
  api,
  type ReducerPath,
  type TagType,
} from '../api.ts';
import { withFirstFrame } from '../first-frame.ts';
import { type ClientV1UsersWhoamiInput } from '../types/client-v1-users-whoami/input.ts';
import { type ClientV1UsersWhoamiOutput } from '../types/client-v1-users-whoami/output.ts';

/*
 * Module types
 */

/**
 * UsersDefinitions
 *
 * The `users` resource's endpoints: each one's argument (the SDK
 * input, plus headers) and answer. Written out rather than inferred, so the
 * handle's type and its hooks' are part of the package's declared API (JSR
 * publishes no inferred export type).
 */
export type UsersDefinitions = {
  clientV1UsersWhoami: QueryDefinition<ClientV1UsersWhoamiInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1UsersWhoamiOutput, ReducerPath>;
};

/*
 * Module
 */

/**
 * usersApi
 *
 * RTK Query endpoints for the `users` resource. Exported because
 * the base `api` is created with no endpoints, so only this handle types
 * `util.updateQueryData('<endpoint>', …)` and `endpoints.<endpoint>` by name.
 * `injectEndpoints` returns the same object as `api`: this adds no runtime.
 */
export const usersApi: AmesioApi<UsersDefinitions> = api.injectEndpoints({
  endpoints: (build) => ({

    /**
     * clientV1UsersWhoami
     *
     * Get the authenticated user identity
     */
    clientV1UsersWhoami: build.query<ClientV1UsersWhoamiOutput, ClientV1UsersWhoamiInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1UsersWhoamiCommand(arg as ClientV1UsersWhoamiInput),
      providesTags: ['Users'],
      extraOptions: {
        offline: {"resource":"users","action":"whoami","kind":"read","tag":"Users"},
      },
    }),
  }),
});

/*
 * Module exports
 */

/** RTK Query lazy hook for the clientV1UsersWhoami endpoint. */
export const useLazyClientV1UsersWhoamiQuery: AmesioApi<UsersDefinitions>['useLazyClientV1UsersWhoamiQuery'] = usersApi.useLazyClientV1UsersWhoamiQuery;
/**
 * RTK Query hook for the clientV1UsersWhoami endpoint. Its first render
 * returns what the device holds for the read when an offline runtime is
 * installed (`withFirstFrame`); without one it is RTK Query's own hook.
 */
export const useClientV1UsersWhoamiQuery: AmesioApi<UsersDefinitions>['useClientV1UsersWhoamiQuery'] = withFirstFrame(usersApi.useClientV1UsersWhoamiQuery, {
  endpointName: 'clientV1UsersWhoami',
  offline: {"resource":"users","action":"whoami","kind":"read","tag":"Users"},
});
