/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */

/*
 * Module types
 */

/** Input type definition for this endpoint. */
export interface ClientV1WebhooksUpdateOneInput {
  body?:  Body;
  params: Params;
}

interface Body {
  /**
   * Whether the subscription is active and receiving deliveries. Set to false to pause
   * delivery without deleting the subscription.
   */
  active?: boolean;
  /**
   * Array of event type strings to subscribe to (e.g., booking.created,
   * booking.state-changed).
   */
  eventTypes?: string[];
  /**
   * HTTPS endpoint that will receive webhook payloads.
   */
  url?: string;
}

interface Params {
  /**
   * Unique identifier of the webhook subscription.
   */
  webhookId: string;
}

