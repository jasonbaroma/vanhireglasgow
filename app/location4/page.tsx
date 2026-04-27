"use client";
import { SiteTemplatePage } from "@/components/site-template-page";
import { buildLocationLinks } from "@/lib/location-links";
const trustCards = [
  { title: "{{LOCATION4_TRUST_CARD_1_TITLE}}", stat: "{{LOCATION4_TRUST_CARD_1_STAT}}" },
  { title: "{{LOCATION4_TRUST_CARD_2_TITLE}}", stat: "{{LOCATION4_TRUST_CARD_2_STAT}}" },
  { title: "{{LOCATION4_TRUST_CARD_3_TITLE}}", stat: "{{LOCATION4_TRUST_CARD_3_STAT}}" },
];
const featureStats = [
  { badge: "{{LOCATION4_FEATURE_CARD_1_BADGE}}", value: "{{LOCATION4_FEATURE_CARD_1_TITLE}}", label: "{{LOCATION4_FEATURE_CARD_1_DESCRIPTION}}" },
  { badge: "{{LOCATION4_FEATURE_CARD_2_BADGE}}", value: "{{LOCATION4_FEATURE_CARD_2_TITLE}}", label: "{{LOCATION4_FEATURE_CARD_2_DESCRIPTION}}" },
  { badge: "{{LOCATION4_FEATURE_CARD_3_BADGE}}", value: "{{LOCATION4_FEATURE_CARD_3_TITLE}}", label: "{{LOCATION4_FEATURE_CARD_3_DESCRIPTION}}" },
  { badge: "{{LOCATION4_FEATURE_CARD_4_BADGE}}", value: "{{LOCATION4_FEATURE_CARD_4_TITLE}}", label: "{{LOCATION4_FEATURE_CARD_4_DESCRIPTION}}" },
];
const faqs = [
  { question: "{{LOCATION4_FAQ_1_QUESTION}}", answer: "{{LOCATION4_FAQ_1_ANSWER}}" }, { question: "{{LOCATION4_FAQ_2_QUESTION}}", answer: "{{LOCATION4_FAQ_2_ANSWER}}" },
  { question: "{{LOCATION4_FAQ_3_QUESTION}}", answer: "{{LOCATION4_FAQ_3_ANSWER}}" }, { question: "{{LOCATION4_FAQ_4_QUESTION}}", answer: "{{LOCATION4_FAQ_4_ANSWER}}" },
  { question: "{{LOCATION4_FAQ_5_QUESTION}}", answer: "{{LOCATION4_FAQ_5_ANSWER}}" },
];
export default function LocationPage() {
  return <SiteTemplatePage locations={buildLocationLinks("{{LOCATION_4_NAME}}")} trustCards={trustCards} featureStats={featureStats} faqs={faqs}
    heroBadgeText="{{LOCATION4_HERO_BADGE_TEXT}}" heroTitle="{{LOCATION4_HERO_TITLE}}" heroSubtitle="{{LOCATION4_HERO_SUBTITLE}}" heroButtonText="Book Now"
    heroImage={{ slot: "location4-image1", src: "/images/location4-image1.jpeg", alt: "{{LOCATION4_IMAGE_1_ALT}}" }}
    supportImage={{ slot: "location4-image2", src: "/images/location4-image2.jpeg", alt: "{{LOCATION4_IMAGE_2_ALT}}" }}
    imageOverlayKicker="{{LOCATION4_IMAGE_OVERLAY_KICKER}}" imageOverlayTitle="{{LOCATION4_IMAGE_OVERLAY_TITLE}}" imageOverlayDescription="{{LOCATION4_IMAGE_OVERLAY_DESCRIPTION}}"
    bookingCardKicker="{{LOCATION4_BOOKING_CARD_KICKER}}" bookingCardDescription="{{LOCATION4_BOOKING_CARD_DESCRIPTION}}" bookingCardPill1="{{LOCATION4_BOOKING_CARD_PILL_1}}" bookingCardPill2="{{LOCATION4_BOOKING_CARD_PILL_2}}"
    featureSectionKicker="{{LOCATION4_FEATURE_SECTION_KICKER}}" featureSectionTitle="{{LOCATION4_FEATURE_SECTION_TITLE}}" featureSectionDescription="{{LOCATION4_FEATURE_SECTION_DESCRIPTION}}" featureSectionButtonText="{{LOCATION4_FEATURE_SECTION_BUTTON_TEXT}}"
    contentSectionKicker="{{LOCATION4_CONTENT_SECTION_KICKER}}" contentSectionTitle="{{LOCATION4_CONTENT_SECTION_TITLE}}" contentSectionParagraph1="{{LOCATION4_CONTENT_SECTION_PARAGRAPH_1}}" contentSectionParagraph2="{{LOCATION4_CONTENT_SECTION_PARAGRAPH_2}}" contentSectionParagraph3="{{LOCATION4_CONTENT_SECTION_PARAGRAPH_3}}" contentSectionParagraph4="{{LOCATION4_CONTENT_SECTION_PARAGRAPH_4}}"
    infoContentSectionKicker="{{LOCATION4_INFO_CONTENT_SECTION_KICKER}}" infoContentSectionTitle="{{LOCATION4_INFO_CONTENT_SECTION_TITLE}}" infoContentBlock1Title="{{LOCATION4_INFO_CONTENT_BLOCK_1_TITLE}}" infoContentBlock1Body="{{LOCATION4_INFO_CONTENT_BLOCK_1_BODY}}" infoContentBlock2Title="{{LOCATION4_INFO_CONTENT_BLOCK_2_TITLE}}" infoContentBlock2Body="{{LOCATION4_INFO_CONTENT_BLOCK_2_BODY}}" infoContentBlock3Title="{{LOCATION4_INFO_CONTENT_BLOCK_3_TITLE}}" infoContentBlock3Body="{{LOCATION4_INFO_CONTENT_BLOCK_3_BODY}}"
    localGuideSectionKicker="{{LOCATION4_LOCAL_GUIDE_SECTION_KICKER}}" localGuideSectionTitle="{{LOCATION4_LOCAL_GUIDE_SECTION_TITLE}}" localGuideSectionDescription="{{LOCATION4_LOCAL_GUIDE_SECTION_DESCRIPTION}}" localGuideContentKicker="{{LOCATION4_LOCAL_GUIDE_CONTENT_KICKER}}" localGuideContentTitle="{{LOCATION4_LOCAL_GUIDE_CONTENT_TITLE}}" localGuideContentParagraph1="{{LOCATION4_LOCAL_GUIDE_CONTENT_PARAGRAPH_1}}" localGuideContentParagraph2="{{LOCATION4_LOCAL_GUIDE_CONTENT_PARAGRAPH_2}}" localGuideBlock1Title="{{LOCATION4_LOCAL_GUIDE_BLOCK_1_TITLE}}" localGuideBlock1Body="{{LOCATION4_LOCAL_GUIDE_BLOCK_1_BODY}}" localGuideBlock2Title="{{LOCATION4_LOCAL_GUIDE_BLOCK_2_TITLE}}" localGuideBlock2Body="{{LOCATION4_LOCAL_GUIDE_BLOCK_2_BODY}}"
    faqSectionKicker="{{LOCATION4_FAQ_SECTION_KICKER}}" faqSectionTitle="{{LOCATION4_FAQ_SECTION_TITLE}}" faqSectionDescription="{{LOCATION4_FAQ_SECTION_DESCRIPTION}}" ctaKicker="{{LOCATION4_CTA_KICKER}}" ctaTitle="{{LOCATION4_CTA_TITLE}}" ctaDescription="{{LOCATION4_CTA_DESCRIPTION}}" ctaButtonText="{{LOCATION4_CTA_BUTTON_TEXT}}" headerButtonText="{{HEADER_BUTTON_TEXT}}" />;
}
