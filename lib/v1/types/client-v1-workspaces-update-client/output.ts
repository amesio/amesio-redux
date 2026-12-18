/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable jsdoc/no-blank-blocks */

/*
 * Module types
 */

/** Output type definition for the OK response status. */

export interface ClientV1WorkspacesUpdateClientOutput {
  /**
   * Unix timestamp in milliseconds.
   */
  archivedAt: number | null;
  /**
   * Bookings.
   */
  bookingCount: number;
  /**
   * Currency.
   */
  currency: null | string;
  /**
   * Up to 20 values an integration keeps on this client, each a string of at most 500
   * characters. Stored and returned unchanged.
   */
  customFields?: { [key: string]: string };
  /**
   * Email.
   */
  email: null | string;
  /**
   * What an integration calls this client in its own system. Stored and returned unchanged.
   */
  externalRef?: string;
  /**
   * Client ID.
   */
  id: string;
  /**
   * Notes.
   */
  internalNotes: null | string;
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
   * Name.
   */
  name: string;
  /**
   * Phone.
   */
  phone: null | string;
  /**
   * Tags.
   */
  tags: string[];
  /**
   * In minor units.
   */
  totalSpent: number | null;
}

