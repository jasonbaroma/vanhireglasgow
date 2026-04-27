import type { Metadata } from "next";

import { SiteTemplatePage } from "@/components/site-template-page";
import { buildLocationLinks } from "@/lib/location-links";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const trustCards = [
  { title: "Local support", stat: "Helpful advice on vehicle choice" },
  { title: "Practical fleet", stat: "Vehicles suited to everyday jobs" },
  { title: "Flexible use", stat: "Good for short runs and longer trips" },
];

const featureStats = [
  {
    badge: "For moving day",
    value: "Right-sized vans for household loads",
    label: "Choose a van that suits flat moves, furniture runs and bulky items without paying for more space than you need.",
  },
  {
    badge: "For work use",
    value: "Handy for trades and site visits",
    label: "A solid option for tools, materials and repeat business journeys where reliability matters more than extras.",
  },
  {
    badge: "For city driving",
    value: "Well suited to busy urban routes",
    label: "Easy to plan around loading points, junctions and busier streets when you are moving across Glasgow.",
  },
  {
    badge: "For simple planning",
    value: "Booking help without the hassle",
    label: "Get clear guidance on vehicle size and hire timing so collection and return fit neatly into your schedule.",
  },
];

const faqs = [
  { question: "What type of van is best for a move in Glasgow?", answer: "It depends on how much you are moving. Smaller vans suit box loads and single-room jobs, while larger options are better for furniture, appliances and fuller house moves." },
  { question: "Can I use a van for city-centre pickups?", answer: "Yes, but it helps to plan for traffic, loading access and parking restrictions. A van that is easy to position can make central collections much less stressful." },
  { question: "Do you help with business and trade hires?", answer: "We do. Many customers need a van for stock collection, deliveries, tools or site visits, and we aim to make that process straightforward." },
  { question: "Should I book extra time for traffic around Glasgow?", answer: "Allowing a little extra time is sensible, especially for central routes or peak travel periods. It gives you room for loading, fuel stops and unexpected delays." },
  { question: "Is it better to choose a smaller van for tight streets?", answer: "Often, yes. If your route includes narrow residential roads or limited parking, a smaller van can be easier to place and more convenient to return." },
];

