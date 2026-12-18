/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */

/*
 * Module types
 */

/** Input type definition for this endpoint. */
export interface ClientV1WebhooksDeleteOneInput {
  params: Params;
}

interface Params {
  /**
   * Unique identifier of the webhook subscription.
   */
  webhookId: string;
}

