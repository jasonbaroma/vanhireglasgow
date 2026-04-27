"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { companyName, companyTagline } from "@/lib/company";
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

const locations = [
  { label: "{{LOCATION_1_NAME}}", href: "/location1" },
  { label: "{{LOCATION_2_NAME}}", href: "/location2" },
  { label: "{{LOCATION_3_NAME}}", href: "/location3" },
  { label: "{{LOCATION_4_NAME}}", href: "/location4" },
  { label: "{{LOCATION_5_NAME}}", href: "/location5" },
  { label: "{{LOCATION_6_NAME}}", href: "/location6" },
];

const trustCards = [
  {
    title: "{{TRUST_CARD_1_TITLE}}",
    stat: "{{TRUST_CARD_1_STAT}}",
    icon: ShieldCheck,
  },
  {
    title: "{{TRUST_CARD_2_TITLE}}",
    stat: "{{TRUST_CARD_2_STAT}}",
    icon: Star,
  },
  {
    title: "{{TRUST_CARD_3_TITLE}}",
    stat: "{{TRUST_CARD_3_STAT}}",
    icon: Users,
  },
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

export default function Home() {
  const currentYear = new Date().getFullYear();
  const faqs = [
    {
      question: "{{FAQ_1_QUESTION}}",
      answer: "{{FAQ_1_ANSWER}}",
    },
    {
      question: "{{FAQ_2_QUESTION}}",
      answer: "{{FAQ_2_ANSWER}}",
    },
    {
      question: "{{FAQ_3_QUESTION}}",
      answer: "{{FAQ_3_ANSWER}}",
    },
    {
      question: "{{FAQ_4_QUESTION}}",
      answer: "{{FAQ_4_ANSWER}}",
    },
    {
      question: "{{FAQ_5_QUESTION}}",
      answer: "{{FAQ_5_ANSWER}}",
    },
  ];

  return (
    <div className="min-h-screen bg-[#eef5fb] text-slate-950">
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#f7fbff_0%,#e9f3fb_58%,#eef5fb_100%)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.16),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(14,165,233,0.12),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(15,23,42,0.08),transparent_24%)]" />
        <div className="absolute left-[-10%] top-28 h-72 w-72 rounded-full bg-white/60 blur-3xl" />
        <div className="absolute right-[-8%] top-10 h-80 w-80 rounded-full bg-sky-200/40 blur-3xl" />

        <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-lg font-black text-white shadow-lg shadow-slate-950/10">
              {companyName.charAt(0)}
            </span>
            <div>
              <div className="text-lg font-semibold tracking-[-0.02em]">{companyName}</div>
              <div className="text-xs uppercase tracking-[0.3em] text-slate-500">
                {companyTagline}
              </div>
            </div>
          </Link>

          <div className="hidden items-center gap-3 md:flex">
            <Button
              asChild
              className="rounded-full bg-[linear-gradient(135deg,#16295f,#2a54d6)] px-6 text-white shadow-[0_16px_40px_-20px_rgba(29,78,216,0.75)] hover:bg-[linear-gradient(135deg,#16295f,#2a54d6)] hover:opacity-95"
            >
              <a href={phoneHref}>{"{{HEADER_BUTTON_TEXT}}"}</a>
            </Button>
          </div>
        </header>

        <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-6 pb-20 pt-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pb-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/85 px-4 py-2 text-sm text-sky-700 shadow-sm shadow-sky-100/70">
              <PhoneCall className="h-4 w-4" />
              {"{{HERO_BADGE_TEXT}}"}
            </div>
            <h1 className="mt-8 text-5xl font-semibold tracking-[-0.06em] text-slate-950 md:text-6xl lg:text-7xl">
              {"{{HERO_TITLE}}"}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 md:text-xl">
              {"{{HERO_SUBTITLE}}"}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button
                size="lg"
                asChild
                className="rounded-full bg-[linear-gradient(135deg,#16295f,#2a54d6)] px-8 text-white shadow-[0_18px_44px_-22px_rgba(29,78,216,0.72)] hover:bg-[linear-gradient(135deg,#16295f,#2a54d6)] hover:opacity-95"
              >
                <a href={phoneHref} className="inline-flex items-center gap-2">
                  <PhoneCall className="h-4 w-4" />
                  <span>{"{{HERO_BUTTON_TEXT}}"}</span>
                </a>
              </Button>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {trustCards.map((item) => (
                <div
                  key={item.title}
                  className="relative overflow-hidden rounded-[1.9rem] border border-white/90 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(243,248,253,0.96))] p-6 shadow-[0_26px_70px_-42px_rgba(37,99,235,0.28)] backdrop-blur"
                >
                  <div className="absolute inset-x-6 top-0 h-px bg-[linear-gradient(90deg,rgba(37,99,235,0),rgba(37,99,235,0.45),rgba(37,99,235,0))]" />
                  <div className="inline-flex rounded-[1.15rem] border border-sky-100 bg-[linear-gradient(180deg,#f0f9ff,#dbeafe)] p-3 text-sky-700 shadow-sm">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div className="mt-6 text-[2.1rem] font-semibold leading-[1.05] tracking-[-0.06em] text-slate-950">
                    {item.title}
                  </div>
                  <div className="mt-4 text-base font-medium leading-6 text-slate-800">
                    {item.stat}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-5">
            <div className="relative overflow-hidden rounded-[2.5rem] border border-white/70 bg-white/70 p-4 shadow-[0_40px_100px_-45px_rgba(15,23,42,0.28)] backdrop-blur">
              <div className="relative h-[420px] overflow-hidden rounded-[2rem]">
                <Image
                  src="/images/image1.jpeg"
                  alt="{{IMAGE_1_ALT}}"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 560px"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 rounded-[1.5rem] bg-white/88 p-5 text-slate-950 shadow-lg backdrop-blur">
                  <div className="text-xs uppercase tracking-[0.28em] text-sky-700">
                    {"{{IMAGE_OVERLAY_KICKER}}"}
                  </div>
                  <div className="mt-2 text-xl font-semibold tracking-[-0.03em]">
                    {"{{IMAGE_OVERLAY_TITLE}}"}
                  </div>
                  <div className="mt-2 text-sm leading-6 text-slate-600">
                    {"{{IMAGE_OVERLAY_DESCRIPTION}}"}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-[1fr_0.9fr]">
              <Card className="rounded-[2rem] border border-white/80 bg-white/85 p-6 shadow-[0_24px_60px_-38px_rgba(15,23,42,0.2)]">
                <div className="text-xs uppercase tracking-[0.28em] text-slate-400">
                  {"{{BOOKING_CARD_KICKER}}"}
                </div>
                <div className="mt-3 text-3xl font-semibold tracking-[-0.04em]">{phoneDisplay}</div>
                <div className="mt-3 text-sm leading-7 text-slate-600">
                  {"{{BOOKING_CARD_DESCRIPTION}}"}
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                    {"{{BOOKING_CARD_PILL_1}}"}
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                    {"{{BOOKING_CARD_PILL_2}}"}
                  </span>
                </div>
              </Card>

              <div className="relative overflow-hidden rounded-[2rem] border border-white/80">
                <div className="relative h-full min-h-[220px]">
                  <Image
                    src="/images/image2.jpeg"
                    alt="{{IMAGE_2_ALT}}"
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
              {"{{FEATURE_SECTION_KICKER}}"}
            </div>
            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.05em] md:text-5xl">
              {"{{FEATURE_SECTION_TITLE}}"}
            </h2>
            <p className="mt-6 text-lg leading-8 text-sky-50/82">
              {"{{FEATURE_SECTION_DESCRIPTION}}"}
            </p>
            <Button
              asChild
              className="mt-8 rounded-full bg-[linear-gradient(135deg,#16295f,#2a54d6)] px-8 text-white shadow-[0_18px_44px_-22px_rgba(29,78,216,0.72)] hover:bg-[linear-gradient(135deg,#16295f,#2a54d6)] hover:opacity-95"
            >
              <a href={phoneHref}>{"{{FEATURE_SECTION_BUTTON_TEXT}}"} {phoneDisplay}</a>
            </Button>
          </Card>

          <div className="grid gap-5 sm:grid-cols-2">
            {featureStats.map((item, index) => (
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
              {"{{CONTENT_SECTION_KICKER}}"}
            </div>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] md:text-5xl">
              {"{{CONTENT_SECTION_TITLE}}"}
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              {"{{CONTENT_SECTION_PARAGRAPH_1}}"}
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="grid gap-6">
              <Card className="rounded-[2.2rem] border border-white/80 bg-white/88 p-8 shadow-[0_24px_60px_-40px_rgba(15,23,42,0.16)]">
                <p className="text-base leading-8 text-slate-600">
                  {"{{CONTENT_SECTION_PARAGRAPH_2}}"}
                </p>
              </Card>
              <Card className="rounded-[2.2rem] border border-white/80 bg-white/88 p-8 shadow-[0_24px_60px_-40px_rgba(15,23,42,0.16)]">
                <p className="text-base leading-8 text-slate-600">
                  {"{{CONTENT_SECTION_PARAGRAPH_3}}"}
                </p>
                <p className="mt-4 text-base leading-8 text-slate-600">
                  {"{{CONTENT_SECTION_PARAGRAPH_4}}"}
                </p>
              </Card>
            </div>

            <Card className="rounded-[2.2rem] border border-white/80 bg-white/88 p-8 shadow-[0_24px_60px_-40px_rgba(15,23,42,0.16)]">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-medium uppercase tracking-[0.28em] text-slate-400">
                    {"{{INFO_CONTENT_SECTION_KICKER}}"}
                  </div>
                  <div className="mt-3 text-2xl font-semibold tracking-[-0.03em]">
                    {"{{INFO_CONTENT_SECTION_TITLE}}"}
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

              <div className="mt-8 space-y-6">
                <div>
                  <h3 className="text-xl font-semibold tracking-[-0.03em]">
                    {"{{INFO_CONTENT_BLOCK_1_TITLE}}"}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {"{{INFO_CONTENT_BLOCK_1_BODY}}"}
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold tracking-[-0.03em]">
                    {"{{INFO_CONTENT_BLOCK_2_TITLE}}"}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {"{{INFO_CONTENT_BLOCK_2_BODY}}"}
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold tracking-[-0.03em]">
                    {"{{INFO_CONTENT_BLOCK_3_TITLE}}"}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {"{{INFO_CONTENT_BLOCK_3_BODY}}"}
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-3xl">
            <div className="text-sm font-medium uppercase tracking-[0.28em] text-slate-400">
              {"{{LOCAL_GUIDE_SECTION_KICKER}}"}
            </div>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] md:text-5xl">
              {"{{LOCAL_GUIDE_SECTION_TITLE}}"}
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              {"{{LOCAL_GUIDE_SECTION_DESCRIPTION}}"}
            </p>
          </div>

          <div className="max-w-5xl space-y-10">
            <div>
              <div className="text-sm font-medium uppercase tracking-[0.28em] text-sky-700">
                {"{{LOCAL_GUIDE_CONTENT_KICKER}}"}
              </div>
              <h3 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-slate-950 md:text-4xl">
                {"{{LOCAL_GUIDE_CONTENT_TITLE}}"}
              </h3>
              <div className="mt-6 space-y-5 text-base leading-8 text-slate-600">
                <p>
                  {"{{LOCAL_GUIDE_CONTENT_PARAGRAPH_1}}"}
                </p>
                <p>
                  {"{{LOCAL_GUIDE_CONTENT_PARAGRAPH_2}}"}
                </p>
              </div>
            </div>

            <div className="space-y-8 border-t border-slate-200 pt-8">
              <div>
                <h3 className="text-2xl font-semibold tracking-[-0.03em] text-slate-950">
                  {"{{LOCAL_GUIDE_BLOCK_1_TITLE}}"}
                </h3>
                <p className="mt-4 text-base leading-8 text-slate-600">
                  {"{{LOCAL_GUIDE_BLOCK_1_BODY}}"}
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold tracking-[-0.03em] text-slate-950">
                  {"{{LOCAL_GUIDE_BLOCK_2_TITLE}}"}
                </h3>
                <p className="mt-4 text-base leading-8 text-slate-600">
                  {"{{LOCAL_GUIDE_BLOCK_2_BODY}}"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <div className="text-sm font-medium uppercase tracking-[0.28em] text-slate-400">
              {"{{FAQ_SECTION_KICKER}}"}
            </div>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] md:text-5xl">
              {"{{FAQ_SECTION_TITLE}}"}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              {"{{FAQ_SECTION_DESCRIPTION}}"}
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
                {"{{CTA_KICKER}}"}
              </div>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] md:text-5xl">
                {"{{CTA_TITLE}}"}
              </h2>
              <p className="mt-5 text-lg leading-8 text-sky-50/82">
                {"{{CTA_DESCRIPTION}}"}
              </p>
            </div>
            <Button
              size="lg"
              asChild
              className="rounded-full bg-white px-8 text-slate-950 hover:bg-slate-100"
            >
              <a href={phoneHref}>{"{{CTA_BUTTON_TEXT}}"}</a>
            </Button>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/60 bg-[#eef5fb] px-6 py-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-lg font-black text-white">
              {companyName.charAt(0)}
            </span>
            <div>
              <div className="text-lg font-semibold tracking-[-0.02em] text-slate-950">
                {companyName}
              </div>
              <div className="text-sm text-slate-500">{companyTagline}</div>
            </div>
          </div>
          <div className="text-sm text-slate-500">
            <div className="text-slate-950">{phoneDisplay}</div>
            <div className="mt-2">&copy; {currentYear} {companyName}. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
