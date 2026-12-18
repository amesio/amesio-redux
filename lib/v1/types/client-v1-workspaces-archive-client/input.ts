/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */

/*
 * Module types
 */

/** Input type definition for this endpoint. */
export interface ClientV1WorkspacesArchiveClientInput {
  params: Params;
}

interface Params {
  /**
   * Client ID.
   */
  clientId: string;
  /**
   * Unique identifier of the workspace.
   */
  workspaceId: string;
}

