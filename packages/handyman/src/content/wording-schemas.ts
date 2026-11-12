import { z } from "astro/zod";

const step = z.object({ title: z.string(), body: z.string() });

/**
 * Wording that depends on the trade. Lives in src/content/copy.yaml (and
 * src/content/<locale>/copy.yaml per extra locale). Every key can be left out:
 * the trade-neutral wording in the library's locale packs (./packs/) fills it
 * in. The wording is used as written: company facts such as the name or city
 * are spelled out.
 */
export const copySchema = z.object({
  heroFormTitle: z.string().optional(),
  heroFormRequestTitle: z.string().optional(),
  heroLiveryTitle: z.string().optional(),
  heroPickerTitle: z.string().optional(),
  heroPickerPhotoAlt: z.string().optional(),
  /** Describes the shot for the hero photo placeholder until a photo is set. */
  heroPickerPhotoBrief: z.string().optional(),
  ctaEmergencyTitle: z.string().optional(),
  /** CtaEmergencySection's title when emergency service is off. */
  ctaReadyTitle: z.string().optional(),
  /** CtaEmergencySection's text when emergency service is off. */
  ctaReadyBody: z.string().optional(),
  ctaSplitEmergencyBody: z.string().optional(),
  ctaSplitBookBody: z.string().optional(),
  /** Plural noun phrase for the people on staff, e.g. "licensed plumbers". */
  staff: z.string().optional(),
  areasTitle: z.string().optional(),
  guaranteesIntro: z.string().optional(),
  guaranteesPhotoAlt: z.string().optional(),
  guaranteesPhotoBrief: z.string().optional(),
  membershipBody: z.string().optional(),
  processSteps: z.array(step).optional(),
  servicesCategoriesTitle: z.string().optional(),
});

/**
 * Interface wording (labels, headings, button text) the library's components
 * use. Lives in src/content/ui.yaml (and src/content/<locale>/ui.yaml); most
 * sites leave it out, and the library's locale packs (./packs/) fill in every
 * key. The wording is used as written, so company facts such as the phone
 * number are spelled out. Some keys are a label the component puts beside a
 * value, such as `priceFrom` before a service's price.
 */
export const uiSchema = z.object({
  navServices: z.string().optional(),
  navSpecials: z.string().optional(),
  navServiceAreas: z.string().optional(),
  navReviews: z.string().optional(),
  navAbout: z.string().optional(),
  navFaq: z.string().optional(),
  navContact: z.string().optional(),
  navMain: z.string().optional(),
  navFooter: z.string().optional(),
  navBreadcrumb: z.string().optional(),
  navLanguage: z.string().optional(),
  breadcrumbHome: z.string().optional(),
  skipToContent: z.string().optional(),
  menu: z.string().optional(),
  logoHome: z.string().optional(),
  callPhone: z.string().optional(),
  bookOnline: z.string().optional(),
  requestService: z.string().optional(),
  leaveReview: z.string().optional(),
  switchToDark: z.string().optional(),
  switchToLight: z.string().optional(),
  photoPlaceholder: z.string().optional(),
  starsLabel: z.string().optional(),
  seeAllSpecials: z.string().optional(),

  footerYears: z.string().optional(),
  footerFacts: z.string().optional(),
  footerAllAreas: z.string().optional(),
  footerGetInTouch: z.string().optional(),
  footerRights: z.string().optional(),
  footerPrivacy: z.string().optional(),
  footerSitemap: z.string().optional(),

  ratedValue: z.string().optional(),
  ratingAverage: z.string().optional(),
  byNeighbors: z.string().optional(),
  fromReviews: z.string().optional(),
  reviewCount: z.string().optional(),
  onSource: z.string().optional(),
  yearsServingCity: z.string().optional(),
  yearsInCity: z.string().optional(),
  yearsInBusiness: z.string().optional(),
  licensedEmployees: z.string().optional(),
  open247: z.string().optional(),
  sameDayService: z.string().optional(),
  priceAgreed: z.string().optional(),
  pickerQuestion: z.string().optional(),
  pickerZip: z.string().optional(),
  pickerNext: z.string().optional(),
  pickerRatherTalk: z.string().optional(),

  trustCredentials: z.string().optional(),
  trustSince: z.string().optional(),
  trustStars: z.string().optional(),
  ledgerFacts: z.string().optional(),
  ledgerFounded: z.string().optional(),
  ledgerJobs: z.string().optional(),
  ledgerStaff: z.string().optional(),
  ledgerAverageOf: z.string().optional(),
  ledgerAverage: z.string().optional(),
  ledgerMemberOf: z.string().optional(),
  ledgerFamilyOwned: z.string().optional(),

  ctaEmergencyTitle: z.string().optional(),
  ctaWaitTitle: z.string().optional(),

  servicesTitle: z.string().optional(),
  servicesIndexTitle: z.string().optional(),
  servicesSeeAll: z.string().optional(),
  priceFrom: z.string().optional(),
  priceStartingAt: z.string().optional(),
  freeEstimate: z.string().optional(),
  serviceSigns: z.string().optional(),
  serviceRelated: z.string().optional(),
  serviceAvailable247: z.string().optional(),
  serviceBook: z.string().optional(),
  servicePhotoBrief: z.string().optional(),

  areasIntro: z.string().optional(),
  areasMapTitle: z.string().optional(),
  zipCodesCovered: z.string().optional(),

  contactCallOrText: z.string().optional(),
  contactSendText: z.string().optional(),
  contactHours: z.string().optional(),
  contactShop: z.string().optional(),
  contactMapTitle: z.string().optional(),

  specialsTitle: z.string().optional(),
  specialsIntro: z.string().optional(),
  specialsExpires: z.string().optional(),
  specialsClaim: z.string().optional(),

  faqTitle: z.string().optional(),
  faqAll: z.string().optional(),
  financingAsk: z.string().optional(),
  guaranteesTitle: z.string().optional(),
  membershipCancel: z.string().optional(),
  membershipJoin: z.string().optional(),
  processTitle: z.string().optional(),
  teamTitle: z.string().optional(),
  teamPortrait: z.string().optional(),
  teamSince: z.string().optional(),

  reviewsGridTitle: z.string().optional(),
  reviewsSpotlightTitle: z.string().optional(),
  reviewsReadMore: z.string().optional(),
  reviewsReadOn: z.string().optional(),
  reviewDate: z.string().optional(),

  formName: z.string().optional(),
  formPhone: z.string().optional(),
  formEmail: z.string().optional(),
  formAddress: z.string().optional(),
  formZip: z.string().optional(),
  formService: z.string().optional(),
  formSomethingElse: z.string().optional(),
  formDate: z.string().optional(),
  formWindow: z.string().optional(),
  formWindowAny: z.string().optional(),
  formWindowMorning: z.string().optional(),
  formWindowAfternoon: z.string().optional(),
  formWindowEvening: z.string().optional(),
  formDetails: z.string().optional(),
  formSmsConsent: z.string().optional(),
  formCallback: z.string().optional(),
  formEmailSubject: z.string().optional(),
  formEmailFrom: z.string().optional(),
});

export type Copy = z.output<typeof copySchema>;
export type Ui = z.output<typeof uiSchema>;
