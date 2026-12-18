/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable jsdoc/no-blank-blocks */

/*
 * Module types
 */

/** Output type definition for the OK response status. */

export interface ClientV1WebhooksReplayDeliveryOutput {
  /**
   * The event the delivery carries.
   */
  eventType: string;
  /**
   * The new delivery.
   */
  id: string;
  /**
   * The delivery this one repeats.
   */
  replayOf: string;
  /**
   * The HTTP status the receiver answered, null when the request never reached it.
   */
  responseCode: number | null;
  /**
   * How the attempt ended: delivered, or pending when a retry is scheduled.
   */
  status: Status;
  /**
   * The subscription.
   */
  webhookId: string;
}

/**
 * How the attempt ended: delivered, or pending when a retry is scheduled.
 */
export type Status = "delivered" | "pending" | "failed";

