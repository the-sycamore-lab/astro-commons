import type { PackContent } from "./index";

/**
 * English wording: the reference pack. Its `ui` wording that isn't a function
 * defines what src/content/<locale>/ui.yaml accepts, and every other pack must
 * have the same keys.
 */
// The wording below is what defines LocalePack.
// eslint-disable-next-line @typescript-eslint/explicit-function-return-type
export function en({
  name,
  city,
  phone,
  years,
  founded,
  technicians,
  rating,
  reviewCount,
  reviewSource,
  affiliations,
  membershipName,
}: PackContent) {
  return {
    copy: {
      heroFormTitle: "Done right, priced up front, finished today.",
      heroFormRequestTitle: "Request a visit",
      heroLiveryTitle:
        "Something broken? A licensed pro can be at your door today.",
      heroPickerTitle: "Tell us what’s wrong. We’ll send the right person.",
      heroPickerPhotoAlt: `${name} technician at a customer’s front door`,
      heroPickerPhotoBrief:
        "Technician in uniform at a customer's front door, van behind",
      ctaEmergencyTitle: "Something urgent? Call now.",
      ctaReadyTitle: "Ready when you are.",
      ctaReadyBody: "Same-day appointments, Monday to Saturday.",
      ctaSplitEmergencyBody: "Something broken that can’t wait until tomorrow.",
      ctaSplitBookBody:
        "Pick a time that suits you. We’ll confirm by text and send a photo of your technician before they arrive.",
      staff: "licensed technicians",
      areasTitle: city
        ? `Serving ${city} and nearby`
        : "Serving the whole area",
      guaranteesIntro:
        "Every job, every technician. If we don’t keep one of these, tell us and we’ll make it right.",
      guaranteesPhotoAlt: "Technician laying a drop cloth before starting work",
      guaranteesPhotoBrief:
        "Technician in shoe covers laying a drop cloth indoors",
      membershipBody:
        "Catch small problems before they turn into big repairs. One yearly visit, and you skip the line whenever something goes wrong.",
      processSteps: [
        {
          title: "Call or book online",
          body: "A real person answers. We give you a two-hour arrival window.",
        },
        {
          title: "We text when we’re on the way",
          body: "With your technician’s name and photo, so you know who’s at the door.",
        },
        {
          title: "You approve the price",
          body: "Your technician diagnoses the problem and shows you options with flat-rate prices.",
        },
        {
          title: "Fixed, cleaned up, guaranteed",
          body: "We test the work, clean up, and back it with a written warranty.",
        },
      ],
      servicesCategoriesTitle: "Our services",
    },
    ui: {
      navServices: "Services",
      navSpecials: "Specials",
      navServiceAreas: "Service areas",
      navReviews: "Reviews",
      navAbout: "About",
      navFaq: "FAQ",
      navContact: "Contact",
      navMain: "Main",
      navFooter: "Footer",
      navBreadcrumb: "Breadcrumb",
      navLanguage: "Language",
      breadcrumbHome: "Home",
      skipToContent: "Skip to content",
      menu: "Menu",
      logoHome: `${name} home`,
      callPhone: `Call ${phone}`,
      bookOnline: "Book online",
      requestService: "Request service",
      leaveReview: "Leave us a review",
      switchToDark: "Switch to dark mode",
      switchToLight: "Switch to light mode",
      photoPlaceholder: (caption: string) => `Photo: ${caption}`,
      starsLabel: (rating: string) => `${rating} out of 5 stars`,
      seeAllSpecials: "See all specials",

      footerYears: years && `${years} years`,
      footerStaff: (staff: string) => technicians && `${technicians} ${staff}`,
      footerFacts: (facts: string) => `${facts}, one phone number.`,
      footerAllAreas: "All areas",
      footerGetInTouch: "Get in touch",
      footerRights: "All rights reserved.",
      footerPrivacy: "Privacy",
      footerSitemap: "Sitemap",

      ratedValue: rating && `Rated ${rating}`,
      ratingAverage: rating && `${rating} average`,
      byNeighbors: reviewCount && `by ${reviewCount} neighbors`,
      fromReviews: reviewCount && `from ${reviewCount} reviews`,
      reviewCount: reviewCount && `${reviewCount} reviews`,
      onSource: reviewSource && `on ${reviewSource}`,
      yearsServingCity:
        years && city && `${years} years serving ${city} families`,
      yearsInCity: years && city && `${years} years in ${city}`,
      yearsInBusiness: years && `${years} years in business`,
      licensedEmployees: "Licensed, background-checked employees",
      open247: "Open 24/7",
      sameDayService: "Same-day service",
      priceAgreed: "Price agreed before work starts",
      pickerQuestion: "What do you need help with?",
      pickerZip: "ZIP",
      pickerNext: "Next",
      pickerRatherTalk: "Rather talk?",

      trustCredentials: "Credentials",
      trustSince: founded && `Since ${founded}, ${years ?? "0"} years`,
      trustStars: rating && `${rating} stars`,
      ledgerFacts: "Company facts",
      ledgerFounded: "Year founded",
      ledgerJobs: "Jobs completed",
      ledgerStaff: (staff: string) => `${staff} on staff`,
      ledgerAverageOf: reviewCount && `Average of ${reviewCount} reviews`,
      ledgerAverage: "Average rating",
      ledgerMemberOf: affiliations && `Member of ${affiliations}.`,
      ledgerFamilyOwned: years && `Family-owned for ${years} years.`,

      ctaEmergencyTitle: "It’s an emergency",
      ctaWaitTitle: "It can wait a day or two",

      servicesTitle: "What we fix",
      servicesIndexTitle: "Services",
      servicesSeeAll: "See all services",
      priceFrom: (price: string) => `From ${price}`,
      priceStartingAt: "Starting at",
      freeEstimate: "Free estimate",
      serviceSigns: "Signs you need this",
      serviceRelated: "Related services",
      serviceAvailable247: "Available 24/7",
      serviceBook: "Book this service",
      servicePhotoBrief: (title: string) => `${title} in progress`,

      areasIntro:
        "Don’t see your town? Call us. If we can reach you within the hour, we’ll come.",
      areasMapTitle: `Map of the ${name} service area`,
      zipCodesCovered: (zips: string) => `ZIP codes covered: ${zips}`,

      contactCallOrText: "Call or text",
      contactSendText: "Send a text",
      contactHours: "Office hours",
      contactShop: "Shop",
      contactMapTitle: `Map to ${name}`,

      specialsTitle: "Current specials",
      specialsIntro: "Mention the offer when you call or book. One per visit.",
      specialsExpires: (date: string) => `Expires ${date}`,
      specialsClaim: "Claim by phone",

      faqTitle: "Questions we hear a lot",
      faqAll: "All questions",
      financingAsk: "Ask about financing",
      guaranteesTitle: "Our promises, in writing",
      membershipCancel: "Cancel any time.",
      membershipJoin: membershipName && `Join the ${membershipName}`,
      processTitle: "How a service call works",
      teamTitle: "The people you’ll talk to",
      teamPortrait: (memberName: string) => `Portrait of ${memberName}`,
      teamSince: (role: string, year: string) => `${role}, since ${year}`,

      reviewsGridTitle: "What neighbors say",
      reviewsSpotlightTitle: "Rated by the people we’ve worked for",
      reviewsReadMore: "Read more reviews",
      reviewsReadOn: `Read them on ${reviewSource ?? "Google"}`,
      reviewDate: (date: string, source: string) => `${date} on ${source}`,

      formName: "Full name",
      formPhone: "Phone",
      formEmail: "Email",
      formAddress: "Street address",
      formZip: "ZIP code",
      formService: "What do you need?",
      formSomethingElse: "Something else",
      formDate: "Preferred date",
      formWindow: "Time window",
      formWindowAny: "Any time",
      formWindowMorning: "Morning (8–12)",
      formWindowAfternoon: "Afternoon (12–4)",
      formWindowEvening: "Evening (4–7)",
      formDetails: "Tell us what's going on",
      formSmsConsent:
        "Text me appointment updates and the technician's arrival time.",
      formCallback: `We call back within 15 minutes during business hours. In an emergency, call ${phone}.`,
      formEmailSubject: `New service request – ${name} website`,
      formEmailFrom: `${name} website`,
    },
  };
}
