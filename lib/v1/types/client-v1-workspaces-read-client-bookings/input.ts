/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */

/*
 * Module types
 */

/** Input type definition for this endpoint. */
export interface ClientV1WorkspacesReadClientBookingsInput {
  params: Params;
  query?: Query;
}

interface Params {
  /**
   * Unique identifier of the client.
   */
  clientId: string;
  /**
   * Workspace identifier.
   */
  workspaceId: string;
}

interface Query {
  /**
   * An opaque cursor returned from a previous paginated response. Pass this value to fetch
   * the next page of results.
   */
  cursor?: string;
  /**
   * The maximum number of items to return in a single page of results. Defaults to 25; the
   * maximum allowed value is 100.
   */
  limit?: number;
}

