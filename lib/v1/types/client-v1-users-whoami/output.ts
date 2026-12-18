/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable jsdoc/no-blank-blocks */

/*
 * Module types
 */

/** Output type definition for the OK response status. */

export interface ClientV1UsersWhoamiOutput {
  /**
   * The saved avatar-builder configuration, persisted as a JSON string and returned parsed.
   * `null` when the user never generated an avatar (a preset stores no configuration) or when
   * the stored JSON cannot be parsed. Clients use it to repaint the avatar locally instead of
   * waiting on a CDN fetch. Always present in the response.
   */
  avatarConfig: AvatarConfiguration | null;
  /**
   * The moderation state of the user's latest uploaded profile photo, or `null` when there is
   * none (or it was discarded by a generated avatar, a preset or a removal). An uploaded
   * photo becomes the `avatarUrl` only once moderation approves it; until then only the user
   * sees it. Scores and model details are never returned. Always present in the response.
   */
  avatarReview: PhotoReview | null;
  /**
   * Absolute CDN URL of the user's current avatar image, or `null` when the user has none.
   * Written by `POST /v1/users/me/avatar` for generated avatars and presets, and for an
   * uploaded photo only once image moderation approves it (see `avatarReview`); cleared by
   * `PATCH /v1/users/me` with `avatar: null`. Always present in the response.
   */
  avatarUrl: null | string;
  /**
   * The user's country of residence as an ISO 3166-1 alpha-2 code, uppercase. Re-exposed on
   * read so onboarding can re-hydrate the field and the client can apply the matching
   * minimum-age rule.
   */
  country?: string;
  /**
   * Unix timestamp in milliseconds representing when this resource was created.
   */
  createdAt?: number;
  /**
   * The user's date of birth as an ISO 8601 calendar date (YYYY-MM-DD). Re-exposed on read so
   * onboarding can re-hydrate the field.
   */
  dateOfBirth?: string;
  /**
   * Unix timestamp in milliseconds representing when this resource was soft-deleted, or
   * `null` if the resource has not been deleted.
   */
  deletedAt?: number | null;
  /**
   * The email address of the authenticated user.
   */
  email: string;
  /**
   * Unique identifier of the authenticated user.
   */
  id: string;
  /**
   * A string discriminator that identifies the shape of this response object. Use this field
   * to determine how to parse the response when working with union or polymorphic types.
   */
  kind: "user";
  /**
   * The display name of the authenticated user.
   */
  name: string;
  /**
   * A map of display preferences. Omitted keys retain their current values.
   */
  preferences?: UserPreferences;
  /**
   * The user's @handle (their username in Amesio), as it appears in their profile URL
   * `amesio.com/@<slug>`, without the @. `null` until the user chooses one. Absent when the
   * caller is an API key or an app installation, which have no profile.
   */
  slug?: null | string;
  /**
   * The user's local timezone as an IANA timezone identifier. Absent when the user has not
   * set one, and for an API key or an app installation.
   */
  timezone?: string;
  /**
   * Unix timestamp in milliseconds representing when this resource was last updated.
   */
  updatedAt?: number;
}

export interface AvatarConfiguration {
  /**
   * The Avataaars options the avatar was built from: skin, top, hairColor, clothing, eyes,
   * eyebrows, mouth and backgroundColor, plus the optional hatColor, accessories,
   * accessoriesColor, facialHair, facialHairColor, clothingGraphic and clothingColor keys.
   * Left open rather than enumerated because the value is replayed from storage as written
   * and the server never re-validates it.
   */
  config: { [key: string]: any };
  /**
   * Discriminator of the stored envelope. `POST /v1/users/me/avatar` is its only writer and
   * always stamps "avatar", including when the image was uploaded rather than generated.
   */
  type: "avatar";
}

/**
 * Discriminator of the stored envelope. `POST /v1/users/me/avatar` is its only writer and
 * always stamps "avatar", including when the image was uploaded rather than generated.
 */

export interface PhotoReview {
  /**
   * ISO 8601 timestamp of the moderation decision, or `null` while the photo is still
   * `pending`.
   */
  decidedAt: null | string;
  /**
   * Always `null` on this route, which does not sign one. `GET /v1/users/me` returns a
   * presigned preview (15 minutes) while the photo is `pending` or `needs_review`.
   */
  previewUrl: null | string;
  /**
   * Where the latest uploaded photo stands. `pending`: waiting for the automatic moderation
   * check, usually a few seconds. `approved`: published, and now the `avatarUrl`. `rejected`:
   * refused by moderation and deleted; the previous avatar stays. `needs_review`: held for a
   * human review; the previous avatar stays meanwhile.
   */
  status: ReviewStatus;
  /**
   * ISO 8601 timestamp of the upload.
   */
  submittedAt: string;
}

