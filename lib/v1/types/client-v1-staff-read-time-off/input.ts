/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */

/*
 * Module types
 */

/** Input type definition for this endpoint. */
export interface ClientV1StaffReadTimeOffInput {
  params: Params;
  query:  Query;
}

interface Params {
  /**
   * Unique identifier of the workspace.
   */
  workspaceId: string;
}

interface Query {
  /**
   * Start of the window, ISO 8601.
   */
  from: Date;
  /**
   * End of the window, ISO 8601.
   */
  to: Date;
}

