/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable jsdoc/no-blank-blocks */

/*
 * Module types
 */

/** Output type definition for the OK response status. */

export interface ClientV1WorkspacesReadClientBookingsOutput {
  /**
   * The list of bookings in the current page of results.
   */
  items: Item[];
  /**
   * An opaque cursor to pass in the next request to fetch the following page. Null when there
   * are no more results.
   */
  nextCursor?: null | string;
}

export interface Item {
  /**
   * Unique identifier of the booking.
   */
  bookingId: string;
  /**
   * Identifier of the service type this booking is for, or null when the booking is not tied
   * to a service type.
   */
  serviceTypeId?: null | string;
  /**
   * Unix timestamp in milliseconds for when the booking starts.
   */
  startAt: number;
  /**
   * Current lifecycle state of the booking.
   */
  status: Status;
}

/**
 * Current lifecycle state of the booking.
 */
export type Status = "requested" | "held" | "confirmed" | "active" | "completed" | "cancelled" | "no_show";

