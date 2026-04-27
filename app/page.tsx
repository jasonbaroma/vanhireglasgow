import type { Metadata } from "next";

import { SiteTemplatePage } from "@/components/site-template-page";
import { buildLocationLinks } from "@/lib/location-links";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const trustCards = [
  { title: "{{TRUST_CARD_1_TITLE}}", stat: "{{TRUST_CARD_1_STAT}}" },
  { title: "{{TRUST_CARD_2_TITLE}}", stat: "{{TRUST_CARD_2_STAT}}" },
  { title: "{{TRUST_CARD_3_TITLE}}", stat: "{{TRUST_CARD_3_STAT}}" },
];

const featureStats = [
  {
    badge: "{{FEATURE_CARD_1_BADGE}}",
    value: "{{FEATURE_CARD_1_TITLE}}",
    label: "{{FEATURE_CARD_1_DESCRIPTION}}",
  },
  {
    badge: "{{FEATURE_CARD_2_BADGE}}",
    value: "{{FEATURE_CARD_2_TITLE}}",
    label: "{{FEATURE_CARD_2_DESCRIPTION}}",
  },
  {
    badge: "{{FEATURE_CARD_3_BADGE}}",
    value: "{{FEATURE_CARD_3_TITLE}}",
    label: "{{FEATURE_CARD_3_DESCRIPTION}}",
  },
  {
    badge: "{{FEATURE_CARD_4_BADGE}}",
    value: "{{FEATURE_CARD_4_TITLE}}",
    label: "{{FEATURE_CARD_4_DESCRIPTION}}",
  },
];

const faqs = [
  { question: "{{FAQ_1_QUESTION}}", answer: "{{FAQ_1_ANSWER}}" },
  { question: "{{FAQ_2_QUESTION}}", answer: "{{FAQ_2_ANSWER}}" },
  { question: "{{FAQ_3_QUESTION}}", answer: "{{FAQ_3_ANSWER}}" },
  { question: "{{FAQ_4_QUESTION}}", answer: "{{FAQ_4_ANSWER}}" },
  { question: "{{FAQ_5_QUESTION}}", answer: "{{FAQ_5_ANSWER}}" },
];

export default function Home() {
  return (
    <SiteTemplatePage
      locations={buildLocationLinks()}
      trustCards={trustCards}
      featureStats={featureStats}
      faqs={faqs}
      heroBadgeText="{{HERO_BADGE_TEXT}}"
      heroTitle="{{HERO_TITLE}}"
      heroSubtitle="{{HERO_SUBTITLE}}"
      heroButtonText="Book Now"
      heroImage={{ slot: "image1", src: "/images/image1.jpeg", alt: "{{IMAGE_1_ALT}}" }}
      supportImage={{ slot: "image2", src: "/images/image2.jpeg", alt: "{{IMAGE_2_ALT}}" }}
      imageOverlayKicker="{{IMAGE_OVERLAY_KICKER}}"
      imageOverlayTitle="{{IMAGE_OVERLAY_TITLE}}"
      imageOverlayDescription="{{IMAGE_OVERLAY_DESCRIPTION}}"
      bookingCardKicker="{{BOOKING_CARD_KICKER}}"
      bookingCardDescription="{{BOOKING_CARD_DESCRIPTION}}"
      bookingCardPill1="{{BOOKING_CARD_PILL_1}}"
      bookingCardPill2="{{BOOKING_CARD_PILL_2}}"
      featureSectionKicker="{{FEATURE_SECTION_KICKER}}"
      featureSectionTitle="{{FEATURE_SECTION_TITLE}}"
      featureSectionDescription="{{FEATURE_SECTION_DESCRIPTION}}"
      featureSectionButtonText="{{FEATURE_SECTION_BUTTON_TEXT}}"
      contentSectionKicker="{{CONTENT_SECTION_KICKER}}"
      contentSectionTitle="{{CONTENT_SECTION_TITLE}}"
      contentSectionParagraph1="{{CONTENT_SECTION_PARAGRAPH_1}}"
      contentSectionParagraph2="{{CONTENT_SECTION_PARAGRAPH_2}}"
      contentSectionParagraph3="{{CONTENT_SECTION_PARAGRAPH_3}}"
      contentSectionParagraph4="{{CONTENT_SECTION_PARAGRAPH_4}}"
      infoContentSectionKicker="{{INFO_CONTENT_SECTION_KICKER}}"
      infoContentSectionTitle="{{INFO_CONTENT_SECTION_TITLE}}"
      infoContentBlock1Title="{{INFO_CONTENT_BLOCK_1_TITLE}}"
      infoContentBlock1Body="{{INFO_CONTENT_BLOCK_1_BODY}}"
      infoContentBlock2Title="{{INFO_CONTENT_BLOCK_2_TITLE}}"
      infoContentBlock2Body="{{INFO_CONTENT_BLOCK_2_BODY}}"
      infoContentBlock3Title="{{INFO_CONTENT_BLOCK_3_TITLE}}"
      infoContentBlock3Body="{{INFO_CONTENT_BLOCK_3_BODY}}"
      localGuideSectionKicker="{{LOCAL_GUIDE_SECTION_KICKER}}"
      localGuideSectionTitle="{{LOCAL_GUIDE_SECTION_TITLE}}"
      localGuideSectionDescription="{{LOCAL_GUIDE_SECTION_DESCRIPTION}}"
      localGuideContentKicker="{{LOCAL_GUIDE_CONTENT_KICKER}}"
      localGuideContentTitle="{{LOCAL_GUIDE_CONTENT_TITLE}}"
      localGuideContentParagraph1="{{LOCAL_GUIDE_CONTENT_PARAGRAPH_1}}"
      localGuideContentParagraph2="{{LOCAL_GUIDE_CONTENT_PARAGRAPH_2}}"
      localGuideBlock1Title="{{LOCAL_GUIDE_BLOCK_1_TITLE}}"
      localGuideBlock1Body="{{LOCAL_GUIDE_BLOCK_1_BODY}}"
      localGuideBlock2Title="{{LOCAL_GUIDE_BLOCK_2_TITLE}}"
      localGuideBlock2Body="{{LOCAL_GUIDE_BLOCK_2_BODY}}"
      faqSectionKicker="{{FAQ_SECTION_KICKER}}"
      faqSectionTitle="{{FAQ_SECTION_TITLE}}"
      faqSectionDescription="{{FAQ_SECTION_DESCRIPTION}}"
      ctaKicker="{{CTA_KICKER}}"
      ctaTitle="{{CTA_TITLE}}"
      ctaDescription="{{CTA_DESCRIPTION}}"
      ctaButtonText="{{CTA_BUTTON_TEXT}}"
      headerButtonText="{{HEADER_BUTTON_TEXT}}"
    />
  );
}
