/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */

/*
 * Module types
 */

/** Input type definition for this endpoint. */
export interface ClientV1FinanceReadInvoiceSummaryInput {
  params: Params;
}

interface Params {
  /**
   * UUID v4 unique identifier of the invoice to retrieve, from the list of invoice summaries.
   */
  invoiceId: string;
  /**
   * Unique identifier of the workspace.
   */
  workspaceId: string;
}

