"use client";

import { SiteTemplatePage } from "@/components/site-template-page";
import { buildLocationLinks } from "@/lib/location-links";

const trustCards = [
  { title: "Handy for local runs", stat: "Useful around Clydebank’s retail and industrial areas" },
  { title: "Sized for practical loads", stat: "Good for moving furniture and trade gear" },
  { title: "Simple access planning", stat: "Works well for routes toward the river and bypass" },
];

const featureStats = [
  { badge: "Retail park friendly", value: "Van hire Clydebank for collections and deliveries", label: "Well suited to pickups from retail parks, storage units and business units around Clydebank." },
  { badge: "Moving support", value: "Practical for local house and flat moves", label: "A strong fit for moves across the town’s mixed residential streets and newer housing areas." },
  { badge: "Business ready", value: "Useful for workshops and commercial trips", label: "Handy for trade jobs, stock runs and short-haul deliveries across West Dunbartonshire." },
  { badge: "Easy booking", value: "Clear help before you collect", label: "Get straightforward advice on space, access and the best van for your Clydebank journey." },
];

const faqs = [
  { question: "Is Clydebank suitable for a medium van hire?", answer: "Yes. Medium vans work well for household loads, retail pickups and work runs across Clydebank without feeling awkward in traffic." },
  { question: "Can a hired van be used for retail park collections?", answer: "Absolutely. Many customers use vans for shop collections and bulky purchases where extra load space makes the job easier." },
  { question: "Do I need to plan around traffic near main roads?", answer: "It is sensible to do so. Main routes can become busier at peak times, so a little extra travel time helps." },
  { question: "Is van hire useful for business deliveries in Clydebank?", answer: "Yes, especially for stock movements, tools and scheduled deliveries that need a practical vehicle and a simple plan." },
  { question: "What if I only need the van for a short local job?", answer: "That is fine. Short local hires are often the best way to handle one-off pickups or quick moving tasks." },
];

export default function LocationPage() {
  return (
    <SiteTemplatePage
      locations={buildLocationLinks("Clydebank")}
      trustCards={trustCards}
      featureStats={featureStats}
      faqs={faqs}
      heroBadgeText="Van hire across Clydebank"
      heroTitle="Van Hire Clydebank for work, moves and local pickups"
      heroSubtitle="Book van hire Clydebank customers can use for retail collections, household moves and day-to-day business transport across West Dunbartonshire."
      heroButtonText="Book Now"
      heroImage={{ slot: "location2-image1", src: "/images/location2-image1.jpeg", alt: "A long-wheelbase hire van parked beside the Clydebank waterfront" }}
      supportImage={{ slot: "location2-image2", src: "/images/location2-image2.jpeg", alt: "A tradesperson unloading tools from a hired van at a Clydebank business unit" }}
      imageOverlayKicker="Clydebank ready"
      imageOverlayTitle="Built for collections and local deliveries"
      imageOverlayDescription="A practical van makes it easier to move between shops, storage units and job sites around Clydebank."
      bookingCardKicker="Book in Clydebank"
      bookingCardDescription="Tell us what you are collecting or moving, and we’ll help you choose the right van for Clydebank routes."
      bookingCardPill1="Retail pickup support"
      bookingCardPill2="Good for trade work"
      featureSectionKicker="Clydebank van hire"
      featureSectionTitle="Van hire Clydebank customers rely on for practical, local travel"
      featureSectionDescription="Clydebank is a strong fit for van hire when your day includes retail parks, industrial sites and residential loading. The aim is to keep the vehicle useful and the booking simple, so you can concentrate on the job.

Whether you are picking up bulky purchases or moving equipment between sites, the right van makes the whole trip easier to manage."
      featureSectionButtonText="Compare vans"
      contentSectionKicker="Clydebank overview"
      contentSectionTitle="Van hire Clydebank for shopping trips, moves and commercial use"
      contentSectionParagraph1="Clydebank gives van users a practical mix of retail, residential and industrial destinations. That makes it a sensible place to hire a van for collections, deliveries and moves that do not need a long, complicated setup."
      contentSectionParagraph2="Many customers here are heading to retail parks, storage points or business units, so easy loading and simple access are often the main priorities. A vehicle that suits the route can save time at both ends of the day."
      contentSectionParagraph3="For home moves, the surrounding streets and suburban areas are straightforward when you choose a van with enough room but not too much bulk. It is a good middle ground for furniture, appliances and boxed items."
      contentSectionParagraph4="Van Hire Glasgow supports that kind of local use with a clear, no-nonsense hire setup that fits Clydebank’s everyday transport needs."
      infoContentSectionKicker="Clydebank coverage"
      infoContentSectionTitle="Where van hire works best around Clydebank"
      infoContentBlock1Title="Retail park collections"
      infoContentBlock1Body="Clydebank’s large retail sites are ideal for bulky purchases, furniture pickups and store collections that would be awkward in a car. A van with a roomy load area helps you keep the trip to one run instead of several small journeys."
      infoContentBlock2Title="Industrial and workshop visits"
      infoContentBlock2Body="The town’s industrial areas suit business use, especially for trade equipment, tools and supplies. If your route includes loading from a yard or workshop, a van that is easy to park and access can make the difference between a quick stop and a slow one."
      infoContentBlock3Title="West Dunbartonshire routes"
      infoContentBlock3Body="Clydebank also works well for travel toward nearby towns and links beside the river corridor. That makes it useful for customers who need a van for a day of mixed stops rather than a single fixed pickup."
      localGuideSectionKicker="Local guide"
      localGuideSectionTitle="A few useful van hire tips for Clydebank"
      localGuideSectionDescription="If your route involves retail parks, business estates or housing around Clydebank, a bit of planning around access and stopping points will make the hire easier to manage."
      localGuideContentKicker="Before you hire"
      localGuideContentTitle="How to plan a van hire in Clydebank"
      localGuideContentParagraph1="Retail park pickups are often easiest earlier in the day, before the busiest customer periods kick in. If you are collecting large items, check that the van you choose gives you enough height and length so you do not end up reloading on the pavement or in the car park."
      localGuideContentParagraph2="For jobs that move between multiple stops, it is worth mapping out where you can pause for fuel or a quick break. Westbound and riverside routes can feel smooth when traffic is light, but planning ahead is still useful if your day crosses several busy junctions."
      localGuideBlock1Title="Choose for the load, not the label"
      localGuideBlock1Body="A van that looks big enough on paper may still be awkward if your items are long, heavy or badly stacked. Think about shape as well as volume, especially for flat-pack furniture and awkward retail collections."
      localGuideBlock2Title="Keep parking simple"
      localGuideBlock2Body="If your pickup points sit close to busy shop fronts or estate entrances, a more compact van can save time when space is limited. It also makes return parking much less stressful at the end of the hire."
      faqSectionKicker="Clydebank FAQs"
      faqSectionTitle="Common questions about van hire in Clydebank"
      faqSectionDescription="Straight answers for local customers planning collections, moves and work runs."
      ctaKicker="Ready when you are"
      ctaTitle="Book van hire in Clydebank today"
      ctaDescription="Choose a van that suits your load, your route and your timetable across Clydebank."
      ctaButtonText="Reserve a van"
      headerButtonText="Check Availability"
    />
  );
}
