/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * THE FIRST-FRAME ANSWER.
 *
 * A query hook's first render normally returns nothing: RTK Query starts the
 * request in an effect, so even a read the device can answer shows one frame
 * (or, on a busy thread, seconds) of placeholder. `withFirstFrame` asks the
 * installed interceptor, synchronously and during that render, what the
 * device holds for the read, and returns it as the hook's data until RTK
 * Query has an answer of its own.
 *
 * Without an interceptor that peeks (a web app today) the wrapped hook returns
 * exactly what RTK Query's does.
 *
 * This file carries no template tags, so a test can load it as it is.
 */

/*
 * Module dependencies
 */

import { skipToken } from '@reduxjs/toolkit/query/react';
import { useMemo, useSyncExternalStore } from 'react';

import { peekEpoch, peekRead, subscribePeek, type OfflineEndpointMeta } from './base-query.ts';

/*
 * Module types
 */

/**
 * FirstFrameEndpoint
 *
 * What the wrapper needs to name a hook's read to the interceptor.
 */
export type FirstFrameEndpoint = {
  endpointName: string;
  offline?: OfflineEndpointMeta;
};

type QueryHookOptions = {
  skip?: boolean;
  selectFromResult?: unknown;
} | undefined;

type QueryHookResult = {
  currentData?: unknown;
  isError?: boolean;
};

/*
 * Module variables
 */

const noEpoch = (): number => 0;

/*
 * Module
 */

/**
 * isFirstFrameEligible
 *
 * Whether a render may be answered by the device: the hook is reading (not
 * skipped), RTK Query holds nothing for THIS argument and has not failed, and
 * the caller did not reshape the result. `currentData`, not `data`: after an
 * argument change RTK Query keeps the previous argument's `data`, and the
 * device's answer for the new one is better than that or a placeholder.
 *
 * @param arg - The hook's argument
 * @param options - The hook's options
 * @param result - What RTK Query returned this render
 * @returns Whether to ask the device
 */
export const isFirstFrameEligible = (arg: unknown, options: QueryHookOptions, result: QueryHookResult): boolean => arg !== skipToken
  && options?.skip !== true
  && options?.selectFromResult === undefined
  && result.currentData === undefined
  && result.isError !== true;

/**
 * firstFrameResult
 *
 * RTK Query's result with the device's data in it. `isFetching` is left as
 * reported, so a screen can still show its quiet refresh state.
 *
 * @param result - What RTK Query returned this render
 * @param data - What the device holds
 * @returns The result the hook hands back
 */
export const firstFrameResult = <Result extends object>(result: Result, data: unknown): Result => ({
  ...result,
  data,
  currentData: data,
  isLoading: false,
  isSuccess: true,
  isUninitialized: false,
});

/**
 * withFirstFrame
 *
 * Wrap a generated query hook so its first render returns what the device
 * holds.
 *
 * @param useQuery - The RTK Query hook
 * @param endpoint - The endpoint's name and offline description
 * @returns A hook of the same type
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const withFirstFrame = <Hook extends (...args: any[]) => any>(useQuery: Hook, endpoint: FirstFrameEndpoint): Hook => {
  const useFirstFrameQuery = (arg: unknown, options?: QueryHookOptions): unknown => {
    const result = useQuery(arg, options) as QueryHookResult;
    const isEligible = isFirstFrameEligible(arg, options, result);
    // A hook that has its data never re-renders for the device's sake.
    const readEpoch = isEligible ? peekEpoch : noEpoch;
    const epoch = useSyncExternalStore(subscribePeek, readEpoch, readEpoch);
    const argKey = isEligible ? JSON.stringify(arg ?? null) : '';
    const first = useMemo(
      () => (isEligible ? peekRead({
        endpointName: endpoint.endpointName,
        offline: endpoint.offline,
        arg,
      }) : undefined),
      // eslint-disable-next-line react-hooks/exhaustive-deps
      [isEligible, epoch, argKey],
    );

    return useMemo(
      () => (first === undefined ? result : firstFrameResult(result, first.data)),
      [result, first],
    );
  };

  return useFirstFrameQuery as unknown as Hook;
};
