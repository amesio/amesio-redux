/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */

/*
 * Module types
 */

/** Input type definition for this endpoint. */
export interface ClientV1FinanceReadWorkspacePaymentsInput {
  params: Params;
  query?: Query;
}

interface Params {
  /**
   * Unique identifier of the workspace.
   */
  workspaceId: string;
}

interface Query {
  /**
   * An opaque cursor returned from a previous paginated response. Pass this value to fetch
   * the next page of results.
   */
  cursor?: string;
  /**
   * Inclusive upper bound for the payment window (ISO 8601). Omit to include the latest
   * payments.
   */
  end?: string;
  /**
   * The maximum number of items to return in a single page of results. Defaults to 25; the
   * maximum allowed value is 100.
   */
  limit?: number;
  /**
   * Inclusive lower bound for the payment window (ISO 8601). Omit to include the earliest
   * payments.
   */
  start?: string;
  /**
   * Restrict the list to payments in a single status. Omit to return payments in every status.
   */
  status?: StatusFilter;
}

/**
 * Restrict the list to payments in a single status. Omit to return payments in every status.
 */
type StatusFilter = "pending" | "paid" | "refunded" | "failed";

