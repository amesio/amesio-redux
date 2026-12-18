/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable jsdoc/no-blank-blocks */

/*
 * Module types
 */

/** Output type definition for the OK response status. */

export interface ClientV1FinanceReadInvoiceSummariesOutput {
  /**
   * The list of items in the current page of results.
   */
  items: Item[];
  /**
   * An opaque cursor to pass in the next request to fetch the following page. Null when there
   * are no more results.
   */
  nextCursor?: null | string;
}

export interface Item {
  /**
   * The invoice total, at `amountScale`. Pair with the currency field to interpret the value.
   */
  amount: number;
  /**
   * The exponent `amount` and `taxAmount` are stored at: the amount is `amount /
   * 10^amountScale` in major units.
   */
  amountScale: number;
  /**
   * The booking it was issued for; absent when none.
   */
  bookingId?: string;
  /**
   * Unix timestamp in milliseconds of when this invoice was created.
   */
  createdAt: number;
  /**
   * ISO 4217 three-letter currency code.
   */
  currency: string;
  /**
   * Unix timestamp in milliseconds of when this invoice is due; absent when it has no due
   * date.
   */
  dueAt?: number;
  /**
   * UUID v4 unique identifier of this invoice record.
   */
  invoiceId: string;
  /**
   * Unix timestamp in milliseconds of when this invoice was issued.
   */
  issuedAt: number;
  /**
   * A string discriminator that identifies the shape of this response object.
   */
  kind: "invoice_summary";
  /**
   * Human-readable invoice number, unique within the workspace.
   */
  number: string;
  /**
   * The current lifecycle status of the invoice.
   */
  status: InvoiceStatus;
  /**
   * The tax, at `amountScale`; absent when none.
   */
  taxAmount?: number;
  /**
   * Unix timestamp in milliseconds of when this invoice was last updated.
   */
  updatedAt: number;
}

/**
 * A string discriminator that identifies the shape of this response object.
 */

/**
 * The current lifecycle status of the invoice.
 */
export type InvoiceStatus = "draft" | "open" | "paid" | "void" | "uncollectible";

