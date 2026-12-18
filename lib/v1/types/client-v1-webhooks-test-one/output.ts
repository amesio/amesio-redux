/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable jsdoc/no-blank-blocks */

/*
 * Module types
 */

/** Output type definition for the OK response status. */

export interface ClientV1WebhooksTestOneOutput {
  /**
   * The synthetic event type used for the test payload.
   */
  eventType: string;
  /**
   * Unique identifier of the recorded test delivery attempt.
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
   * Outcome of the test delivery. "delivered" when the endpoint responded with a 2xx/3xx
   * status, "failed" otherwise.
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
 * Outcome of the test delivery. "delivered" when the endpoint responded with a 2xx/3xx
 * status, "failed" otherwise.
 */
export type DeliveryStatus = "delivered" | "failed";

