/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/*
 * Module dependencies
 */

import {
  ClientV1FinanceReadInvoiceSummaryCommand,
  ClientV1FinanceReadInvoiceSummariesCommand,
  ClientV1FinanceReadWorkspacePaymentsCommand,
} from '@amesio/typescript/v1';
import { api } from '../api';
import { withFirstFrame } from '../first-frame';
import { type ClientV1FinanceReadInvoiceSummaryInput } from '../types/client-v1-finance-read-invoice-summary/input';
import { type ClientV1FinanceReadInvoiceSummaryOutput } from '../types/client-v1-finance-read-invoice-summary/output';
import { type ClientV1FinanceReadInvoiceSummariesInput } from '../types/client-v1-finance-read-invoice-summaries/input';
import { type ClientV1FinanceReadInvoiceSummariesOutput } from '../types/client-v1-finance-read-invoice-summaries/output';
import { type ClientV1FinanceReadWorkspacePaymentsInput } from '../types/client-v1-finance-read-workspace-payments/input';
import { type ClientV1FinanceReadWorkspacePaymentsOutput } from '../types/client-v1-finance-read-workspace-payments/output';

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
export const financeApi = api.injectEndpoints({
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
export const { useLazyClientV1FinanceReadInvoiceSummaryQuery } = financeApi;
/**
 * RTK Query hook for the clientV1FinanceReadInvoiceSummary endpoint. Its first render
 * returns what the device holds for the read when an offline runtime is
 * installed (`withFirstFrame`); without one it is RTK Query's own hook.
 */
export const useClientV1FinanceReadInvoiceSummaryQuery = withFirstFrame(financeApi.useClientV1FinanceReadInvoiceSummaryQuery, {
  endpointName: 'clientV1FinanceReadInvoiceSummary',
  offline: {"resource":"finance","action":"read-invoice-summary","kind":"read-one","tag":"Finance","idParam":"invoiceId","readOneEndpoint":"clientV1FinanceReadInvoiceSummary"},
});
/** RTK Query lazy hook for the clientV1FinanceReadInvoiceSummaries endpoint. */
export const { useLazyClientV1FinanceReadInvoiceSummariesQuery } = financeApi;
/**
 * RTK Query hook for the clientV1FinanceReadInvoiceSummaries endpoint. Its first render
 * returns what the device holds for the read when an offline runtime is
 * installed (`withFirstFrame`); without one it is RTK Query's own hook.
 */
export const useClientV1FinanceReadInvoiceSummariesQuery = withFirstFrame(financeApi.useClientV1FinanceReadInvoiceSummariesQuery, {
  endpointName: 'clientV1FinanceReadInvoiceSummaries',
  offline: {"resource":"finance","action":"read-invoice-summaries","kind":"read-one","tag":"Finance","idParam":"workspaceId","readOneEndpoint":"clientV1FinanceReadInvoiceSummary"},
});
/** RTK Query lazy hook for the clientV1FinanceReadWorkspacePayments endpoint. */
export const { useLazyClientV1FinanceReadWorkspacePaymentsQuery } = financeApi;
/**
 * RTK Query hook for the clientV1FinanceReadWorkspacePayments endpoint. Its first render
 * returns what the device holds for the read when an offline runtime is
 * installed (`withFirstFrame`); without one it is RTK Query's own hook.
 */
export const useClientV1FinanceReadWorkspacePaymentsQuery = withFirstFrame(financeApi.useClientV1FinanceReadWorkspacePaymentsQuery, {
  endpointName: 'clientV1FinanceReadWorkspacePayments',
  offline: {"resource":"finance","action":"read-workspace-payments","kind":"read-one","tag":"Finance","idParam":"workspaceId","readOneEndpoint":"clientV1FinanceReadInvoiceSummary"},
});
