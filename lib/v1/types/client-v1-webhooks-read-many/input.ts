/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */

/*
 * Module types
 */

/** Input type definition for this endpoint. */
export interface ClientV1WebhooksReadManyInput {
  query?: Query;
}

interface Query {
  /**
   * List every subscription that listens to this workspace, whoever created it. The caller
   * must be an admin or the owner of it.
   */
  workspaceId?: string;
}

