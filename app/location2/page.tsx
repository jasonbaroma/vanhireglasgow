"use client";

import { SiteTemplatePage } from "@/components/site-template-page";
import { buildLocationLinks } from "@/lib/location-links";

const trustCards = [
  { title: "{{LOCATION2_TRUST_CARD_1_TITLE}}", stat: "{{LOCATION2_TRUST_CARD_1_STAT}}" },
  { title: "{{LOCATION2_TRUST_CARD_2_TITLE}}", stat: "{{LOCATION2_TRUST_CARD_2_STAT}}" },
  { title: "{{LOCATION2_TRUST_CARD_3_TITLE}}", stat: "{{LOCATION2_TRUST_CARD_3_STAT}}" },
];

const featureStats = [
  { badge: "{{LOCATION2_FEATURE_CARD_1_BADGE}}", value: "{{LOCATION2_FEATURE_CARD_1_TITLE}}", label: "{{LOCATION2_FEATURE_CARD_1_DESCRIPTION}}" },
  { badge: "{{LOCATION2_FEATURE_CARD_2_BADGE}}", value: "{{LOCATION2_FEATURE_CARD_2_TITLE}}", label: "{{LOCATION2_FEATURE_CARD_2_DESCRIPTION}}" },
  { badge: "{{LOCATION2_FEATURE_CARD_3_BADGE}}", value: "{{LOCATION2_FEATURE_CARD_3_TITLE}}", label: "{{LOCATION2_FEATURE_CARD_3_DESCRIPTION}}" },
  { badge: "{{LOCATION2_FEATURE_CARD_4_BADGE}}", value: "{{LOCATION2_FEATURE_CARD_4_TITLE}}", label: "{{LOCATION2_FEATURE_CARD_4_DESCRIPTION}}" },
];

const faqs = [
  { question: "{{LOCATION2_FAQ_1_QUESTION}}", answer: "{{LOCATION2_FAQ_1_ANSWER}}" },
  { question: "{{LOCATION2_FAQ_2_QUESTION}}", answer: "{{LOCATION2_FAQ_2_ANSWER}}" },
  { question: "{{LOCATION2_FAQ_3_QUESTION}}", answer: "{{LOCATION2_FAQ_3_ANSWER}}" },
  { question: "{{LOCATION2_FAQ_4_QUESTION}}", answer: "{{LOCATION2_FAQ_4_ANSWER}}" },
  { question: "{{LOCATION2_FAQ_5_QUESTION}}", answer: "{{LOCATION2_FAQ_5_ANSWER}}" },
];

