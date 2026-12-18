/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable jsdoc/no-blank-blocks */

/*
 * Module types
 */

/** Output type definition for the OK response status. */

export interface ClientV1WorkspacesRejectBookingOutput {
  /**
   * Identifier of the calendar the booking belongs to.
   */
  calendarId: string;
  /**
   * ISO 8601 timestamp of when the booking was cancelled.
   */
  cancelledAt?: string;
  /**
   * Booking identifier.
   */
  id: string;
  /**
   * Booking lifecycle state after rejection.
   */
  state: State;
  /**
   * Unix timestamp in milliseconds of when the booking was last updated.
   */
  updatedAt: number;
}

/**
 * Booking lifecycle state after rejection.
 */
export type State = "requested" | "held" | "confirmed" | "active" | "completed" | "cancelled" | "no_show";

