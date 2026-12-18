/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable jsdoc/no-blank-blocks */

/*
 * Module types
 */

/** Output type definition for the OK response status. */

export interface ClientV1WebhooksReadDeliveriesOutput {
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
   * Unix timestamp in milliseconds representing when the delivery was attempted.
   */
  attemptedAt: number;
  /**
   * The event type that triggered the delivery.
   */
  eventType: string;
  /**
   * Unique identifier of the delivery attempt.
   */
  id: string;
  /**
   * A string discriminator that identifies the shape of this response object. Use this field
   * to determine how to parse the response when working with union or polymorphic types.
   */
  kind: "webhook-delivery";
  /**
   * HTTP status code returned by the subscriber endpoint, or null when the request never
   * reached it.
   */
  responseCode: number | null;
  /**
   * Current status of the delivery attempt.
   */
  status: DeliveryStatus;
  /**
   * Identifier of the webhook subscription the delivery belongs to.
   */
  webhookId: string;
}

/**
 * A string discriminator that identifies the shape of this response object. Use this field
 * to determine how to parse the response when working with union or polymorphic types.
 */

/**
 * Current status of the delivery attempt.
 */
export type DeliveryStatus = "pending" | "delivered" | "failed";

