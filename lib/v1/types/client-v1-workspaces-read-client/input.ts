/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */

/*
 * Module types
 */

/** Input type definition for this endpoint. */
export interface ClientV1WorkspacesReadClientInput {
  params: Params;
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

