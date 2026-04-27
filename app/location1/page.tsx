"use client";

import { SiteTemplatePage } from "@/components/site-template-page";
import { buildLocationLinks } from "@/lib/location-links";

const trustCards = [
  { title: "{{LOCATION1_TRUST_CARD_1_TITLE}}", stat: "{{LOCATION1_TRUST_CARD_1_STAT}}" },
  { title: "{{LOCATION1_TRUST_CARD_2_TITLE}}", stat: "{{LOCATION1_TRUST_CARD_2_STAT}}" },
  { title: "{{LOCATION1_TRUST_CARD_3_TITLE}}", stat: "{{LOCATION1_TRUST_CARD_3_STAT}}" },
];

const featureStats = [
  {
    badge: "{{LOCATION1_FEATURE_CARD_1_BADGE}}",
    value: "{{LOCATION1_FEATURE_CARD_1_TITLE}}",
    label: "{{LOCATION1_FEATURE_CARD_1_DESCRIPTION}}",
  },
  {
    badge: "{{LOCATION1_FEATURE_CARD_2_BADGE}}",
    value: "{{LOCATION1_FEATURE_CARD_2_TITLE}}",
    label: "{{LOCATION1_FEATURE_CARD_2_DESCRIPTION}}",
  },
  {
    badge: "{{LOCATION1_FEATURE_CARD_3_BADGE}}",
    value: "{{LOCATION1_FEATURE_CARD_3_TITLE}}",
    label: "{{LOCATION1_FEATURE_CARD_3_DESCRIPTION}}",
  },
  {
    badge: "{{LOCATION1_FEATURE_CARD_4_BADGE}}",
    value: "{{LOCATION1_FEATURE_CARD_4_TITLE}}",
    label: "{{LOCATION1_FEATURE_CARD_4_DESCRIPTION}}",
  },
];

const faqs = [
  { question: "{{LOCATION1_FAQ_1_QUESTION}}", answer: "{{LOCATION1_FAQ_1_ANSWER}}" },
  { question: "{{LOCATION1_FAQ_2_QUESTION}}", answer: "{{LOCATION1_FAQ_2_ANSWER}}" },
  { question: "{{LOCATION1_FAQ_3_QUESTION}}", answer: "{{LOCATION1_FAQ_3_ANSWER}}" },
  { question: "{{LOCATION1_FAQ_4_QUESTION}}", answer: "{{LOCATION1_FAQ_4_ANSWER}}" },
  { question: "{{LOCATION1_FAQ_5_QUESTION}}", answer: "{{LOCATION1_FAQ_5_ANSWER}}" },
];