export default function Home() {
  return (
    <SiteTemplatePage
      locations={buildLocationLinks()}
      trustCards={trustCards}
      featureStats={featureStats}
      faqs={faqs}
      heroBadgeText="Local van hire made easy"
      heroTitle="Van Hire Glasgow for moves, deliveries and busy days"
      heroSubtitle="Choose a practical van hire Glasgow service for home removals, trade work, retail collections and cross-city trips across the west of Scotland."
      heroButtonText="Book Now"
      heroImage={{ slot: "image1", src: "/images/image1.jpeg", alt: "A modern row of hire vans parked at a clean depot forecourt" }}
      supportImage={{ slot: "image2", src: "/images/image2.jpeg", alt: "A customer loading boxes into the back of a hired van on a city street" }}
      imageOverlayKicker="Built for the day ahead"
      imageOverlayTitle="Space that works around your plans"
      imageOverlayDescription="Pick the right van for the job, then get on with the move, delivery or pickup without unnecessary fuss."
      bookingCardKicker="Quick booking support"
      bookingCardDescription="Tell us what you need and we’ll help match the van to your journey, load and timings."
      bookingCardPill1="Local collection"
      bookingCardPill2="Flexible hire options"
      featureSectionKicker="Why choose us"
      featureSectionTitle="A van hire Glasgow service shaped around real jobs"
      featureSectionDescription="Van Hire Glasgow is set up for straightforward transport needs, whether you are moving furniture, collecting stock or covering a one-off work run. The focus is on useful vehicles, simple arrangements and helpful guidance so you can book with confidence.

We keep the experience practical rather than complicated. That means clear communication, sensible vehicle choices and support that fits around city traffic, loading bays and tight schedules across Glasgow and nearby routes."
      featureSectionButtonText="Browse vans"
      contentSectionKicker="Service overview"
      contentSectionTitle="Van hire in Glasgow that keeps everyday transport practical"
      contentSectionParagraph1="If you need van hire in Glasgow, the best option is usually the one that matches the job closely. A compact van can make sense for a few large items or local deliveries, while a larger load space is better for full room moves, trade supplies or multi-stop collections."
      contentSectionParagraph2="Glasgow’s roads reward a bit of planning. City-centre traffic, one-way systems and parking restrictions can all affect how you collect, load and return a van, so it helps to choose a hire plan that suits your route and your schedule."
      contentSectionParagraph3="Many customers use a van for trips between homes, retail parks, storage units and work sites around the city. That means a vehicle with a sensible load area and easy access often matters more than anything flashy."
      contentSectionParagraph4="Van Hire Glasgow is designed to make that process simpler. You can focus on the job in hand while getting the space, support and booking clarity needed to keep the day moving."
      infoContentSectionKicker="Areas we cover"
      infoContentSectionTitle="Van hire support across Glasgow and nearby places"
      infoContentBlock1Title="City-centre collections"
      infoContentBlock1Body="Glasgow city centre, the Merchant City and surrounding business streets often need careful timing for pickups and drop-offs. We support customers planning around loading bays, traffic flow and short-stop collections so the hire fits the way the city actually works."
      infoContentBlock2Title="Residential moves and student runs"
      infoContentBlock2Body="Across neighbourhoods such as the West End, Southside and the larger suburban districts, people often need a van for flat moves, furniture swaps and student turnover. Our approach stays focused on the practical side of getting items moved efficiently."
      infoContentBlock3Title="Business and trade journeys"
      infoContentBlock3Body="We also help with regular commercial travel around industrial estates, retail parks and workshop areas on the edges of the city. If your day involves stock collection, deliveries or site work, we aim to keep the hire process quick and dependable."
      localGuideSectionKicker="Local guide"
      localGuideSectionTitle="Planning van hire in Glasgow without unnecessary delays"
      localGuideSectionDescription="Hiring a van in Glasgow is easier when you think through access, route choice and loading space before the day begins. A little local planning can save time around bus lanes, busy junctions and tighter parking areas."
      localGuideContentKicker="Before you hire"
      localGuideContentTitle="Useful van hire advice for Glasgow journeys"
      localGuideContentParagraph1="For central Glasgow, try to plan collections outside the busiest traffic periods if you can. Roads around major shopping streets, rail approaches and event areas can get congested quickly, so it is worth allowing extra time for loading and return. If you are heading farther out, a vehicle that is comfortable on both urban roads and motorway links can make the trip much smoother."
      localGuideContentParagraph2="Think about where you will stop before setting off. Industrial estates, supermarkets and large retail sites can be useful for quick fuel top-ups or final checks, while residential streets may need a smaller van for easier parking. Matching the vehicle to the route is often the simplest way to keep the day calm."
      localGuideBlock1Title="Think through loading access"
      localGuideBlock1Body="If your pickup point has narrow lanes, basement access or limited on-street space, a smaller van can save time and reduce manoeuvring stress. That is especially helpful in denser parts of the city where parking is tight and short loading windows matter."
      localGuideBlock2Title="Allow space for cross-city travel"
      localGuideBlock2Body="Journeys toward the motorway network, the airport corridor or the western suburbs are usually straightforward, but timing still matters. Give yourself a buffer for rush-hour traffic, roadworks and a few extra minutes if you are collecting large items from shops or storage units."
      faqSectionKicker="FAQ"
      faqSectionTitle="Van hire questions for Glasgow customers"
      faqSectionDescription="A few quick answers to help you plan your hire with fewer surprises."
      ctaKicker="Ready to book?"
      ctaTitle="Get your Glasgow van hire sorted today"
      ctaDescription="Speak to the team, choose the van that fits your job and make your plan with less hassle."
      ctaButtonText="Start booking"
      headerButtonText="Check Availability"
    />
  );
}
