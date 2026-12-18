/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */

/*
 * Module types
 */

/** Input type definition for this endpoint. */
export interface ClientV1WorkspacesReadServiceTypeInput {
  params: Params;
}

interface Params {
  /**
   * Service ID.
   */
  serviceTypeId: string;
  /**
   * Unique identifier of the workspace.
   */
  workspaceId: string;
}

