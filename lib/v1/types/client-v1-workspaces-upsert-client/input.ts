/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */

/*
 * Module types
 */

/** Input type definition for this endpoint. */
export interface ClientV1WorkspacesUpsertClientInput {
  body:   Body;
  params: Params;
}

interface Body {
  /**
   * Values to fill by name, each a string of at most 500 characters; an empty one, or one the
   * client already has, is ignored. 20 at most in all; the rest are dropped and named in
   * `warnings`.
   */
  customFields?: { [key: string]: string };
  /**
   * Client email. Filled only on a client that has none.
   */
  email?: string;
  /**
   * What your integration calls this client in its own system. Filled only on a client that
   * has none. Matched only against references the same app (or, for an API key or a person,
   * the workspace itself) set.
   */
  externalRef?: string;
  /**
   * What identifies the client: its email (compared without case), its phone number (compared
   * as digits and a leading plus) or its external reference (exact). The body must carry that
   * field.
   */
  matchBy: MatchBy;
  /**
   * Client name. Needed when the client is created; a client found keeps its own.
   */
  name?: string;
  /**
   * Client phone number. Filled only on a client that has none. To match by it,
   * international: a plus and 8 to 15 digits.
   */
  phone?: string;
  /**
   * Tags to add; the client keeps the ones it has.
   */
  tags?: string[];
  /**
   * The values come from a source anyone may forge, such as a public form. The upsert then
   * only creates a client, marked unconfirmed (`isUnconfirmed` on the client, a mark no
   * update can set or clear, and the client holds no claim on its address or phone:
   * marketing, CRM, chat and workflow flows skip it unless the owner opts in; only the person
   * proving the address themselves confirms it); a client the value already finds is left
   * exactly as it is, and `warnings` names `untrusted_skipped`.
   */
  untrusted?: boolean;
}

/**
 * What identifies the client: its email (compared without case), its phone number (compared
 * as digits and a leading plus) or its external reference (exact). The body must carry that
 * field.
 */
type MatchBy = "email" | "phone" | "externalRef";

interface Params {
  /**
   * Workspace identifier.
   */
  workspaceId: string;
}

