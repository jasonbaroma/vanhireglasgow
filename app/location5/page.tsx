"use client";
import { SiteTemplatePage } from "@/components/site-template-page";
import { buildLocationLinks } from "@/lib/location-links";
const trustCards = [
  { title: "{{LOCATION5_TRUST_CARD_1_TITLE}}", stat: "{{LOCATION5_TRUST_CARD_1_STAT}}" },
  { title: "{{LOCATION5_TRUST_CARD_2_TITLE}}", stat: "{{LOCATION5_TRUST_CARD_2_STAT}}" },
  { title: "{{LOCATION5_TRUST_CARD_3_TITLE}}", stat: "{{LOCATION5_TRUST_CARD_3_STAT}}" },
];
const featureStats = [
  { badge: "{{LOCATION5_FEATURE_CARD_1_BADGE}}", value: "{{LOCATION5_FEATURE_CARD_1_TITLE}}", label: "{{LOCATION5_FEATURE_CARD_1_DESCRIPTION}}" },
  { badge: "{{LOCATION5_FEATURE_CARD_2_BADGE}}", value: "{{LOCATION5_FEATURE_CARD_2_TITLE}}", label: "{{LOCATION5_FEATURE_CARD_2_DESCRIPTION}}" },
  { badge: "{{LOCATION5_FEATURE_CARD_3_BADGE}}", value: "{{LOCATION5_FEATURE_CARD_3_TITLE}}", label: "{{LOCATION5_FEATURE_CARD_3_DESCRIPTION}}" },
  { badge: "{{LOCATION5_FEATURE_CARD_4_BADGE}}", value: "{{LOCATION5_FEATURE_CARD_4_TITLE}}", label: "{{LOCATION5_FEATURE_CARD_4_DESCRIPTION}}" },
];
const faqs = [
  { question: "{{LOCATION5_FAQ_1_QUESTION}}", answer: "{{LOCATION5_FAQ_1_ANSWER}}" }, { question: "{{LOCATION5_FAQ_2_QUESTION}}", answer: "{{LOCATION5_FAQ_2_ANSWER}}" },
  { question: "{{LOCATION5_FAQ_3_QUESTION}}", answer: "{{LOCATION5_FAQ_3_ANSWER}}" }, { question: "{{LOCATION5_FAQ_4_QUESTION}}", answer: "{{LOCATION5_FAQ_4_ANSWER}}" },
  { question: "{{LOCATION5_FAQ_5_QUESTION}}", answer: "{{LOCATION5_FAQ_5_ANSWER}}" },
];
export default function LocationPage() {
  return <SiteTemplatePage locations={buildLocationLinks("{{LOCATION_5_NAME}}")} trustCards={trustCards} featureStats={featureStats} faqs={faqs}
    heroBadgeText="{{LOCATION5_HERO_BADGE_TEXT}}" heroTitle="{{LOCATION5_HERO_TITLE}}" heroSubtitle="{{LOCATION5_HERO_SUBTITLE}}" heroButtonText="Book Now"
    heroImage={{ slot: "location5-image1", src: "/images/location5-image1.jpeg", alt: "{{LOCATION5_IMAGE_1_ALT}}" }}
    supportImage={{ slot: "location5-image2", src: "/images/location5-image2.jpeg", alt: "{{LOCATION5_IMAGE_2_ALT}}" }}
    imageOverlayKicker="{{LOCATION5_IMAGE_OVERLAY_KICKER}}" imageOverlayTitle="{{LOCATION5_IMAGE_OVERLAY_TITLE}}" imageOverlayDescription="{{LOCATION5_IMAGE_OVERLAY_DESCRIPTION}}"
    bookingCardKicker="{{LOCATION5_BOOKING_CARD_KICKER}}" bookingCardDescription="{{LOCATION5_BOOKING_CARD_DESCRIPTION}}" bookingCardPill1="{{LOCATION5_BOOKING_CARD_PILL_1}}" bookingCardPill2="{{LOCATION5_BOOKING_CARD_PILL_2}}"
    featureSectionKicker="{{LOCATION5_FEATURE_SECTION_KICKER}}" featureSectionTitle="{{LOCATION5_FEATURE_SECTION_TITLE}}" featureSectionDescription="{{LOCATION5_FEATURE_SECTION_DESCRIPTION}}" featureSectionButtonText="{{LOCATION5_FEATURE_SECTION_BUTTON_TEXT}}"
    contentSectionKicker="{{LOCATION5_CONTENT_SECTION_KICKER}}" contentSectionTitle="{{LOCATION5_CONTENT_SECTION_TITLE}}" contentSectionParagraph1="{{LOCATION5_CONTENT_SECTION_PARAGRAPH_1}}" contentSectionParagraph2="{{LOCATION5_CONTENT_SECTION_PARAGRAPH_2}}" contentSectionParagraph3="{{LOCATION5_CONTENT_SECTION_PARAGRAPH_3}}" contentSectionParagraph4="{{LOCATION5_CONTENT_SECTION_PARAGRAPH_4}}"
    infoContentSectionKicker="{{LOCATION5_INFO_CONTENT_SECTION_KICKER}}" infoContentSectionTitle="{{LOCATION5_INFO_CONTENT_SECTION_TITLE}}" infoContentBlock1Title="{{LOCATION5_INFO_CONTENT_BLOCK_1_TITLE}}" infoContentBlock1Body="{{LOCATION5_INFO_CONTENT_BLOCK_1_BODY}}" infoContentBlock2Title="{{LOCATION5_INFO_CONTENT_BLOCK_2_TITLE}}" infoContentBlock2Body="{{LOCATION5_INFO_CONTENT_BLOCK_2_BODY}}" infoContentBlock3Title="{{LOCATION5_INFO_CONTENT_BLOCK_3_TITLE}}" infoContentBlock3Body="{{LOCATION5_INFO_CONTENT_BLOCK_3_BODY}}"
    localGuideSectionKicker="{{LOCATION5_LOCAL_GUIDE_SECTION_KICKER}}" localGuideSectionTitle="{{LOCATION5_LOCAL_GUIDE_SECTION_TITLE}}" localGuideSectionDescription="{{LOCATION5_LOCAL_GUIDE_SECTION_DESCRIPTION}}" localGuideContentKicker="{{LOCATION5_LOCAL_GUIDE_CONTENT_KICKER}}" localGuideContentTitle="{{LOCATION5_LOCAL_GUIDE_CONTENT_TITLE}}" localGuideContentParagraph1="{{LOCATION5_LOCAL_GUIDE_CONTENT_PARAGRAPH_1}}" localGuideContentParagraph2="{{LOCATION5_LOCAL_GUIDE_CONTENT_PARAGRAPH_2}}" localGuideBlock1Title="{{LOCATION5_LOCAL_GUIDE_BLOCK_1_TITLE}}" localGuideBlock1Body="{{LOCATION5_LOCAL_GUIDE_BLOCK_1_BODY}}" localGuideBlock2Title="{{LOCATION5_LOCAL_GUIDE_BLOCK_2_TITLE}}" localGuideBlock2Body="{{LOCATION5_LOCAL_GUIDE_BLOCK_2_BODY}}"
    faqSectionKicker="{{LOCATION5_FAQ_SECTION_KICKER}}" faqSectionTitle="{{LOCATION5_FAQ_SECTION_TITLE}}" faqSectionDescription="{{LOCATION5_FAQ_SECTION_DESCRIPTION}}" ctaKicker="{{LOCATION5_CTA_KICKER}}" ctaTitle="{{LOCATION5_CTA_TITLE}}" ctaDescription="{{LOCATION5_CTA_DESCRIPTION}}" ctaButtonText="{{LOCATION5_CTA_BUTTON_TEXT}}" headerButtonText="{{HEADER_BUTTON_TEXT}}" />;
}
