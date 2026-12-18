/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable jsdoc/no-blank-blocks */

/*
 * Module types
 */

/** Output type definition for the OK response status. */

export interface ClientV1WebhooksUpdateOneOutput {
  /**
   * Unix timestamp in milliseconds representing when this resource was created.
   */
  createdAt?: number;
  /**
   * Event types this webhook is subscribed to.
   */
  eventTypes: string[];
  /**
   * Unique identifier of the webhook subscription.
   */
  id: string;
  /**
   * True for the subscription an installed app receives its events through. It can be listed
   * and removed here; its address and secret are the app's, and changing them answers 409
   * WEBHOOK_MANAGED_BY_APP.
   */
  isManagedByApp?: boolean;
  /**
   * A string discriminator that identifies the shape of this response object. Use this field
   * to determine how to parse the response when working with union or polymorphic types.
   */
  kind: "webhook";
  /**
   * Unix timestamp in milliseconds representing when this resource was last updated.
   */
  updatedAt?: number;
  /**
   * The HTTPS endpoint receiving webhook payloads.
   */
  url: string;
}

/**
 * A string discriminator that identifies the shape of this response object. Use this field
 * to determine how to parse the response when working with union or polymorphic types.
 */

