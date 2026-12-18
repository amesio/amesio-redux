/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable jsdoc/no-blank-blocks */

/*
 * Module types
 */

/** Output type definition for the OK response status. */

export interface ClientV1WebhooksRotateSecretOutput {
  /**
   * Identifier of the webhook subscription whose secret was rotated.
   */
  id: string;
  /**
   * A string discriminator that identifies the shape of this response object. Use this field
   * to determine how to parse the response when working with union or polymorphic types.
   */
  kind: "webhook-secret";
  /**
   * The newly generated HMAC-SHA256 signing secret. Store it securely now: it is shown only
   * once and cannot be retrieved later.
   */
  secret: string;
}

/**
 * A string discriminator that identifies the shape of this response object. Use this field
 * to determine how to parse the response when working with union or polymorphic types.
 */

