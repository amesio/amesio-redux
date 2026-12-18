/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable jsdoc/no-blank-blocks */

/*
 * Module types
 */

/** Output type definition for the OK response status. */

export interface ClientV1WebhooksReadManyOutput {
  /**
   * Array of active webhook subscriptions.
   */
  items: WebhookSubscription[];
}

export interface WebhookSubscription {
  eventTypes: string[];
  id:         string;
  /**
   * True for the subscription an installed app receives its events through. It can be listed
   * and removed here; its address and secret are the app's, and changing them answers 409
   * WEBHOOK_MANAGED_BY_APP.
   */
  isManagedByApp?: boolean;
  kind:            "webhook";
  /**
   * Whether the subscription receives deliveries.
   */
  state: State;
  url:   string;
}

/**
 * Whether the subscription receives deliveries.
 */
export type State = "active" | "paused";

