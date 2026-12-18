/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable jsdoc/no-blank-blocks */

/*
 * Module types
 */

/** Output type definition for the OK response status. */

export interface ClientV1WorkspacesArchiveClientOutput {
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
   * Email.
   */
  email: null | string;
  /**
   * Client ID.
   */
  id: string;
  /**
   * Notes.
   */
  internalNotes: null | string;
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

