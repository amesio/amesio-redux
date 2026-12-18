/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */

/*
 * Module types
 */

/** Input type definition for this endpoint. */
export interface ClientV1WorkspacesCancelBookingInput {
  params: Params;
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

