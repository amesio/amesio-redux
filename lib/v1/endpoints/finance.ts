/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import { type MutationDefinition, type QueryDefinition } from '@reduxjs/toolkit/query/react';
import {
  ClientV1FinanceReadInvoiceSummaryCommand,
  ClientV1FinanceReadInvoiceSummariesCommand,
  ClientV1FinanceReadWorkspacePaymentsCommand,
} from '@amesio/typescript/v1';
import {
  type AmesioApi,
  type AmesioBaseQuery,
  api,
  type ReducerPath,
  type TagType,
} from '../api.ts';
import { withFirstFrame } from '../first-frame.ts';
import { type ClientV1FinanceReadInvoiceSummaryInput } from '../types/client-v1-finance-read-invoice-summary/input.ts';
import { type ClientV1FinanceReadInvoiceSummaryOutput } from '../types/client-v1-finance-read-invoice-summary/output.ts';
import { type ClientV1FinanceReadInvoiceSummariesInput } from '../types/client-v1-finance-read-invoice-summaries/input.ts';
import { type ClientV1FinanceReadInvoiceSummariesOutput } from '../types/client-v1-finance-read-invoice-summaries/output.ts';
import { type ClientV1FinanceReadWorkspacePaymentsInput } from '../types/client-v1-finance-read-workspace-payments/input.ts';
import { type ClientV1FinanceReadWorkspacePaymentsOutput } from '../types/client-v1-finance-read-workspace-payments/output.ts';

/*
 * Module types
 */

/**
 * FinanceDefinitions
 *
 * The `finance` resource's endpoints: each one's argument (the SDK
 * input, plus headers) and answer. Written out rather than inferred, so the
 * handle's type and its hooks' are part of the package's declared API (JSR
 * publishes no inferred export type).
 */
export type FinanceDefinitions = {
  clientV1FinanceReadInvoiceSummary: QueryDefinition<ClientV1FinanceReadInvoiceSummaryInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1FinanceReadInvoiceSummaryOutput, ReducerPath>;
  clientV1FinanceReadInvoiceSummaries: QueryDefinition<ClientV1FinanceReadInvoiceSummariesInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1FinanceReadInvoiceSummariesOutput, ReducerPath>;
  clientV1FinanceReadWorkspacePayments: QueryDefinition<ClientV1FinanceReadWorkspacePaymentsInput & { headers?: Record<string, string> }, AmesioBaseQuery, TagType, ClientV1FinanceReadWorkspacePaymentsOutput, ReducerPath>;
};

/*
 * Module
 */

/**
 * financeApi
 *
 * RTK Query endpoints for the `finance` resource. Exported because
 * the base `api` is created with no endpoints, so only this handle types
 * `util.updateQueryData('<endpoint>', …)` and `endpoints.<endpoint>` by name.
 * `injectEndpoints` returns the same object as `api`: this adds no runtime.
 */
export const financeApi: AmesioApi<FinanceDefinitions> = api.injectEndpoints({
  endpoints: (build) => ({

    /**
     * clientV1FinanceReadInvoiceSummary
     *
     * Get one workspace invoice without the payer
     */
    clientV1FinanceReadInvoiceSummary: build.query<ClientV1FinanceReadInvoiceSummaryOutput, ClientV1FinanceReadInvoiceSummaryInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1FinanceReadInvoiceSummaryCommand(arg as ClientV1FinanceReadInvoiceSummaryInput),
      providesTags: (_result, _error, arg) => [
        { type: 'Finance', id: arg.params?.invoiceId },
        'Finance',
      ],
      extraOptions: {
        offline: {"resource":"finance","action":"read-invoice-summary","kind":"read-one","tag":"Finance","idParam":"invoiceId","readOneEndpoint":"clientV1FinanceReadInvoiceSummary"},
      },
    }),

    /**
     * clientV1FinanceReadInvoiceSummaries
     *
     * List a workspace&#39;s invoices without the payer (paginated)
     */
    clientV1FinanceReadInvoiceSummaries: build.query<ClientV1FinanceReadInvoiceSummariesOutput, ClientV1FinanceReadInvoiceSummariesInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1FinanceReadInvoiceSummariesCommand(arg as ClientV1FinanceReadInvoiceSummariesInput),
      providesTags: (_result, _error, arg) => [
        { type: 'Finance', id: arg.params?.workspaceId },
        'Finance',
      ],
      extraOptions: {
        offline: {"resource":"finance","action":"read-invoice-summaries","kind":"read-one","tag":"Finance","idParam":"workspaceId","readOneEndpoint":"clientV1FinanceReadInvoiceSummary"},
      },
    }),

    /**
     * clientV1FinanceReadWorkspacePayments
     *
     * List a workspace&#39;s payments (paginated)
     */
    clientV1FinanceReadWorkspacePayments: build.query<ClientV1FinanceReadWorkspacePaymentsOutput, ClientV1FinanceReadWorkspacePaymentsInput & { headers?: Record<string, string> }>({
      query: (arg) => new ClientV1FinanceReadWorkspacePaymentsCommand(arg as ClientV1FinanceReadWorkspacePaymentsInput),
      providesTags: (_result, _error, arg) => [
        { type: 'Finance', id: arg.params?.workspaceId },
        'Finance',
      ],
      extraOptions: {
        offline: {"resource":"finance","action":"read-workspace-payments","kind":"read-one","tag":"Finance","idParam":"workspaceId","readOneEndpoint":"clientV1FinanceReadInvoiceSummary"},
      },
    }),
  }),
});

