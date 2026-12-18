/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */

/*
 * Module types
 */

/** Input type definition for this endpoint. */
export interface ClientV1WorkspacesUpdateClientInput {
  body?:  Body;
  params: Params;
}

interface Body {
  /**
   * Up to 20 values an integration keeps on this client, each a string of at most 500
   * characters. Stored and returned unchanged.
   */
  customFields?: { [key: string]: string };
  /**
   * The address.
   */
  email?: string;
  /**
   * What an integration calls this client in its own system. Stored and returned unchanged.
   */
  externalRef?: string;
  /**
   * The name.
   */
  name?: string;
  /**
   * Internal notes.
   */
  notes?: string;
  /**
   * The number.
   */
  phone?: string;
  /**
   * The tags.
   */
  tags?: string[];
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

