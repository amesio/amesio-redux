/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable jsdoc/no-blank-blocks */

/*
 * Module types
 */

/** Output type definition for the OK response status. */

export interface ClientV1WorkspacesListSlotsOutput {
  /**
   * The free slots, earliest first.
   */
  items: Slot[];
}

export interface Slot {
  /**
   * Unix timestamp in milliseconds of the slot end: the start plus the service duration.
   */
  endAt: number;
  /**
   * The staff members who can take the slot.
   */
  staffIds: string[];
  /**
   * Unix timestamp in milliseconds of the slot start.
   */
  startAt: number;
}

