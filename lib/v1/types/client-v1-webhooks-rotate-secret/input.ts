/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */

/*
 * Module types
 */

/** Input type definition for this endpoint. */
export interface ClientV1WebhooksRotateSecretInput {
  body?:  Body;
  params: Params;
}

interface Body {
  /**
   * Seconds the replaced secret keeps signing deliveries next to the new one, so receivers
   * can switch without dropping any. While it runs the `webhook-signature` header carries two
   * values, space-separated: `v1,<new> v1,<previous>` (Standard Webhooks). Defaults to 86,400
   * (24 hours); 0 invalidates the replaced secret at once. A rotation while an older replaced
   * secret still signs ends that older one at once.
   */
  overlapSeconds?: number;
}

interface Params {
  /**
   * Unique identifier of the webhook subscription.
   */
  webhookId: string;
}

