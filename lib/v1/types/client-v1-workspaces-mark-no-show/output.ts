/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable jsdoc/no-blank-blocks */

/*
 * Module types
 */

/** Output type definition for the OK response status. */

export interface ClientV1WorkspacesMarkNoShowOutput {
  /**
   * Unix timestamp in milliseconds of when the no-show record was created.
   */
  createdAt: number;
  /**
   * ISO 8601 timestamp of when the no-show was recorded.
   */
  markedAt: string;
  /**
   * Optional reason recorded with the no-show.
   */
  reason?: string;
  /**
   * Unix timestamp in milliseconds of when the no-show record was last updated.
   */
  updatedAt: number;
  /**
   * Identifier of the participant marked as a no-show.
   */
  userId: string;
  /**
   * Whether the no-show has been waived. Always false for a freshly created record.
   */
  waived: boolean;
  /**
   * ISO 8601 timestamp of when the no-show was waived, if it has been.
   */
  waivedAt?: string;
}

