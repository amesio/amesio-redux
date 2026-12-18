/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable jsdoc/no-blank-blocks */

/*
 * Module types
 */

/** Output type definition for the OK response status. */

export interface ClientV1WorkspacesReadServiceTypeOutput {
  /**
   * Who delivers it.
   */
  assignedStaff?: string[];
  /**
   * Availability profile.
   */
  availabilityProfileId?: string;
  /**
   * Buffer after.
   */
  bufferAfter?: number;
  /**
   * Buffer before.
   */
  bufferBefore?: number;
  /**
   * Category name.
   */
  category?: string;
  /**
   * Category.
   */
  categoryId: null | string;
  /**
   * Currency.
   */
  currency?: string;
  /**
   * Unix timestamp in milliseconds.
   */
  deletedAt: number | null;
  /**
   * Description.
   */
  description?: string;
  /**
   * Duration.
   */
  durationMinutes: number;
  /**
   * Service ID.
   */
  id: string;
  /**
   * Active.
   */
  isActive: boolean;
  /**
   * Present, and true, when the price is in a currency whose minor unit is not 2 and was
   * saved in hundredths before the price-scale fix and not saved since: check the price and
   * save it again.
   */
  isPriceScaleUnconfirmed?: boolean;
  /**
   * Minimum notice.
   */
  minimumNoticeHours?: number;
  /**
   * Name.
   */
  name: string;
  /**
   * In minor units.
   */
  price?: number;
}

