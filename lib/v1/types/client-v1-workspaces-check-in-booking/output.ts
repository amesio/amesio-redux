/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable jsdoc/no-blank-blocks */

/*
 * Module types
 */

/** Output type definition for the OK response status. */

export interface ClientV1WorkspacesCheckInBookingOutput {
  /**
   * Unique identifier of the checked-in booking.
   */
  bookingId: string;
  /**
   * Unix timestamp in milliseconds for when the booking was checked in.
   */
  checkedInAt: number;
  /**
   * Lifecycle state of the booking after check-in.
   */
  state: State;
}

/**
 * Lifecycle state of the booking after check-in.
 */
export type State = "requested" | "held" | "confirmed" | "active" | "completed" | "cancelled" | "no_show";

