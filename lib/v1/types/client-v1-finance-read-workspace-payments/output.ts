/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable jsdoc/no-blank-blocks */

/*
 * Module types
 */

/** Output type definition for the OK response status. */

export interface ClientV1FinanceReadWorkspacePaymentsOutput {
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
   * The numeric payment amount. Pair with the currency field to interpret the value. For
   * example, 29.99 with currency "USD" represents twenty-nine dollars and ninety-nine cents.
   */
  amount: number;
  /**
   * Unix timestamp in milliseconds representing when this payment was created.
   */
  createdAt: number;
  /**
   * ISO 4217 three-letter currency code identifying the currency in which the amount is
   * denominated.
   */
  currency: string;
  /**
   * UUID v4 identifier of the event this payment was made for.
   */
  eventId: string;
  /**
   * A string discriminator that identifies the shape of this response object. Use this field
   * to determine how to parse the response when working with union or polymorphic types.
   */
  kind: "payment";
  /**
   * UUID v4 unique identifier of this payment record.
   */
  paymentId: string;
  /**
   * The current status of the payment. Lifecycle: pending (waiting for provider confirmation)
   * → paid (charge succeeded) or failed (charge declined). A paid payment can further
   * transition to refunded.
   */
  status: PaymentStatus;
}

/**
 * A string discriminator that identifies the shape of this response object. Use this field
 * to determine how to parse the response when working with union or polymorphic types.
 */

/**
 * The current status of the payment. Lifecycle: pending (waiting for provider confirmation)
 * → paid (charge succeeded) or failed (charge declined). A paid payment can further
 * transition to refunded.
 */
export type PaymentStatus = "pending" | "paid" | "refunded" | "failed";