export default function LocationPage() {
  return (
    <SiteTemplatePage
      locations={buildLocationLinks("{{LOCATION_1_NAME}}")}
      trustCards={trustCards}
      featureStats={featureStats}
      faqs={faqs}
      heroBadgeText="{{LOCATION1_HERO_BADGE_TEXT}}"
      heroTitle="{{LOCATION1_HERO_TITLE}}"
      heroSubtitle="{{LOCATION1_HERO_SUBTITLE}}"
      heroButtonText="Book Now"
      heroImage={{ slot: "location1-image1", src: "/images/location1-image1.jpeg", alt: "{{LOCATION1_IMAGE_1_ALT}}" }}
      supportImage={{ slot: "location1-image2", src: "/images/location1-image2.jpeg", alt: "{{LOCATION1_IMAGE_2_ALT}}" }}
      imageOverlayKicker="{{LOCATION1_IMAGE_OVERLAY_KICKER}}"
      imageOverlayTitle="{{LOCATION1_IMAGE_OVERLAY_TITLE}}"
      imageOverlayDescription="{{LOCATION1_IMAGE_OVERLAY_DESCRIPTION}}"
      bookingCardKicker="{{LOCATION1_BOOKING_CARD_KICKER}}"
      bookingCardDescription="{{LOCATION1_BOOKING_CARD_DESCRIPTION}}"
      bookingCardPill1="{{LOCATION1_BOOKING_CARD_PILL_1}}"
      bookingCardPill2="{{LOCATION1_BOOKING_CARD_PILL_2}}"
      featureSectionKicker="{{LOCATION1_FEATURE_SECTION_KICKER}}"
      featureSectionTitle="{{LOCATION1_FEATURE_SECTION_TITLE}}"
      featureSectionDescription="{{LOCATION1_FEATURE_SECTION_DESCRIPTION}}"
      featureSectionButtonText="{{LOCATION1_FEATURE_SECTION_BUTTON_TEXT}}"
      contentSectionKicker="{{LOCATION1_CONTENT_SECTION_KICKER}}"
      contentSectionTitle="{{LOCATION1_CONTENT_SECTION_TITLE}}"
      contentSectionParagraph1="{{LOCATION1_CONTENT_SECTION_PARAGRAPH_1}}"
      contentSectionParagraph2="{{LOCATION1_CONTENT_SECTION_PARAGRAPH_2}}"
      contentSectionParagraph3="{{LOCATION1_CONTENT_SECTION_PARAGRAPH_3}}"
      contentSectionParagraph4="{{LOCATION1_CONTENT_SECTION_PARAGRAPH_4}}"
      infoContentSectionKicker="{{LOCATION1_INFO_CONTENT_SECTION_KICKER}}"
      infoContentSectionTitle="{{LOCATION1_INFO_CONTENT_SECTION_TITLE}}"
      infoContentBlock1Title="{{LOCATION1_INFO_CONTENT_BLOCK_1_TITLE}}"
      infoContentBlock1Body="{{LOCATION1_INFO_CONTENT_BLOCK_1_BODY}}"
      infoContentBlock2Title="{{LOCATION1_INFO_CONTENT_BLOCK_2_TITLE}}"
      infoContentBlock2Body="{{LOCATION1_INFO_CONTENT_BLOCK_2_BODY}}"
      infoContentBlock3Title="{{LOCATION1_INFO_CONTENT_BLOCK_3_TITLE}}"
      infoContentBlock3Body="{{LOCATION1_INFO_CONTENT_BLOCK_3_BODY}}"
      localGuideSectionKicker="{{LOCATION1_LOCAL_GUIDE_SECTION_KICKER}}"
      localGuideSectionTitle="{{LOCATION1_LOCAL_GUIDE_SECTION_TITLE}}"
      localGuideSectionDescription="{{LOCATION1_LOCAL_GUIDE_SECTION_DESCRIPTION}}"
      localGuideContentKicker="{{LOCATION1_LOCAL_GUIDE_CONTENT_KICKER}}"
      localGuideContentTitle="{{LOCATION1_LOCAL_GUIDE_CONTENT_TITLE}}"
      localGuideContentParagraph1="{{LOCATION1_LOCAL_GUIDE_CONTENT_PARAGRAPH_1}}"
      localGuideContentParagraph2="{{LOCATION1_LOCAL_GUIDE_CONTENT_PARAGRAPH_2}}"
      localGuideBlock1Title="{{LOCATION1_LOCAL_GUIDE_BLOCK_1_TITLE}}"
      localGuideBlock1Body="{{LOCATION1_LOCAL_GUIDE_BLOCK_1_BODY}}"
      localGuideBlock2Title="{{LOCATION1_LOCAL_GUIDE_BLOCK_2_TITLE}}"
      localGuideBlock2Body="{{LOCATION1_LOCAL_GUIDE_BLOCK_2_BODY}}"
      faqSectionKicker="{{LOCATION1_FAQ_SECTION_KICKER}}"
      faqSectionTitle="{{LOCATION1_FAQ_SECTION_TITLE}}"
      faqSectionDescription="{{LOCATION1_FAQ_SECTION_DESCRIPTION}}"
      ctaKicker="{{LOCATION1_CTA_KICKER}}"
      ctaTitle="{{LOCATION1_CTA_TITLE}}"
      ctaDescription="{{LOCATION1_CTA_DESCRIPTION}}"
      ctaButtonText="{{LOCATION1_CTA_BUTTON_TEXT}}"
      headerButtonText="{{HEADER_BUTTON_TEXT}}"
    />
  );
}
