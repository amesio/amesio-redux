/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */

/*
 * Module types
 */

/** Input type definition for this endpoint. */
export interface ClientV1StaffRemoveTimeOffInput {
  params: Params;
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

