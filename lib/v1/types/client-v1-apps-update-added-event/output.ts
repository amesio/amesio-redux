/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable jsdoc/no-blank-blocks */

/*
 * Module types
 */

/** Output type definition for the OK response status. */

export interface ClientV1AppsUpdateAddedEventOutput {
  /**
   * The calendar the event is in.
   */
  calendarId: string;
  /**
   * The event.
   */
  eventId: string;
  /**
   * The app's reference.
   */
  externalRef: string;
}

