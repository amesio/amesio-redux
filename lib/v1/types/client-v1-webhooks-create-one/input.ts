/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */

/*
 * Module types
 */

/** Input type definition for this endpoint. */
export interface ClientV1WebhooksCreateOneInput {
  body: Body;
}

interface Body {
  /**
   * Array of event type strings to subscribe to (e.g., booking.created,
   * booking.state-changed).
   */
  eventTypes: string[];
  /**
   * HTTPS endpoint that will receive webhook payloads.
   */
  url: string;
  /**
   * The workspace whose events the subscription receives, whoever caused them. Only one the
   * caller is an admin of; with an API key or an access token, only the credential's own (the
   * default).
   */
  workspaceId?: string;
}

