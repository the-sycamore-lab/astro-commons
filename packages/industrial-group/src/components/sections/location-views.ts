import type { Address } from "@sycamore-lab/astro-business-schemas/content";
import { fillWording } from "@sycamore-lab/astro-i18n/server";

import type { LocationEntry } from "../../content/server";
import { getText } from "../../content/server";

/**
 * The locations as the rows of the locations table: the address in lines,
 * the headcount written for the locale, the certificates in one line, and
 * the coordinates as text with a link to a map site. Each is undefined when
 * the location leaves it out.
 */
export async function getLocationRows(
  locations: LocationEntry[],
  locale: string,
): Promise<LocationRow[]> {
  const text = await getText(locale);
  return locations.map(({ id, data }) => ({
    id,
    name: data.name,
    role: data.role,
    addressLines: getAddressLines(data.address),
    headcount: data.headcount?.toLocaleString(locale),
    certificates:
      data.certificates.length > 0 ? data.certificates.join(", ") : undefined,
    position: data.geo
      ? fillWording(text.locations.position, {
          latitude: formatDegrees(data.geo.latitude, "N", "S"),
          longitude: formatDegrees(data.geo.longitude, "E", "W"),
        })
      : undefined,
    mapHref: data.geo
      ? `https://www.openstreetmap.org/?mlat=${data.geo.latitude}&mlon=${data.geo.longitude}#map=13/${data.geo.latitude}/${data.geo.longitude}`
      : undefined,
    mapLabel: fillWording(text.locations.map, { name: data.name }),
  }));
}

export type LocationRow = {
  id: string;
  name: string;
  role: string;
  addressLines: string[];
  headcount?: string;
  certificates?: string;
  /** "25.6866° N, 100.3161° W" */
  position?: string;
  /** The coordinates on OpenStreetMap: a plain link, no embedded map. */
  mapHref?: string;
  /** Spoken after the coordinates in the map link. */
  mapLabel: string;
};

/** An address in parts as lines: street, then city with region and postcode, then country. */
export function getAddressLines(address: Address): string[] {
  return [
    address.street,
    [
      address.city,
      [address.region, address.postalCode].filter(Boolean).join(" "),
    ]
      .filter(Boolean)
      .join(", "),
    address.country,
  ].filter((line): line is string => Boolean(line));
}

function formatDegrees(
  value: number,
  positive: string,
  negative: string,
): string {
  const hemisphere = value >= 0 ? positive : negative;
  return `${Math.abs(value).toFixed(4)}° ${hemisphere}`;
}
