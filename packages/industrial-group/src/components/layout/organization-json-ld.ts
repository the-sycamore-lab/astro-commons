import type { Address } from "@sycamore-lab/astro-business-schemas/content";

import type { LocationData, SalesContact } from "../../content/server";

/**
 * What an Organization adds to the business block for a group with several
 * sites: a sales `contactPoint` per sales contact, and each plant or office as
 * a `location` with its address and coordinates. A list with no entry is left
 * out.
 */
export function getOrganizationExtras({
  salesContacts,
  locations,
}: OrganizationExtrasInput): OrganizationExtras {
  return {
    contactPoint: listOrUndefined(
      salesContacts.map((contact) => ({
        "@type": "ContactPoint",
        contactType: "sales",
        areaServed: contact.region,
        name: contact.name,
        telephone: getTelephone(contact),
        email: contact.email,
      })),
    ),
    location: listOrUndefined(
      locations.map((location) => ({
        "@type": "Place",
        name: location.name,
        address: getPostalAddress(location.address),
        geo: location.geo && {
          "@type": "GeoCoordinates",
          latitude: location.geo.latitude,
          longitude: location.geo.longitude,
        },
      })),
    ),
  };
}

export interface OrganizationExtrasInput {
  salesContacts: readonly SalesContact[];
  locations: readonly LocationData[];
}

export interface OrganizationExtras {
  contactPoint?: Record<string, unknown>[];
  location?: Record<string, unknown>[];
}

function getPostalAddress(address: Address): Record<string, unknown> {
  return {
    "@type": "PostalAddress",
    streetAddress: address.street,
    addressLocality: address.city,
    addressRegion: address.region,
    postalCode: address.postalCode,
    addressCountry: address.country,
  };
}

function listOrUndefined<T>(items: T[]): T[] | undefined {
  return items.length > 0 ? items : undefined;
}

function getTelephone({ phone, phoneHref }: SalesContact): string | undefined {
  if (!phoneHref) {
    return phone;
  }
  return phoneHref.replace(/^tel:/, "").split(/[,;]/)[0];
}
