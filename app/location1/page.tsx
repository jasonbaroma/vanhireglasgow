"use client";

import { SiteTemplatePage } from "@/components/site-template-page";
import { buildLocationLinks } from "@/lib/location-links";

const trustCards = [
  { title: "Close to the town centre", stat: "Easy for local pickups in Paisley" },
  { title: "Room for moving days", stat: "Popular with household and student moves" },
  { title: "Simple route planning", stat: "Handy for airport and M8 journeys" },
];

const featureStats = [
  {
    badge: "Town centre hire",
    value: "Van hire Paisley for busy local schedules",
    label: "Useful for collections around Paisley town centre, short business runs and domestic moves where timing matters.",
  },
  {
    badge: "Moving support",
    value: "Built for flats and family homes",
    label: "A sensible fit for moving between tenements, estates and suburban streets with less guesswork over space.",
  },
  {
    badge: "Travel-ready",
    value: "Good for airport-side and motorway access",
    label: "Well suited to routes near Glasgow Airport, the M8 and wider Renfrewshire journeys.",
  },
  {
    badge: "Flexible booking",
    value: "Straightforward hire planning",
    label: "Get help choosing a van that works for loading, parking and return timing in Paisley.",
  },
];

const faqs = [
  { question: "Is Paisley a good place for a small van hire?", answer: "Yes. Smaller vans are often a good choice for Paisley town-centre runs, apartment moves and quick collection jobs where parking space is limited." },
  { question: "Can I use a hired van for trips to Glasgow Airport?", answer: "You can, and many customers do. It is sensible to allow extra time for traffic around airport roads and the surrounding access routes." },
  { question: "What kind of hire suits student moves in Paisley?", answer: "A medium van usually works well for boxes, bedding and furniture. It gives enough room without feeling oversized for local streets." },
  { question: "Do you support business collections in Paisley?", answer: "Yes. The service suits stock pickups, equipment transport and regular work journeys across Paisley and nearby industrial areas." },
  { question: "Should I plan around local traffic when hiring here?", answer: "That is wise, especially near commuter routes and busier shopping times. A small buffer makes loading and return far easier." },
];

