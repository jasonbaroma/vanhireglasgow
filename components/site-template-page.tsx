"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SiteLogo } from "@/components/site-logo";
import { companyName } from "@/lib/company";
import { phoneDisplay, phoneHref } from "@/lib/contact";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronDown,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";

type SiteLocation = {
  label: string;
  href: string;
};

type TrustCard = {
  title: string;
  stat: string;
};

type FeatureStat = {
  badge: string;
  value: string;
  label: string;
};

type FaqItem = {
  question: string;
  answer: string;
};

type TemplateImage = {
  slot: string;
  src: string;
  alt: string;
};

type SiteTemplatePageProps = {
  locations: SiteLocation[];
  trustCards: TrustCard[];
  featureStats: FeatureStat[];
  faqs: FaqItem[];
  heroBadgeText: string;
  heroTitle: string;
  heroSubtitle: string;
  heroButtonText: string;
  heroImage: TemplateImage;
  supportImage: TemplateImage;
  imageOverlayKicker: string;
  imageOverlayTitle: string;
  imageOverlayDescription: string;
  bookingCardKicker: string;
  bookingCardDescription: string;
  bookingCardPill1: string;
  bookingCardPill2: string;
  featureSectionKicker: string;
  featureSectionTitle: string;
  featureSectionDescription: string;
  featureSectionButtonText: string;
  contentSectionKicker: string;
  contentSectionTitle: string;
  contentSectionParagraph1: string;
  contentSectionParagraph2: string;
  contentSectionParagraph3: string;
  contentSectionParagraph4: string;
  infoContentSectionKicker: string;
  infoContentSectionTitle: string;
  infoContentBlock1Title: string;
  infoContentBlock1Body: string;
  infoContentBlock2Title: string;
  infoContentBlock2Body: string;
  infoContentBlock3Title: string;
  infoContentBlock3Body: string;
  localGuideSectionKicker: string;
  localGuideSectionTitle: string;
  localGuideSectionDescription: string;
  localGuideContentKicker: string;
  localGuideContentTitle: string;
  localGuideContentParagraph1: string;
  localGuideContentParagraph2: string;
  localGuideBlock1Title: string;
  localGuideBlock1Body: string;
  localGuideBlock2Title: string;
  localGuideBlock2Body: string;
  faqSectionKicker: string;
  faqSectionTitle: string;
  faqSectionDescription: string;
  ctaKicker: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaButtonText: string;
  headerButtonText: string;
};

function normalizeGeneratedText(value: string) {
  return value
    .replace(/<\s*br\s*\/?\s*>/gi, "\n")
    .replace(/<\/\s*p\s*>\s*<\s*p(?:\s+[^>]*)?\s*>/gi, "\n\n")
    .replace(/<\/?\s*p(?:\s+[^>]*)?\s*>/gi, "")
    .replace(/<\/?[a-z][^>]*>/gi, "")
    .trim();
}

