/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable jsdoc/no-blank-blocks */

/*
 * Module types
 */

/** Output type definition for the OK response status. */

export interface ClientV1WorkspacesUpsertClientOutput {
  /**
   * Unix timestamp in milliseconds.
   */
  archivedAt: number | null;
  /**
   * URL of the client avatar image, or null when none is set.
   */
  avatar?: null | string;
  /**
   * How many bookings the client made.
   */
  bookingCount: number;
  /**
   * Unix timestamp in milliseconds representing when this client was created.
   */
  createdAt?: number;
  /**
   * ISO 4217 code.
   */
  currency: null | string;
  /**
   * Up to 20 values an integration keeps on this client, each a string of at most 500
   * characters. Stored and returned unchanged.
   */
  customFields?: { [key: string]: string };
  /**
   * Client email address, or null when none is on file.
   */
  email?: null | string;
  /**
   * What an integration calls this client in its own system. Stored and returned unchanged.
   */
  externalRef?: string;
  /**
   * Unique identifier of the client.
   */
  id: string;
  /**
   * Internal notes.
   */
  internalNotes: null | string;
  /**
   * True when this request created the client.
   */
  isCreated: boolean;
  /**
   * Present, and true, only for a client nobody confirmed: a public form or a recruiting
   * invitation made it. Set and cleared by Amesio alone (only the person proving their
   * address confirms it); marketing, CRM and chat connectors skip it unless the owner opts
   * in, and so should an integration that adds clients to a mailing list.
   */
  isUnconfirmed?: boolean;
  /**
   * Unix timestamp in milliseconds.
   */
  lastBookingAt: number | null;
  /**
   * Client display name.
   */
  name: string;
  /**
   * Client phone number, or null when none is on file.
   */
  phone?: null | string;
  /**
   * The tags.
   */
  tags: string[];
  /**
   * In minor units.
   */
  totalSpent: number | null;
  /**
   * Unix timestamp in milliseconds representing when this client was last updated.
   */
  updatedAt?: number;
  /**
   * The Amesio account linked to this client, null for none.
   */
  userId: null | string;
  /**
   * What was dropped because the client reached a cap: tags (25) or custom fields (20).
   * Absent when nothing was.
   */
  warnings?: Warning[];
}

export type Warning = "tags_dropped" | "custom_fields_dropped" | "untrusted_skipped" | "unconfirmed_confirmed";

