/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */

/*
 * Module types
 */

/** Input type definition for this endpoint. */
export interface ClientV1WebhooksReplayDeliveryInput {
  params: Params;
}

interface Params {
  /**
   * The delivery to send again, as the delivery list names it.
   */
  deliveryId: string;
  /**
   * Unique identifier of the webhook subscription.
   */
  webhookId: string;
}

