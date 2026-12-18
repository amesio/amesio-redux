/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable jsdoc/no-blank-blocks */

/*
 * Module types
 */

/** Output type definition for the OK response status. */

export interface ClientV1WorkspacesReadOneOutput {
  /**
   * Identifier of the workspace default calendar, or null when none is configured.
   */
  calendarId: null | string;
  /**
   * Unix timestamp in milliseconds representing when this workspace was created.
   */
  createdAt: number;
  /**
   * The workspace currency (ISO 4217, upper case) new prices and the reports default to, when
   * one is set.
   */
  currency?: string;
  /**
   * Workspace description, or null when none is set.
   */
  description?: null | string;
  /**
   * Identifier of the workspace embed widget, or null when no widget has been provisioned.
   */
  embedId: null | string;
  /**
   * Unique identifier of the workspace.
   */
  id: string;
  /**
   * Identifier of the organization that owns this workspace, or null when the workspace is
   * not linked to an organization.
   */
  organizationId: null | string;
  /**
   * Workspace title.
   */
  title: string;
}

