import { z } from "astro/zod";

/**
 * IndustriesSection's and the industry pages' wording, around the industries
 * collection: `industries` in ./text-schema.ts.
 */
export const industriesTextSchema = z.object({
  title: z.string().optional(),
  intro: z.string().optional(),
  /** The link from another page's section to /industries. */
  seeAll: z.string().optional(),
  /** The link from an industry's row to its page. `{industry}` is its name. */
  more: z.string().optional(),
  /** Heading over an industry's products on its page. */
  products: z.string().optional(),
  /** Heading over the case studies of an industry on its page. */
  works: z.string().optional(),
});

/** LocationsSection's wording, around the locations collection: `locations` in ./text-schema.ts. */
export const locationsTextSchema = z.object({
  title: z.string().optional(),
  intro: z.string().optional(),
  /** The link from another page's section to /locations. */
  seeAll: z.string().optional(),
  /** Column heads of the table. */
  site: z.string().optional(),
  role: z.string().optional(),
  address: z.string().optional(),
  headcount: z.string().optional(),
  certificates: z.string().optional(),
  coordinates: z.string().optional(),
  /** The link from a site's coordinates to a map site. `{name}` is the site. */
  map: z.string().optional(),
  /** The coordinates as text. `{latitude}` and `{longitude}` are degrees with N/S and E/W. */
  position: z.string().optional(),
});

/**
 * SalesContactsSection's wording, around company.salesContacts: `sales` in
 * ./text-schema.ts.
 */
export const salesTextSchema = z.object({
  title: z.string().optional(),
  intro: z.string().optional(),
  /** Label before a contact's phone number. */
  phone: z.string().optional(),
  /** Label before a contact's email. */
  email: z.string().optional(),
});

/** Over company.timeline and company.equipment: `timeline` and `equipment` in ./text-schema.ts. */
export const sectionTextSchema = z.object({
  title: z.string().optional(),
  intro: z.string().optional(),
});
