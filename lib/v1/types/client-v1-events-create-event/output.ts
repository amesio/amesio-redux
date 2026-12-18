/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable jsdoc/no-blank-blocks */

/*
 * Module types
 */

/** Output type definition for the OK response status. */

export interface ClientV1EventsCreateEventOutput {
  /**
   * Cover image URL.
   */
  coverImageUrl: null | string;
  /**
   * Creation timestamp in milliseconds.
   */
  createdAt: number;
  /**
   * Event description.
   */
  description: null | string;
  /**
   * Event end datetime.
   */
  endAt: string;
  /**
   * Event mode (standard or travel).
   */
  eventMode: EventMode;
  /**
   * Event type.
   */
  eventType: null | string;
  /**
   * Number of confirmed participants.
   */
  goingCount: number;
  /**
   * Event identifier.
   */
  id: string;
  /**
   * Entity kind identifier.
   */
  kind: "event";
  /**
   * Event location.
   */
  location: null | string;
  /**
   * Location latitude.
   */
  locationLat: number | null;
  /**
   * Location longitude.
   */
  locationLng: number | null;
  /**
   * Maximum number of participants.
   */
  maxParticipants: number | null;
  /**
   * Content moderation status.
   */
  moderationStatus: string;
  /**
   * Open Graph card URL.
   */
  ogCardUrl: null | string;
  /**
   * User ID of the event organizer.
   */
  organizerId: string;
  /**
   * Number of page views.
   */
  pageViewCount: number;
  /**
   * URL-friendly slug.
   */
  slug: null | string;
  /**
   * Event start datetime.
   */
  startAt: string;
  /**
   * Event status.
   */
  status: Status;
  /**
   * Event timezone.
   */
  timezone: string;
  /**
   * Event title.
   */
  title: string;
  /**
   * Last update timestamp in milliseconds.
   */
  updatedAt: number;
  /**
   * Event visibility.
   */
  visibility: Visibility;
}

/**
 * Event mode (standard or travel).
 */
export type EventMode = "standard" | "travel";

/**
 * Entity kind identifier.
 */

/**
 * Event status.
 */
export type Status = "draft" | "published" | "cancelled";

/**
 * Event visibility.
 */
export type Visibility = "public" | "private" | "invite_only";

