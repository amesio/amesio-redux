/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */

/*
 * Module types
 */

/** Input type definition for this endpoint. */
export interface ClientV1EventsCreateEventInviteInput {
  body?:  Body;
  params: Params;
}

interface Body {
  /**
   * Email of the person to invite
   */
  inviteeEmail?: string;
  /**
   * User id of a friend to invite; use it for friends with no username
   */
  inviteeUserId?: string;
  /**
   * Username (slug) of the user to invite
   */
  inviteeUsername?: string;
  /**
   * Role to assign
   */
  role?: Role;
}

/**
 * Role to assign
 */
type Role = "participant" | "co-host";

interface Params {
  /**
   * UUID of the event
   */
  eventId: string;
}