export default function LocationPage() {
  return (
    <SiteTemplatePage
      locations={buildLocationLinks("{{LOCATION_2_NAME}}")}
      trustCards={trustCards}
      featureStats={featureStats}
      faqs={faqs}
      heroBadgeText="{{LOCATION2_HERO_BADGE_TEXT}}"
      heroTitle="{{LOCATION2_HERO_TITLE}}"
      heroSubtitle="{{LOCATION2_HERO_SUBTITLE}}"
      heroButtonText="Book Now"
      heroImage={{ slot: "location2-image1", src: "/images/location2-image1.jpeg", alt: "{{LOCATION2_IMAGE_1_ALT}}" }}
      supportImage={{ slot: "location2-image2", src: "/images/location2-image2.jpeg", alt: "{{LOCATION2_IMAGE_2_ALT}}" }}
      imageOverlayKicker="{{LOCATION2_IMAGE_OVERLAY_KICKER}}"
      imageOverlayTitle="{{LOCATION2_IMAGE_OVERLAY_TITLE}}"
      imageOverlayDescription="{{LOCATION2_IMAGE_OVERLAY_DESCRIPTION}}"
      bookingCardKicker="{{LOCATION2_BOOKING_CARD_KICKER}}"
      bookingCardDescription="{{LOCATION2_BOOKING_CARD_DESCRIPTION}}"
      bookingCardPill1="{{LOCATION2_BOOKING_CARD_PILL_1}}"
      bookingCardPill2="{{LOCATION2_BOOKING_CARD_PILL_2}}"
      featureSectionKicker="{{LOCATION2_FEATURE_SECTION_KICKER}}"
      featureSectionTitle="{{LOCATION2_FEATURE_SECTION_TITLE}}"
      featureSectionDescription="{{LOCATION2_FEATURE_SECTION_DESCRIPTION}}"
      featureSectionButtonText="{{LOCATION2_FEATURE_SECTION_BUTTON_TEXT}}"
      contentSectionKicker="{{LOCATION2_CONTENT_SECTION_KICKER}}"
      contentSectionTitle="{{LOCATION2_CONTENT_SECTION_TITLE}}"
      contentSectionParagraph1="{{LOCATION2_CONTENT_SECTION_PARAGRAPH_1}}"
      contentSectionParagraph2="{{LOCATION2_CONTENT_SECTION_PARAGRAPH_2}}"
      contentSectionParagraph3="{{LOCATION2_CONTENT_SECTION_PARAGRAPH_3}}"
      contentSectionParagraph4="{{LOCATION2_CONTENT_SECTION_PARAGRAPH_4}}"
      infoContentSectionKicker="{{LOCATION2_INFO_CONTENT_SECTION_KICKER}}"
      infoContentSectionTitle="{{LOCATION2_INFO_CONTENT_SECTION_TITLE}}"
      infoContentBlock1Title="{{LOCATION2_INFO_CONTENT_BLOCK_1_TITLE}}"
      infoContentBlock1Body="{{LOCATION2_INFO_CONTENT_BLOCK_1_BODY}}"
      infoContentBlock2Title="{{LOCATION2_INFO_CONTENT_BLOCK_2_TITLE}}"
      infoContentBlock2Body="{{LOCATION2_INFO_CONTENT_BLOCK_2_BODY}}"
      infoContentBlock3Title="{{LOCATION2_INFO_CONTENT_BLOCK_3_TITLE}}"
      infoContentBlock3Body="{{LOCATION2_INFO_CONTENT_BLOCK_3_BODY}}"
      localGuideSectionKicker="{{LOCATION2_LOCAL_GUIDE_SECTION_KICKER}}"
      localGuideSectionTitle="{{LOCATION2_LOCAL_GUIDE_SECTION_TITLE}}"
      localGuideSectionDescription="{{LOCATION2_LOCAL_GUIDE_SECTION_DESCRIPTION}}"
      localGuideContentKicker="{{LOCATION2_LOCAL_GUIDE_CONTENT_KICKER}}"
      localGuideContentTitle="{{LOCATION2_LOCAL_GUIDE_CONTENT_TITLE}}"
      localGuideContentParagraph1="{{LOCATION2_LOCAL_GUIDE_CONTENT_PARAGRAPH_1}}"
      localGuideContentParagraph2="{{LOCATION2_LOCAL_GUIDE_CONTENT_PARAGRAPH_2}}"
      localGuideBlock1Title="{{LOCATION2_LOCAL_GUIDE_BLOCK_1_TITLE}}"
      localGuideBlock1Body="{{LOCATION2_LOCAL_GUIDE_BLOCK_1_BODY}}"
      localGuideBlock2Title="{{LOCATION2_LOCAL_GUIDE_BLOCK_2_TITLE}}"
      localGuideBlock2Body="{{LOCATION2_LOCAL_GUIDE_BLOCK_2_BODY}}"
      faqSectionKicker="{{LOCATION2_FAQ_SECTION_KICKER}}"
      faqSectionTitle="{{LOCATION2_FAQ_SECTION_TITLE}}"
      faqSectionDescription="{{LOCATION2_FAQ_SECTION_DESCRIPTION}}"
      ctaKicker="{{LOCATION2_CTA_KICKER}}"
      ctaTitle="{{LOCATION2_CTA_TITLE}}"
      ctaDescription="{{LOCATION2_CTA_DESCRIPTION}}"
      ctaButtonText="{{LOCATION2_CTA_BUTTON_TEXT}}"
      headerButtonText="{{HEADER_BUTTON_TEXT}}"
    />
  );
}
