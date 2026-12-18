/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */

/*
 * Module types
 */

/** Input type definition for this endpoint. */
export interface ClientV1WorkspacesReadWorkspaceBookingsInput {
  params: Params;
  query?: Query;
}

interface Params {
  /**
   * Unique identifier of the workspace.
   */
  workspaceId: string;
}

interface Query {
  /**
   * Bookings involving this client.
   */
  clientId?: string;
  /**
   * An opaque cursor returned from a previous paginated response. Pass this value to fetch
   * the next page of results.
   */
  cursor?: string;
  /**
   * Only the booking carrying exactly this external reference.
   */
  externalRef?: string;
  /**
   * Bookings starting at or after this instant, ISO 8601. Needs `to`.
   */
  from?: string;
  /**
   * The maximum number of items to return in a single page of results. Defaults to 25; the
   * maximum allowed value is 100.
   */
  limit?: number;
  /**
   * Bookings whose title holds this text.
   */
  q?: string;
  /**
   * Bookings on this resource.
   */
  resourceId?: string;
  /**
   * Bookings of this service.
   */
  serviceTypeId?: string;
  /**
   * Bookings of this staff member.
   */
  staffId?: string;
  /**
   * Restrict the list to bookings in a single lifecycle state. Omit to return bookings in
   * every state.
   */
  status?: StateFilter;
  /**
   * Bookings starting at or before this instant, ISO 8601. Needs `from`.
   */
  to?: string;
  /**
   * Only bookings changed at or after this instant, Unix milliseconds. The list is then
   * ordered by last change, newest first.
   */
  updatedSince?: number;
}

/**
 * Restrict the list to bookings in a single lifecycle state. Omit to return bookings in
 * every state.
 */
type StateFilter = "requested" | "held" | "confirmed" | "active" | "completed" | "cancelled" | "no_show";

