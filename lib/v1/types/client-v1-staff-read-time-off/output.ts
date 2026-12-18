/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable jsdoc/no-blank-blocks */

/*
 * Module types
 */

/** Output type definition for the OK response status. */

export interface ClientV1StaffReadTimeOffOutput {
  /**
   * The app's time off, in start order.
   */
  items: Item[];
}

export interface Item {
  /**
   * Unix timestamp in milliseconds.
   */
  createdAt: number;
  /**
   * The end, ISO 8601, exclusive.
   */
  endAt: string;
  /**
   * The app's own reference for the time off.
   */
  externalRef: string;
  /**
   * Identifier of the booking block that holds the time off. It changes when the start moves.
   */
  id: string;
  /**
   * A string discriminator that identifies the shape of this response object.
   */
  kind: "staff-time-off";
  /**
   * User id of the staff member.
   */
  staffId: string;
  /**
   * The start, ISO 8601.
   */
  startAt: string;
  /**
   * The mark the app sent with its last write, when it sent one.
   */
  syncRun?: string;
  /**
   * Unix timestamp in milliseconds.
   */
  updatedAt: number;
}

/**
 * A string discriminator that identifies the shape of this response object.
 */

