import type { Copy, Ui } from "../wording-schemas";

/** One language's wording, with the company's facts filled in. */
export interface LocalePack {
  copy: Required<Copy>;
  ui: Required<Omit<Ui, FactWording>> & Pick<Ui, FactWording> & ItemWording;
}

/** Left out when company.yaml doesn't give the fact the wording is built on. */
type FactWording =
  | "footerYears"
  | "ratedValue"
  | "ratingAverage"
  | "byNeighbors"
  | "fromReviews"
  | "reviewCount"
  | "onSource"
  | "yearsServingCity"
  | "yearsInCity"
  | "yearsInBusiness"
  | "trustSince"
  | "trustStars"
  | "ledgerAverageOf"
  | "ledgerMemberOf"
  | "ledgerFamilyOwned"
  | "membershipJoin";

/** Wording built around one item, such as a service's price or a review's date. */
interface ItemWording {
  photoPlaceholder: (caption: string) => string;
  starsLabel: (rating: string) => string;
  footerStaff: (staff: string) => string | undefined;
  footerFacts: (facts: string) => string;
  ledgerStaff: (staff: string) => string;
  priceFrom: (price: string) => string;
  servicePhotoBrief: (title: string) => string;
  zipCodesCovered: (zips: string) => string;
  specialsExpires: (date: string) => string;
  teamPortrait: (memberName: string) => string;
  teamSince: (role: string, year: string) => string;
  reviewDate: (date: string, source: string) => string;
}
