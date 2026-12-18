/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable jsdoc/no-blank-blocks */

/*
 * Module types
 */

/** Output type definition for the OK response status. */

export interface ClientV1WorkspacesCreateBookingOutput {
  /**
   * The calendar the booking is on.
   */
  calendarId: string;
  /**
   * Unix timestamp in milliseconds of the end.
   */
  endAt: number;
  /**
   * What the integration that made the booking calls it. Present only when one was given.
   */
  externalRef?: string;
  /**
   * Booking identifier.
   */
  id: string;
  /**
   * Unix timestamp in milliseconds of the start.
   */
  startAt: number;
  /**
   * Booking lifecycle state.
   */
  state: State;
  /**
   * Unix timestamp in milliseconds of the last change.
   */
  updatedAt: number;
}

/**
 * Booking lifecycle state.
 */
export type State = "requested" | "held" | "confirmed" | "active" | "completed" | "cancelled" | "no_show";

