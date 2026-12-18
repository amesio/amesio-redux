/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */

/*
 * Module types
 */

/** Input type definition for this endpoint. */
export interface ClientV1StaffUpsertTimeOffInput {
  body:   Body;
  params: Params;
}

interface Body {
  /**
   * The end, ISO 8601, exclusive.
   */
  endAt: Date;
  /**
   * The start, ISO 8601.
   */
  startAt: Date;
  /**
   * A mark of the app's own choosing for the sync run that writes this, returned by the list
   * so the app can tell what a run did not confirm.
   */
  syncRun?: string;
}

interface Params {
  /**
   * The app's own reference for the time off: letters, digits, dot, underscore, colon and
   * hyphen.
   */
  externalRef: string;
  /**
   * User id of the staff member.
   */
  memberId: string;
  /**
   * Unique identifier of the workspace.
   */
  workspaceId: string;
}

