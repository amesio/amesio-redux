/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */

/*
 * Module types
 */

/** Input type definition for this endpoint. */
export interface ClientV1WorkspacesApproveBookingInput {
  body:   Body;
  params: Params;
}

interface Body {
  /**
   * Identifier of the calendar the booking belongs to.
   */
  calendarId: string;
}

interface Params {
  /**
   * Booking identifier.
   */
  bookingId: string;
  /**
   * Workspace identifier.
   */
  workspaceId: string;
}

