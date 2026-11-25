/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import {
  ClientV1UsersWhoamiCommand,
} from '@amesio/typescript/v1';
import { api } from '../api';
import { withFirstFrame } from '../first-frame';
import { type ClientV1UsersWhoamiInput } from '../types/client-v1-users-whoami/input';
import { type ClientV1UsersWhoamiOutput } from '../types/client-v1-users-whoami/output';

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
export const usersApi = api.injectEndpoints({
  endpoints: (build) => ({

    /**
     * clientV1UsersWhoami
     *
     * Get the authenticated user identity
     */
    clientV1UsersWhoami: build.query<ClientV1UsersWhoamiOutput, Omit<ClientV1UsersWhoamiInput, 'headers'> & { headers?: ClientV1UsersWhoamiInput['headers'] }>({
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
export const { useLazyClientV1UsersWhoamiQuery } = usersApi;
/**
 * RTK Query hook for the clientV1UsersWhoami endpoint. Its first render
 * returns what the device holds for the read when an offline runtime is
 * installed (`withFirstFrame`); without one it is RTK Query's own hook.
 */
export const useClientV1UsersWhoamiQuery = withFirstFrame(usersApi.useClientV1UsersWhoamiQuery, {
  endpointName: 'clientV1UsersWhoami',
  offline: {"resource":"users","action":"whoami","kind":"read","tag":"Users"},
});
