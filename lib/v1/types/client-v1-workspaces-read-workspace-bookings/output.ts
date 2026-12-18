/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable jsdoc/no-blank-blocks */

/*
 * Module types
 */

/** Output type definition for the OK response status. */

export interface ClientV1WorkspacesReadWorkspaceBookingsOutput {
  /**
   * The list of items in the current page of results.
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
   * UUID v4 identifier of the calendar that owns this booking. Use it to drive cancel and
   * reschedule actions, which require the calendar id as a path parameter.
   */
  calendarId: string;
  /**
   * Unix timestamp in milliseconds representing when this booking was created.
   */
  createdAt?: number;
  /**
   * The entity that made the booking.
   */
  createdByEntityId: string;
  /**
   * Optional free-text description of the booking, or null when none was provided.
   */
  description?: null | string;
  /**
   * Unix timestamp in milliseconds of the booking end time.
   */
  endAt: number;
  /**
   * UUID v4 identifier of the event this booking is linked to, or null when the booking is
   * not tied to an event.
   */
  eventId?: null | string;
  /**
   * UUID v4 unique identifier of this booking record.
   */
  id: string;
  /**
   * The people and entities the booking involves.
   */
  involvedEntityIds: string[];
  /**
   * A string discriminator that identifies the shape of this response object. Use this field
   * to determine how to parse the response when working with union or polymorphic types.
   */
  kind: "booking";
  /**
   * The bag of the booking: `staffId`, `resourceId`, `serviceTypeId` and caller keys.
   */
  metadata: { [key: string]: any } | null;
  /**
   * Unix timestamp in milliseconds of the booking start time.
   */
  startAt: number;
  /**
   * Current lifecycle state of the booking.
   */
  state: BookingState;
  /**
   * Human-readable title of the booking.
   */
  title: string;
  /**
   * Unix timestamp in milliseconds representing when this booking was last updated.
   */
  updatedAt?: number;
}

/**
 * A string discriminator that identifies the shape of this response object. Use this field
 * to determine how to parse the response when working with union or polymorphic types.
 */

/**
 * Current lifecycle state of the booking.
 */
export type BookingState = "requested" | "held" | "confirmed" | "active" | "completed" | "cancelled" | "no_show";