/**
 * Where the latest uploaded photo stands. `pending`: waiting for the automatic moderation
 * check, usually a few seconds. `approved`: published, and now the `avatarUrl`. `rejected`:
 * refused by moderation and deleted; the previous avatar stays. `needs_review`: held for a
 * human review; the previous avatar stays meanwhile.
 */
export type ReviewStatus = "pending" | "approved" | "rejected" | "needs_review";

/**
 * A string discriminator that identifies the shape of this response object. Use this field
 * to determine how to parse the response when working with union or polymorphic types.
 */

/**
 * A map of display preferences. Omitted keys retain their current values.
 */
export interface UserPreferences {
  /**
   * Theme accent color token applied across the UI.
   */
  accent?: string;
  /**
   * How overlapping events are surfaced on the calendar: "off" hides conflict indicators,
   * "badge" shows a small marker, and "block" renders the overlap as a distinct blocked
   * region.
   */
  conflictDisplay?: ConflictDisplay;
  /**
   * Preferred date display pattern applied across the UI (e.g. a strftime/Unicode token
   * string such as "DD/MM/YYYY" or "MM/DD/YYYY").
   */
  dateFormat?: string;
  /**
   * Layout density preference controlling spacing and element sizing across the UI.
   */
  density?: UIDensity;
  /**
   * User font size preference (8-32).
   */
  fontSize?: number;
  /**
   * When true, the UI renders with a high-contrast palette for improved accessibility.
   */
  highContrast?: boolean;
  /**
   * User locale preference in BCP 47 format (e.g., en-US, fr).
   */
  locale?: string;
  /**
   * When true, the UI minimizes non-essential animations and transitions for users sensitive
   * to motion.
   */
  reducedMotion?: boolean;
  /**
   * Calendar and agenda display preferences: showWeekNumbers, startHour, endHour,
   * showWeekends, showDeclined, and colorByGroup.
   */
  schedule?: SchedulePreferences;
  /**
   * User theme preference (light, dark, or system).
   */
  theme?: Theme;
  /**
   * Preferred clock format for rendering times: "12h" for a 12-hour clock with AM/PM, or
   * "24h" for a 24-hour clock. Absent when the user has not chosen one (Automatic): the app
   * then follows the device region's clock.
   */
  timeFormat?: TimeFormat;
  /**
   * First day of the week shown in the calendar grid.
   */
  weekStart?: WeekStart;
}

/**
 * How overlapping events are surfaced on the calendar: "off" hides conflict indicators,
 * "badge" shows a small marker, and "block" renders the overlap as a distinct blocked
 * region.
 */
export type ConflictDisplay = "off" | "badge" | "block";

/**
 * Layout density preference controlling spacing and element sizing across the UI.
 */
export type UIDensity = "compact" | "comfortable" | "spacious";

/**
 * Calendar and agenda display preferences: showWeekNumbers, startHour, endHour,
 * showWeekends, showDeclined, and colorByGroup.
 */
export interface SchedulePreferences {
  /**
   * When true, the calendar colors events by the group they belong to. Absent means off.
   */
  colorByGroup?: boolean;
  /**
   * Last hour (0-23) shown in the day/week agenda grid.
   */
  endHour?: number;
  /**
   * How an event block is drawn in the hours view: `filled` in its colour, or `raised` with a
   * colour bar. Absent means `filled`.
   */
  eventStyle?: EventStyle;
  /**
   * When true, events the user declined stay on the calendar, drawn as declined. Absent means
   * they are hidden.
   */
  showDeclined?: boolean;
  /**
   * When false, the week view and the schedule leave out Saturday and Sunday. Absent means
   * weekends are shown.
   */
  showWeekends?: boolean;
  /**
   * When true, the calendar displays ISO week numbers alongside the days.
   */
  showWeekNumbers?: boolean;
  /**
   * First hour (0-23) shown in the day/week agenda grid.
   */
  startHour?: number;
}

/**
 * How an event block is drawn in the hours view: `filled` in its colour, or `raised` with a
 * colour bar. Absent means `filled`.
 */
export type EventStyle = "filled" | "raised";

/**
 * User theme preference (light, dark, or system).
 */
export type Theme = "light" | "dark" | "system";

/**
 * Preferred clock format for rendering times: "12h" for a 12-hour clock with AM/PM, or
 * "24h" for a 24-hour clock. Absent when the user has not chosen one (Automatic): the app
 * then follows the device region's clock.
 */
export type TimeFormat = "12h" | "24h";

/**
 * First day of the week shown in the calendar grid.
 */
export type WeekStart = "sunday" | "monday" | "saturday";

