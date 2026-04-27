"use client";
import { SiteTemplatePage } from "@/components/site-template-page";
import { buildLocationLinks } from "@/lib/location-links";
const trustCards = [
  { title: "{{LOCATION6_TRUST_CARD_1_TITLE}}", stat: "{{LOCATION6_TRUST_CARD_1_STAT}}" },
  { title: "{{LOCATION6_TRUST_CARD_2_TITLE}}", stat: "{{LOCATION6_TRUST_CARD_2_STAT}}" },
  { title: "{{LOCATION6_TRUST_CARD_3_TITLE}}", stat: "{{LOCATION6_TRUST_CARD_3_STAT}}" },
];
const featureStats = [
  { badge: "{{LOCATION6_FEATURE_CARD_1_BADGE}}", value: "{{LOCATION6_FEATURE_CARD_1_TITLE}}", label: "{{LOCATION6_FEATURE_CARD_1_DESCRIPTION}}" },
  { badge: "{{LOCATION6_FEATURE_CARD_2_BADGE}}", value: "{{LOCATION6_FEATURE_CARD_2_TITLE}}", label: "{{LOCATION6_FEATURE_CARD_2_DESCRIPTION}}" },
  { badge: "{{LOCATION6_FEATURE_CARD_3_BADGE}}", value: "{{LOCATION6_FEATURE_CARD_3_TITLE}}", label: "{{LOCATION6_FEATURE_CARD_3_DESCRIPTION}}" },
  { badge: "{{LOCATION6_FEATURE_CARD_4_BADGE}}", value: "{{LOCATION6_FEATURE_CARD_4_TITLE}}", label: "{{LOCATION6_FEATURE_CARD_4_DESCRIPTION}}" },
];
const faqs = [
  { question: "{{LOCATION6_FAQ_1_QUESTION}}", answer: "{{LOCATION6_FAQ_1_ANSWER}}" }, { question: "{{LOCATION6_FAQ_2_QUESTION}}", answer: "{{LOCATION6_FAQ_2_ANSWER}}" },
  { question: "{{LOCATION6_FAQ_3_QUESTION}}", answer: "{{LOCATION6_FAQ_3_ANSWER}}" }, { question: "{{LOCATION6_FAQ_4_QUESTION}}", answer: "{{LOCATION6_FAQ_4_ANSWER}}" },
  { question: "{{LOCATION6_FAQ_5_QUESTION}}", answer: "{{LOCATION6_FAQ_5_ANSWER}}" },
];
export default function LocationPage() {
  return <SiteTemplatePage locations={buildLocationLinks("{{LOCATION_6_NAME}}")} trustCards={trustCards} featureStats={featureStats} faqs={faqs}
    heroBadgeText="{{LOCATION6_HERO_BADGE_TEXT}}" heroTitle="{{LOCATION6_HERO_TITLE}}" heroSubtitle="{{LOCATION6_HERO_SUBTITLE}}" heroButtonText="Book Now"
    heroImage={{ slot: "location6-image1", src: "/images/location6-image1.jpeg", alt: "{{LOCATION6_IMAGE_1_ALT}}" }}
    supportImage={{ slot: "location6-image2", src: "/images/location6-image2.jpeg", alt: "{{LOCATION6_IMAGE_2_ALT}}" }}
    imageOverlayKicker="{{LOCATION6_IMAGE_OVERLAY_KICKER}}" imageOverlayTitle="{{LOCATION6_IMAGE_OVERLAY_TITLE}}" imageOverlayDescription="{{LOCATION6_IMAGE_OVERLAY_DESCRIPTION}}"
    bookingCardKicker="{{LOCATION6_BOOKING_CARD_KICKER}}" bookingCardDescription="{{LOCATION6_BOOKING_CARD_DESCRIPTION}}" bookingCardPill1="{{LOCATION6_BOOKING_CARD_PILL_1}}" bookingCardPill2="{{LOCATION6_BOOKING_CARD_PILL_2}}"
    featureSectionKicker="{{LOCATION6_FEATURE_SECTION_KICKER}}" featureSectionTitle="{{LOCATION6_FEATURE_SECTION_TITLE}}" featureSectionDescription="{{LOCATION6_FEATURE_SECTION_DESCRIPTION}}" featureSectionButtonText="{{LOCATION6_FEATURE_SECTION_BUTTON_TEXT}}"
    contentSectionKicker="{{LOCATION6_CONTENT_SECTION_KICKER}}" contentSectionTitle="{{LOCATION6_CONTENT_SECTION_TITLE}}" contentSectionParagraph1="{{LOCATION6_CONTENT_SECTION_PARAGRAPH_1}}" contentSectionParagraph2="{{LOCATION6_CONTENT_SECTION_PARAGRAPH_2}}" contentSectionParagraph3="{{LOCATION6_CONTENT_SECTION_PARAGRAPH_3}}" contentSectionParagraph4="{{LOCATION6_CONTENT_SECTION_PARAGRAPH_4}}"
    infoContentSectionKicker="{{LOCATION6_INFO_CONTENT_SECTION_KICKER}}" infoContentSectionTitle="{{LOCATION6_INFO_CONTENT_SECTION_TITLE}}" infoContentBlock1Title="{{LOCATION6_INFO_CONTENT_BLOCK_1_TITLE}}" infoContentBlock1Body="{{LOCATION6_INFO_CONTENT_BLOCK_1_BODY}}" infoContentBlock2Title="{{LOCATION6_INFO_CONTENT_BLOCK_2_TITLE}}" infoContentBlock2Body="{{LOCATION6_INFO_CONTENT_BLOCK_2_BODY}}" infoContentBlock3Title="{{LOCATION6_INFO_CONTENT_BLOCK_3_TITLE}}" infoContentBlock3Body="{{LOCATION6_INFO_CONTENT_BLOCK_3_BODY}}"
    localGuideSectionKicker="{{LOCATION6_LOCAL_GUIDE_SECTION_KICKER}}" localGuideSectionTitle="{{LOCATION6_LOCAL_GUIDE_SECTION_TITLE}}" localGuideSectionDescription="{{LOCATION6_LOCAL_GUIDE_SECTION_DESCRIPTION}}" localGuideContentKicker="{{LOCATION6_LOCAL_GUIDE_CONTENT_KICKER}}" localGuideContentTitle="{{LOCATION6_LOCAL_GUIDE_CONTENT_TITLE}}" localGuideContentParagraph1="{{LOCATION6_LOCAL_GUIDE_CONTENT_PARAGRAPH_1}}" localGuideContentParagraph2="{{LOCATION6_LOCAL_GUIDE_CONTENT_PARAGRAPH_2}}" localGuideBlock1Title="{{LOCATION6_LOCAL_GUIDE_BLOCK_1_TITLE}}" localGuideBlock1Body="{{LOCATION6_LOCAL_GUIDE_BLOCK_1_BODY}}" localGuideBlock2Title="{{LOCATION6_LOCAL_GUIDE_BLOCK_2_TITLE}}" localGuideBlock2Body="{{LOCATION6_LOCAL_GUIDE_BLOCK_2_BODY}}"
    faqSectionKicker="{{LOCATION6_FAQ_SECTION_KICKER}}" faqSectionTitle="{{LOCATION6_FAQ_SECTION_TITLE}}" faqSectionDescription="{{LOCATION6_FAQ_SECTION_DESCRIPTION}}" ctaKicker="{{LOCATION6_CTA_KICKER}}" ctaTitle="{{LOCATION6_CTA_TITLE}}" ctaDescription="{{LOCATION6_CTA_DESCRIPTION}}" ctaButtonText="{{LOCATION6_CTA_BUTTON_TEXT}}" headerButtonText="{{HEADER_BUTTON_TEXT}}" />;
}
