/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */

/*
 * Module types
 */

/** Input type definition for this endpoint. */
export interface ClientV1AppsCancelAddedEventInput {
  params: Params;
}

interface Params {
  /**
   * The app's own reference for the event, as its link carried it.
   */
  externalRef: string;
}

