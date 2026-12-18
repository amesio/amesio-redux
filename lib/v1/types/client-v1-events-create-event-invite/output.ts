/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable jsdoc/no-blank-blocks */

/*
 * Module types
 */

/** Output type definition for the OK response status. */

export interface ClientV1EventsCreateEventInviteOutput {
  /**
   * Creation timestamp in milliseconds.
   */
  createdAt: number;
  /**
   * Event identifier.
   */
  eventId: string;
  /**
   * Invitation identifier.
   */
  id: string;
  /**
   * User ID of the inviter.
   */
  invitedBy: string;
  /**
   * Invitation method.
   */
  method: string;
  /**
   * Assigned role.
   */
  role: Role;
  /**
   * Invitation status.
   */
  status: Status;
}

/**
 * Assigned role.
 */
export type Role = "participant" | "co-host";

/**
 * Invitation status.
 */
export type Status = "pending" | "accepted" | "declined" | "expired";