export function SiteTemplatePage({
  locations,
  trustCards,
  featureStats,
  faqs,
  heroBadgeText,
  heroTitle,
  heroSubtitle,
  heroButtonText,
  heroImage,
  supportImage,
  imageOverlayKicker,
  imageOverlayTitle,
  imageOverlayDescription,
  bookingCardKicker,
  bookingCardDescription,
  bookingCardPill1,
  bookingCardPill2,
  featureSectionKicker,
  featureSectionTitle,
  featureSectionDescription,
  featureSectionButtonText,
  contentSectionKicker,
  contentSectionTitle,
  contentSectionParagraph1,
  contentSectionParagraph2,
  contentSectionParagraph3,
  contentSectionParagraph4,
  infoContentSectionKicker,
  infoContentSectionTitle,
  infoContentBlock1Title,
  infoContentBlock1Body,
  infoContentBlock2Title,
  infoContentBlock2Body,
  infoContentBlock3Title,
  infoContentBlock3Body,
  localGuideSectionKicker,
  localGuideSectionTitle,
  localGuideSectionDescription,
  localGuideContentKicker,
  localGuideContentTitle,
  localGuideContentParagraph1,
  localGuideContentParagraph2,
  localGuideBlock1Title,
  localGuideBlock1Body,
  localGuideBlock2Title,
  localGuideBlock2Body,
  faqSectionKicker,
  faqSectionTitle,
  faqSectionDescription,
  ctaKicker,
  ctaTitle,
  ctaDescription,
  ctaButtonText,
  headerButtonText,
}: SiteTemplatePageProps) {
  const currentYear = new Date().getFullYear();
  const normalizedFeatureSectionDescription = normalizeGeneratedText(featureSectionDescription);
  const featureSectionParagraphs = normalizedFeatureSectionDescription.includes("\n\n")
    ? normalizedFeatureSectionDescription.split("\n\n").map((paragraph) => paragraph.trim()).filter(Boolean)
    : normalizedFeatureSectionDescription
        .split(/(?<=[.!?])\s+/)
        .reduce<string[]>((parts, sentence, index, source) => {
          if (!sentence.trim()) {
            return parts;
          }

          if (parts.length === 0) {
            parts.push(sentence.trim());
            return parts;
          }

          if (parts.length === 1 && index < Math.ceil(source.length / 2)) {
            parts[0] = `${parts[0]} ${sentence.trim()}`.trim();
            return parts;
          }

          if (parts.length === 1) {
            parts.push(sentence.trim());
            return parts;
          }

          parts[1] = `${parts[1]} ${sentence.trim()}`.trim();
          return parts;
        }, [])
        .filter(Boolean);

  return (
    <div className="min-h-screen bg-[#eef5fb] text-slate-950">
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#f7fbff_0%,#e9f3fb_58%,#eef5fb_100%)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.16),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(14,165,233,0.12),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(15,23,42,0.08),transparent_24%)]" />
        <div className="absolute left-[-10%] top-28 h-72 w-72 rounded-full bg-white/60 blur-3xl" />
        <div className="absolute right-[-8%] top-10 h-80 w-80 rounded-full bg-sky-200/40 blur-3xl" />

        <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <SiteLogo asLink />

          <div className="hidden items-center gap-3 md:flex">
            <Button
              asChild
              className="rounded-full bg-[linear-gradient(135deg,#16295f,#2a54d6)] px-6 text-white shadow-[0_16px_40px_-20px_rgba(29,78,216,0.75)] hover:bg-[linear-gradient(135deg,#16295f,#2a54d6)] hover:opacity-95"
            >
              <a href={phoneHref}>{headerButtonText}</a>
            </Button>
          </div>
        </header>

        <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-6 pb-20 pt-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pb-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/85 px-4 py-2 text-sm text-sky-700 shadow-sm shadow-sky-100/70">
              <PhoneCall className="h-4 w-4" />
              {heroBadgeText}
            </div>
            <h1 className="mt-8 text-5xl font-semibold tracking-[-0.06em] text-slate-950 md:text-6xl lg:text-7xl">
              {heroTitle}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 md:text-xl">
              {heroSubtitle}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button
                size="lg"
                asChild
                className="rounded-full bg-[linear-gradient(135deg,#16295f,#2a54d6)] px-8 text-white shadow-[0_18px_44px_-22px_rgba(29,78,216,0.72)] hover:bg-[linear-gradient(135deg,#16295f,#2a54d6)] hover:opacity-95"
              >
                <a href={phoneHref} className="inline-flex items-center gap-2">
                  <PhoneCall className="h-4 w-4" />
                  <span>{heroButtonText}</span>
                </a>
              </Button>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {trustCards.map((item, index) => {
                const Icon = [ShieldCheck, Star, Users][index] ?? ShieldCheck;

                return (
                <div
                  key={item.title}
                  className="relative overflow-hidden rounded-[1.9rem] border border-white/90 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(243,248,253,0.96))] p-6 shadow-[0_26px_70px_-42px_rgba(37,99,235,0.28)] backdrop-blur"
                >
                  <div className="absolute inset-x-6 top-0 h-px bg-[linear-gradient(90deg,rgba(37,99,235,0),rgba(37,99,235,0.45),rgba(37,99,235,0))]" />
                  <div className="inline-flex rounded-[1.15rem] border border-sky-100 bg-[linear-gradient(180deg,#f0f9ff,#dbeafe)] p-3 text-sky-700 shadow-sm">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="mt-6 text-[1.26rem] font-semibold leading-[1.05] tracking-[-0.06em] text-slate-950">
                    {item.title}
                  </div>
                  <div className="mt-4 text-base font-medium leading-6 text-slate-800">
                    {item.stat}
                  </div>
                </div>
                );
              })}
            </div>
          </div>

          <div className="grid gap-5">
            <div className="relative overflow-hidden rounded-[2.5rem] border border-white/70 bg-white/70 p-4 shadow-[0_40px_100px_-45px_rgba(15,23,42,0.28)] backdrop-blur">
              <div className="relative h-[420px] overflow-hidden rounded-[2rem]">
                <Image
                  src={heroImage.src}
                  alt={heroImage.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 560px"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 rounded-[1.5rem] bg-white/88 p-5 text-slate-950 shadow-lg backdrop-blur">
                  <div className="text-xs uppercase tracking-[0.28em] text-sky-700">
                    {imageOverlayKicker}
                  </div>
                  <div className="mt-2 text-xl font-semibold tracking-[-0.03em]">
                    {imageOverlayTitle}
                  </div>
                  <div className="mt-2 text-sm leading-6 text-slate-600">
                    {imageOverlayDescription}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-[1fr_0.9fr]">
              <Card className="rounded-[2rem] border border-sky-300/35 bg-[linear-gradient(155deg,#11265d_0%,#1d47b8_58%,#3b82f6_100%)] p-6 text-white shadow-[0_28px_70px_-36px_rgba(29,78,216,0.6)]">
                <div className="text-xs uppercase tracking-[0.28em] text-sky-100/80">
                  {bookingCardKicker}
                </div>
                <a
                  href={phoneHref}
                  className="mt-3 inline-flex items-center gap-3 text-3xl font-semibold tracking-[-0.04em] text-white hover:text-sky-100"
                >
                  <PhoneCall className="h-6 w-6" />
                  <span>{phoneDisplay}</span>
                </a>
                <div className="mt-3 text-sm leading-7 text-sky-50/88">
                  {bookingCardDescription}
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="rounded-full border border-white/15 bg-white/12 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                    {bookingCardPill1}
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/12 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                    {bookingCardPill2}
                  </span>
                </div>
              </Card>

              <div className="relative overflow-hidden rounded-[2rem] border border-white/80">
                <div className="relative h-full min-h-[220px]">
                  <Image
                    src={supportImage.src}
                    alt={supportImage.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 280px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 to-transparent" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-18">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Card className="rounded-[2.5rem] border-0 bg-[linear-gradient(135deg,#16295f,#2a54d6)] p-10 text-white shadow-[0_32px_90px_-45px_rgba(29,78,216,0.6)]">
            <div className="text-sm font-medium uppercase tracking-[0.28em] text-sky-200">
              {featureSectionKicker}
            </div>
            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.05em] md:text-5xl">
              {featureSectionTitle}
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-8 text-sky-50/82">
              {featureSectionParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            <Button
              asChild
              className="mt-8 rounded-full bg-[linear-gradient(135deg,#16295f,#2a54d6)] px-8 text-white shadow-[0_18px_44px_-22px_rgba(29,78,216,0.72)] hover:bg-[linear-gradient(135deg,#16295f,#2a54d6)] hover:opacity-95"
            >
              <a href={phoneHref} className="inline-flex items-center gap-2">
                <PhoneCall className="h-4 w-4" />
                <span>{`Call Us Now ${phoneDisplay}`}</span>
              </a>
            </Button>
          </Card>

          <div className="grid gap-5 sm:grid-cols-2">
            {featureStats.map((item) => (
              <Card
                key={item.label}
                className="relative overflow-hidden rounded-[2rem] border border-white/90 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(243,248,253,0.96))] p-7 shadow-[0_26px_70px_-42px_rgba(37,99,235,0.22)]"
              >
                <div className="absolute inset-x-7 top-0 h-px bg-[linear-gradient(90deg,rgba(56,189,248,0),rgba(56,189,248,0.55),rgba(56,189,248,0))]" />
                <div className="inline-flex items-center rounded-full border border-sky-100 bg-sky-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-sky-700">
                  {item.badge}
                </div>
                <div className="mt-5 text-5xl font-semibold tracking-[-0.06em] text-slate-950">
                  {item.value}
                </div>
                <div className="mt-4 max-w-[16rem] text-sm leading-7 text-slate-600">
                  {item.label}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-3xl">
            <div className="text-sm font-medium uppercase tracking-[0.28em] text-slate-400">
              {contentSectionKicker}
            </div>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] md:text-5xl">
              {contentSectionTitle}
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              {contentSectionParagraph1}
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="grid gap-6">
              <Card className="rounded-[2.2rem] border border-white/80 bg-white/88 p-8 shadow-[0_24px_60px_-40px_rgba(15,23,42,0.16)]">
                <p className="text-base leading-8 text-slate-600">
                  {contentSectionParagraph2}
                </p>
              </Card>
              <Card className="rounded-[2.2rem] border border-white/80 bg-white/88 p-8 shadow-[0_24px_60px_-40px_rgba(15,23,42,0.16)]">
                <p className="text-base leading-8 text-slate-600">
                  {contentSectionParagraph3}
                </p>
                <p className="mt-4 text-base leading-8 text-slate-600">
                  {contentSectionParagraph4}
                </p>
              </Card>
            </div>

            <div className="grid gap-6">
              <Card className="rounded-[2.2rem] border border-white/80 bg-white/88 p-8 shadow-[0_24px_60px_-40px_rgba(15,23,42,0.16)]">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-sm font-medium uppercase tracking-[0.28em] text-slate-400">
                      {infoContentSectionKicker}
                    </div>
                    <div className="mt-3 text-2xl font-semibold tracking-[-0.03em]">
                      {infoContentSectionTitle}
                    </div>
                  </div>
                  <MapPin className="h-5 w-5 text-sky-600" />
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  {locations.map((location) => (
                    <Link
                      key={location.href}
                      href={location.href}
                      className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700"
                    >
                      {location.label}
                    </Link>
                  ))}
                </div>
              </Card>

              <Card className="rounded-[2.2rem] border border-white/80 bg-white/88 p-8 shadow-[0_24px_60px_-40px_rgba(15,23,42,0.16)]">
                <h3 className="text-xl font-semibold tracking-[-0.03em]">
                  {infoContentBlock1Title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {infoContentBlock1Body}
                </p>
              </Card>

              <Card className="rounded-[2.2rem] border border-white/80 bg-white/88 p-8 shadow-[0_24px_60px_-40px_rgba(15,23,42,0.16)]">
                <h3 className="text-xl font-semibold tracking-[-0.03em]">
                  {infoContentBlock2Title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {infoContentBlock2Body}
                </p>
              </Card>

              <Card className="rounded-[2.2rem] border border-white/80 bg-white/88 p-8 shadow-[0_24px_60px_-40px_rgba(15,23,42,0.16)]">
                <h3 className="text-xl font-semibold tracking-[-0.03em]">
                  {infoContentBlock3Title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {infoContentBlock3Body}
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-3xl">
            <div className="text-sm font-medium uppercase tracking-[0.28em] text-slate-400">
              {localGuideSectionKicker}
            </div>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] md:text-5xl">
              {localGuideSectionTitle}
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              {localGuideSectionDescription}
            </p>
          </div>

          <Card className="max-w-5xl rounded-[2.6rem] border border-white/85 bg-white/92 p-8 shadow-[0_28px_70px_-42px_rgba(15,23,42,0.16)] md:p-10">
            <div className="text-sm font-medium uppercase tracking-[0.28em] text-sky-700">
              {localGuideContentKicker}
            </div>
            <h3 className="mt-4 max-w-4xl text-3xl font-semibold tracking-[-0.04em] text-slate-950 md:text-4xl">
              {localGuideContentTitle}
            </h3>
            <div className="mt-6 space-y-6 text-base leading-8 text-slate-600">
              <p>{localGuideContentParagraph1}</p>
              <p>{localGuideContentParagraph2}</p>
            </div>

            <div className="mt-10 space-y-10 border-t border-slate-200 pt-10">
              <div>
                <h3 className="text-2xl font-semibold tracking-[-0.03em] text-slate-950">
                  {localGuideBlock1Title}
                </h3>
                <p className="mt-4 text-base leading-8 text-slate-600">
                  {localGuideBlock1Body}
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold tracking-[-0.03em] text-slate-950">
                  {localGuideBlock2Title}
                </h3>
                <p className="mt-4 text-base leading-8 text-slate-600">
                  {localGuideBlock2Body}
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <div className="text-sm font-medium uppercase tracking-[0.28em] text-slate-400">
              {faqSectionKicker}
            </div>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] md:text-5xl">
              {faqSectionTitle}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              {faqSectionDescription}
            </p>
          </div>

          <div className="mt-12 rounded-[2.2rem] border border-white/80 bg-white/88 px-6 shadow-[0_24px_60px_-40px_rgba(15,23,42,0.16)]">
            {faqs.map((item, index) => (
              <details
                key={item.question}
                className="group border-b border-slate-100 last:border-b-0"
                open={index === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-left text-lg font-medium text-slate-950">
                  <span>{item.question}</span>
                  <ChevronDown className="h-5 w-5 shrink-0 text-slate-500 transition-transform group-open:rotate-180" />
                </summary>
                <div className="pb-6 text-sm leading-7 text-slate-600">{item.answer}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 pt-6">
        <div className="mx-auto max-w-7xl rounded-[2.6rem] bg-[linear-gradient(135deg,#0f172a,#1d4ed8)] px-8 py-12 text-white shadow-[0_32px_90px_-45px_rgba(29,78,216,0.6)] md:px-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="text-sm font-medium uppercase tracking-[0.28em] text-sky-200">
                {ctaKicker}
              </div>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] md:text-5xl">
                {ctaTitle}
              </h2>
              <p className="mt-5 text-lg leading-8 text-sky-50/82">
                {ctaDescription}
              </p>
            </div>
            <Button
              size="lg"
              asChild
              className="rounded-full bg-white px-8 text-slate-950 hover:bg-slate-100"
            >
              <a href={phoneHref}>{ctaButtonText}</a>
            </Button>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/60 bg-[#eef5fb] px-6 py-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <SiteLogo />
          <div className="text-sm text-slate-500">
            <a href={phoneHref} className="text-slate-950 hover:underline">
              {phoneDisplay}
            </a>
            <div className="mt-2">&copy; {currentYear} {companyName}. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