/*
 * Module exports
 */

/** RTK Query lazy hook for the clientV1FinanceReadInvoiceSummary endpoint. */
export const useLazyClientV1FinanceReadInvoiceSummaryQuery: AmesioApi<FinanceDefinitions>['useLazyClientV1FinanceReadInvoiceSummaryQuery'] = financeApi.useLazyClientV1FinanceReadInvoiceSummaryQuery;
/**
 * RTK Query hook for the clientV1FinanceReadInvoiceSummary endpoint. Its first render
 * returns what the device holds for the read when an offline runtime is
 * installed (`withFirstFrame`); without one it is RTK Query's own hook.
 */
export const useClientV1FinanceReadInvoiceSummaryQuery: AmesioApi<FinanceDefinitions>['useClientV1FinanceReadInvoiceSummaryQuery'] = withFirstFrame(financeApi.useClientV1FinanceReadInvoiceSummaryQuery, {
  endpointName: 'clientV1FinanceReadInvoiceSummary',
  offline: {"resource":"finance","action":"read-invoice-summary","kind":"read-one","tag":"Finance","idParam":"invoiceId","readOneEndpoint":"clientV1FinanceReadInvoiceSummary"},
});
/** RTK Query lazy hook for the clientV1FinanceReadInvoiceSummaries endpoint. */
export const useLazyClientV1FinanceReadInvoiceSummariesQuery: AmesioApi<FinanceDefinitions>['useLazyClientV1FinanceReadInvoiceSummariesQuery'] = financeApi.useLazyClientV1FinanceReadInvoiceSummariesQuery;
/**
 * RTK Query hook for the clientV1FinanceReadInvoiceSummaries endpoint. Its first render
 * returns what the device holds for the read when an offline runtime is
 * installed (`withFirstFrame`); without one it is RTK Query's own hook.
 */
export const useClientV1FinanceReadInvoiceSummariesQuery: AmesioApi<FinanceDefinitions>['useClientV1FinanceReadInvoiceSummariesQuery'] = withFirstFrame(financeApi.useClientV1FinanceReadInvoiceSummariesQuery, {
  endpointName: 'clientV1FinanceReadInvoiceSummaries',
  offline: {"resource":"finance","action":"read-invoice-summaries","kind":"read-one","tag":"Finance","idParam":"workspaceId","readOneEndpoint":"clientV1FinanceReadInvoiceSummary"},
});
/** RTK Query lazy hook for the clientV1FinanceReadWorkspacePayments endpoint. */
export const useLazyClientV1FinanceReadWorkspacePaymentsQuery: AmesioApi<FinanceDefinitions>['useLazyClientV1FinanceReadWorkspacePaymentsQuery'] = financeApi.useLazyClientV1FinanceReadWorkspacePaymentsQuery;
/**
 * RTK Query hook for the clientV1FinanceReadWorkspacePayments endpoint. Its first render
 * returns what the device holds for the read when an offline runtime is
 * installed (`withFirstFrame`); without one it is RTK Query's own hook.
 */
export const useClientV1FinanceReadWorkspacePaymentsQuery: AmesioApi<FinanceDefinitions>['useClientV1FinanceReadWorkspacePaymentsQuery'] = withFirstFrame(financeApi.useClientV1FinanceReadWorkspacePaymentsQuery, {
  endpointName: 'clientV1FinanceReadWorkspacePayments',
  offline: {"resource":"finance","action":"read-workspace-payments","kind":"read-one","tag":"Finance","idParam":"workspaceId","readOneEndpoint":"clientV1FinanceReadInvoiceSummary"},
});
