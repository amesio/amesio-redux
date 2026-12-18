/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */

/*
 * Module types
 */

/** Input type definition for this endpoint. */
export interface ClientV1WorkspacesCreateBookingInput {
  body:   Body;
  params: Params;
}

interface Body {
  /**
   * The client the booking is for, one of the workspace's clients.
   */
  clientId: string;
  /**
   * Up to 20 values the caller keeps on this booking, each a string of at most 500 characters.
   */
  customFields?: { [key: string]: string };
  /**
   * What the caller calls this booking in its own system. Stored and returned unchanged, and
   * the booking list can be filtered by it.
   */
  externalRef?: string;
  /**
   * A note kept on the booking.
   */
  notes?: string;
  /**
   * The service being booked. Its duration sets the end of the booking.
   */
  serviceTypeId: string;
  /**
   * The staff member who takes the booking. Omit to book the workspace's own calendar.
   */
  staffId?: string;
  /**
   * When the booking starts, ISO 8601. Must be in the future.
   */
  startAt: Date;
}

interface Params {
  /**
   * Unique identifier of the workspace.
   */
  workspaceId: string;
}

