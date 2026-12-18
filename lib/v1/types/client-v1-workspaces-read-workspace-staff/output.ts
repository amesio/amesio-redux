/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable jsdoc/no-blank-blocks */

/*
 * Module types
 */

/** Output type definition for the OK response status. */

export interface ClientV1WorkspacesReadWorkspaceStaffOutput {
  /**
   * The list of staff members in the workspace.
   */
  items: Item[];
}

export interface Item {
  /**
   * Identifier of the staff member's calendar, used to key their availability rules, or null
   * when the user record is unavailable.
   */
  calendarId: null | string;
  /**
   * The member's address, null when their account cannot be read.
   */
  email: null | string;
  /**
   * Display name of the staff member, or null when the user record is unavailable.
   */
  name: null | string;
  /**
   * Unix timestamp in milliseconds of their next booking in the coming month.
   */
  nextShift: number | null;
  /**
   * What they may do on top of their role.
   */
  permissions: string[];
  /**
   * Their work number.
   */
  phone: null | string;
  /**
   * The member's role within the workspace.
   */
  role: Role;
  /**
   * The services they deliver.
   */
  services: string[];
  /**
   * IANA timezone of the staff member, or null when none is set.
   */
  timezone: null | string;
  /**
   * What they do here.
   */
  title: null | string;
  /**
   * UUID v4 identifier of the staff member.
   */
  userId: string;
}

/**
 * The member's role within the workspace.
 */
export type Role = "owner" | "admin" | "staff" | "viewer";

