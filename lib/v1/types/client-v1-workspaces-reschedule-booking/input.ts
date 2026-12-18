/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */

/*
 * Module types
 */

/** Input type definition for this endpoint. */
export interface ClientV1WorkspacesRescheduleBookingInput {
  body:   Body;
  params: Params;
}

interface Body {
  /**
   * The calendar the booking is on.
   */
  calendarId: string;
  /**
   * The new end, ISO 8601.
   */
  endAt: Date;
  /**
   * Whether to tell the client.
   */
  notify: boolean;
  /**
   * Move to this resource.
   */
  resourceId?: string;
  /**
   * Assign to this staff member.
   */
  staffId?: string;
  /**
   * The new start, ISO 8601.
   */
  startAt: Date;
}

interface Params {
  /**
   * Booking identifier.
   */
  bookingId: string;
  /**
   * Unique identifier of the workspace.
   */
  workspaceId: string;
}