export default function LocationPage() {
  return (
    <SiteTemplatePage
      locations={buildLocationLinks("Paisley")}
      trustCards={trustCards}
      featureStats={featureStats}
      faqs={faqs}
      heroBadgeText="Van hire for Paisley journeys"
      heroTitle="Van Hire Paisley for moving, collecting and getting on with it"
      heroSubtitle="Book van hire Paisley customers can use for flat moves, retail runs and local business work, with practical vehicles and easy planning across Renfrewshire."
      heroButtonText="Book Now"
      heroImage={{ slot: "location1-image1", src: "/images/location1-image1.jpeg", alt: "A white hire van parked near Paisley town centre" }}
      supportImage={{ slot: "location1-image2", src: "/images/location1-image2.jpeg", alt: "People loading moving boxes into a hired van outside a Paisley home" }}
      imageOverlayKicker="Paisley hire support"
      imageOverlayTitle="A better fit for everyday journeys"
      imageOverlayDescription="From town-centre errands to bigger moves, choose a van that suits Paisley roads and your loading space."
      bookingCardKicker="Book in Paisley"
      bookingCardDescription="Tell us your route and load, and we’ll help you pick the right van for Paisley travel."
      bookingCardPill1="Local pickup help"
      bookingCardPill2="Good for moving day"
      featureSectionKicker="Paisley van hire options"
      featureSectionTitle="Designed around Paisley’s mix of homes, shops and commuter routes"
      featureSectionDescription="Paisley work often means shifting between the town centre, residential streets and routes toward the airport or motorway. Our van hire Paisley pages are written for that kind of day: practical, local and centred on the load you need to move.

Whether you are picking up furniture, handling a delivery or supporting a trade job, the aim is to keep the process simple and the vehicle choice sensible."
      featureSectionButtonText="See van options"
      contentSectionKicker="Paisley overview"
      contentSectionTitle="Van hire Paisley customers can use for local moves and business runs"
      contentSectionParagraph1="Paisley has a mix of town-centre streets, residential areas and routes that connect quickly to the wider Glasgow network. That makes it a useful place to hire a van for short moves, deliveries and practical day-to-day transport jobs."
      contentSectionParagraph2="Many customers here are moving between flats, family homes and storage units, so space and manoeuvrability matter. Choosing the right van can make access easier when parking is tight or when there is a lot to load in a short time."
      contentSectionParagraph3="The town also works well for trade and commercial use. If your day takes you toward business parks, retail sites or airport-side routes, a van with sensible capacity and easy handling can save time."
      contentSectionParagraph4="Van Hire Glasgow gives Paisley customers a straightforward way to arrange that kind of hire without overcomplicating the booking. It is all about matching the vehicle to the job and keeping the day moving."
      infoContentSectionKicker="Paisley coverage"
      infoContentSectionTitle="Local van hire support across Paisley and nearby routes"
      infoContentBlock1Title="Town-centre convenience"
      infoContentBlock1Body="Paisley town centre can be busy around shopping hours and commuter periods, so planning a van pickup with a little breathing room is sensible. A vehicle that is easy to place and load helps when you are collecting furniture, equipment or stock from central locations."
      infoContentBlock2Title="Residential streets and estates"
      infoContentBlock2Body="For house moves and bulky collections across Paisley’s estates, a van with usable load space makes a real difference. Narrower residential roads and tighter driveways are easier to handle when you do not need a vehicle that is larger than the job requires."
      infoContentBlock3Title="Airport and motorway access"
      infoContentBlock3Body="Paisley is well placed for journeys toward Glasgow Airport and the M8, which suits customers heading beyond the town for work or deliveries. Planning around traffic and allowing time for return is still worthwhile, especially if your route passes busier junctions."
      localGuideSectionKicker="Local guide"
      localGuideSectionTitle="Practical tips for hiring a van in Paisley"
      localGuideSectionDescription="A little route planning goes a long way in Paisley, especially when your day includes town-centre access, tight residential parking or a run out toward the airport corridor."
      localGuideContentKicker="Planning tips"
      localGuideContentTitle="How to make van hire in Paisley run smoothly"
      localGuideContentParagraph1="If you are collecting from Paisley’s busier areas, try to avoid the times when shops, schools and commuters all overlap. That can make short-loading spaces harder to find, and it can turn a simple pickup into a longer stop than you planned. A smaller or medium van is often the easiest choice for those trips."
      localGuideContentParagraph2="For longer journeys, especially those heading toward Glasgow or the airport, think about fuel, parking and return access before you set off. It helps to know where you will stop if you need a quick check or top-up, and whether your drop-off point has enough room for a larger vehicle."
      localGuideBlock1Title="Use the right size for the street"
      localGuideBlock1Body="Paisley’s older streets and denser residential pockets can be awkward with a van that is too large. Choosing a size that suits your load and your parking space will make loading easier and reduce the time spent manoeuvring."
      localGuideBlock2Title="Leave time for airport-side traffic"
      localGuideBlock2Body="If your route heads toward Glasgow Airport or the surrounding trunk roads, build in a buffer for traffic flow and junction delays. That extra space in the schedule can make collection and return feel much calmer."
      faqSectionKicker="Paisley FAQs"
      faqSectionTitle="Questions about van hire in Paisley"
      faqSectionDescription="Quick answers for local customers planning a van around Paisley streets and nearby routes."
      ctaKicker="Need a van in Paisley?"
      ctaTitle="Arrange your Paisley van hire with confidence"
      ctaDescription="Choose a van that fits your move, delivery or work run and keep the rest of the day simple."
      ctaButtonText="Enquire now"
      headerButtonText="Check Availability"
    />
  );
}
