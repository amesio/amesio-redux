/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable jsdoc/no-blank-blocks */

/*
 * Module types
 */

/** Output type definition for the OK response status. */

export interface ClientV1WorkspacesListClientsOutput {
  /**
   * List of clients.
   */
  items: Item[];
  /**
   * The cursor of the next page, null on the last one.
   */
  nextCursor: null | string;
}

export interface Item {
  /**
   * How many bookings the client made.
   */
  bookingCount: number;
  clientId:     string;
  /**
   * ISO 4217 code.
   */
  currency: null | string;
  /**
   * Up to 20 values an integration keeps on this client, each a string of at most 500
   * characters. Stored and returned unchanged.
   */
  customFields?: { [key: string]: string };
  email:         string;
  /**
   * What an integration calls this client in its own system. Stored and returned unchanged.
   */
  externalRef?: string;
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
  name:          string;
  /**
   * The number, null when unknown.
   */
  phone: null | string;
  /**
   * The tags.
   */
  tags: string[];
  /**
   * In minor units.
   */
  totalSpent: number | null;
}

