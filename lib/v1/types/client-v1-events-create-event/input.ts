/*
 * Copyright (c) Amesio <support@amesio.com>
 */

/* eslint-disable @typescript-eslint/no-empty-object-type */

/*
 * Module types
 */

/** Input type definition for this endpoint. */
export interface ClientV1EventsCreateEventInput {
  body: Body;
}

interface Body {
  /**
   * Cover image shown on the event page and in discovery listings.
   */
  coverImageUrl?: string;
  /**
   * Event description
   */
  description?: string;
  /**
   * ISO 8601 end datetime
   */
  endAt: string;
  /**
   * standard or travel
   */
  eventMode: EventMode;
  /**
   * Category the event belongs to. Discovery matches its category chips against this, so an
   * event created without one cannot be found by category.
   */
  eventType?: string;
  /**
   * Event location
   */
  location?: string;
  /**
   * Latitude of the venue. Required, with longitude, for the event to appear in any radius
   * search.
   */
  locationLat?: number;
  /**
   * Longitude of the venue. Required, with latitude, for the event to appear in any radius
   * search.
   */
  locationLng?: number;
  /**
   * Participant cap
   */
  maxParticipants?: number;
  /**
   * Open Graph card image used when the event link is shared.
   */
  ogCardUrl?: string;
  /**
   * URL slug
   */
  slug?: string;
  /**
   * ISO 8601 start datetime
   */
  startAt: string;
  /**
   * IANA timezone
   */
  timezone: string;
  /**
   * Event title
   */
  title: string;
  /**
   * Event visibility
   */
  visibility: Visibility;
}

/**
 * standard or travel
 */
type EventMode = "standard" | "travel";

/**
 * Event visibility
 */
type Visibility = "public" | "private" | "invite_only";

