/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */

/*
 * Module types
 */

/** Input type definition for this endpoint. */
export interface ClientV1WorkspacesListSlotsInput {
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
   * The start of the window, ISO 8601. Defaults to now; a past instant is read as now.
   */
  from?: Date;
  /**
   * The most slots to return, earliest first. Defaults to 100.
   */
  limit?: number;
  /**
   * The service to find times for. Its duration, buffers and minimum notice shape the slots.
   */
  serviceTypeId: string;
  /**
   * Only the slots of this staff member. Omit for everyone who can take the service.
   */
  staffId?: string;
  /**
   * The end of the window, ISO 8601. Defaults to 7 days after the start; at most 31 days
   * after it.
   */
  to?: Date;
}

