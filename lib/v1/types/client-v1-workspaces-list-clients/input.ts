/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */

/*
 * Module types
 */

/** Input type definition for this endpoint. */
export interface ClientV1WorkspacesListClientsInput {
  params: Params;
  query?: Query;
}

interface Params {
  /**
   * Workspace identifier.
   */
  workspaceId: string;
}

interface Query {
  /**
   * Pagination cursor.
   */
  cursor?: string;
  /**
   * Only the client with exactly this address (case is ignored). At most one client matches.
   */
  email?: string;
  /**
   * Only clients carrying exactly this external reference.
   */
  externalRef?: string;
  /**
   * For an app or an API key: the kinds of unconfirmed client to list as well,
   * comma-separated (`inbound_form`, a public form made it; `recruiting`, an interview
   * invitation did). Without it a program gets no client nobody confirmed; a person in the
   * console sees them all.
   */
  includeUnconfirmed?: string;
  /**
   * Restrict by the last booking: within 30 or 90 days, older, or never.
   */
  lastSeen?: LastSeen;
  /**
   * Maximum number of items to return.
   */
  limit?: number;
  /**
   * Only clients with exactly this number. Spaces and punctuation are ignored.
   */
  phone?: string;
  /**
   * Text the name or email must contain.
   */
  q?: string;
  /**
   * Restrict to one tag.
   */
  tag?: string;
  /**
   * Only clients changed at or after this instant, Unix milliseconds. The list is then
   * ordered by last change, newest first.
   */
  updatedSince?: number;
}

/**
 * Restrict by the last booking: within 30 or 90 days, older, or never.
 */
type LastSeen = "30d" | "90d" | "older" | "never";

