/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable jsdoc/no-blank-blocks */

/*
 * Module types
 */

/** Output type definition for the OK response status. */

export interface ClientV1WorkspacesReadBookingTimelineOutput {
  /**
   * Who the booking books, as far as it can say.
   */
  client: Client;
  /**
   * The video meeting of the booking, null when it has none.
   */
  conferenceLink: null | string;
  /**
   * The history, newest first.
   */
  entries: Entry[];
  /**
   * The latest payment for the booking, null when there is none.
   */
  payment: Payment | null;
}

/**
 * Who the booking books, as far as it can say.
 */
export interface Client {
  /**
   * The client address.
   */
  email: null | string;
  /**
   * The client name.
   */
  name: null | string;
  /**
   * The id on the booking: a Client row or an account.
   */
  partyId: null | string;
  /**
   * The Amesio account to message, null when the client has none.
   */
  userId: null | string;
}

export interface Entry {
  /**
   * Who did it, null for the system.
   */
  actorId: null | string;
  /**
   * Their name, null when it cannot be read.
   */
  actorName: null | string;
  /**
   * In minor units.
   */
  amount: number | null;
  /**
   * Unix timestamp in milliseconds.
   */
  at: number;
  /**
   * Currency.
   */
  currency: null | string;
  /**
   * Kind.
   */
  kind: Kind;
  /**
   * A stable code naming what happened.
   */
  summary: string;
}

/**
 * Kind.
 */
export type Kind = "state" | "payment" | "message" | "no_show" | "fee" | "note";

export interface Payment {
  /**
   * In minor units.
   */
  amount: number;
  /**
   * The brand of the card that paid, null for anything else.
   */
  cardBrand: null | string;
  /**
   * The last four digits of the card that paid, null for anything else.
   */
  cardLast4: null | string;
  /**
   * Unix timestamp in milliseconds.
   */
  chargedAt: number | null;
  /**
   * Currency.
   */
  currency: string;
  /**
   * The payment method type.
   */
  method: null | string;
  /**
   * Provider.
   */
  provider: string;
  /**
   * Status.
   */
  status: string;
}

