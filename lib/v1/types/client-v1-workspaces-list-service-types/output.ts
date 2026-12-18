/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable jsdoc/no-blank-blocks */

/*
 * Module types
 */

/** Output type definition for the OK response status. */

export interface ClientV1WorkspacesListServiceTypesOutput {
  /**
   * List of service types.
   */
  items: Item[];
}

export interface Item {
  /**
   * Category the service type is filed under, up to 100 characters. Absent when none is set.
   */
  category?: string;
  /**
   * The service category it is filed under.
   */
  categoryId?: null | string;
  /**
   * `zoom` when bookings of this service get a Zoom meeting; a link-only meeting place's key
   * when they get `meetingLink`.
   */
  conferencing?: null | string;
  /**
   * ISO 4217 code of the price.
   */
  currency?: string;
  /**
   * What the service is.
   */
  description?: string;
  /**
   * Length of one session in minutes, from 5 to 480.
   */
  durationMinutes: number;
  id:              string;
  /**
   * Whether the service type is active.
   */
  isActive: boolean;
  /**
   * Present, and true, when the price is in a currency whose minor unit is not 2 and was
   * saved in hundredths before the price-scale fix and not saved since: check the price and
   * save it again.
   */
  isPriceScaleUnconfirmed?: boolean;
  /**
   * The link bookings get at a link-only meeting place.
   */
  meetingLink?: string;
  name:         string;
  /**
   * Price of one session as an integer amount in the service type's currency. Absent when the
   * service type has no price.
   */
  price?: number;
}

