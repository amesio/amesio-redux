/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */

/*
 * Module types
 */

/** Input type definition for this endpoint. */
export interface ClientV1AppsUpdateAddedEventInput {
  body?:  Body;
  params: Params;
}

interface Body {
  /**
   * Up to 2,000 characters of plain text.
   */
  description?: string;
  /**
   * ISO 8601 with an offset.
   */
  endAt?: string;
  /**
   * Where it is; an empty string clears it.
   */
  place?: string;
  /**
   * ISO 8601 with an offset.
   */
  startAt?: string;
  /**
   * IANA time zone.
   */
  timezone?: string;
  /**
   * The new title.
   */
  title?: string;
}

interface Params {
  /**
   * The app's own reference for the event, as its link carried it.
   */
  externalRef: string;
}

