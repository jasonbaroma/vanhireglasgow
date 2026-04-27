"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Image from "next/image";
import { companyName, companyTagline } from "@/lib/company";
import { phoneDisplay, phoneHref } from "@/lib/contact";
import {
  BadgePoundSterling,
  CheckCircle2,
  ChevronDown,
  Clock3,
  PhoneCall,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";

export function HomePage() {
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
    <div className="flex min-h-screen flex-col">
      <header className="absolute inset-x-0 top-0 z-10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 text-white">
          <a href="#" className="flex items-center gap-3 text-2xl font-bold tracking-tight">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 shadow-lg shadow-black/10 ring-1 ring-white/20 backdrop-blur">
              <span className="text-lg font-black leading-none text-white">
                {companyName.charAt(0)}
              </span>
            </span>
            <span>{companyName}</span>
          </a>
          <div className="hidden items-center gap-3 md:flex">
            <Button className="bg-white text-blue-700 hover:bg-blue-50" asChild>
              <a href={phoneHref}>Get Started</a>
            </Button>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden pb-20 pt-32 text-white">
        <Image
          src="/images/Scenic Road in the UK.jpg"
          alt="Scenic road in the UK with open countryside views"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-blue-950/65 to-slate-900/45" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(96,165,250,0.2),_transparent_35%)]" />
        <div className="mx-auto max-w-6xl px-6">
          <div className="relative z-10 grid gap-12 lg:grid-cols-[1fr_420px] lg:items-center">
            <div className="max-w-3xl">
              <div className="flex flex-col gap-6">
                <h1 className="text-5xl font-bold tracking-tight">
                  {"{{HERO_TITLE}}"}
                </h1>
                <p className="text-xl text-blue-100">
                  {"{{HERO_SUBTITLE}}"}
                </p>
                <Button
                  size="lg"
                  className="w-fit bg-white text-blue-600 hover:bg-gray-100"
                  asChild
                >
                  <a href={phoneHref}>{"{{HERO_BUTTON_TEXT}}"}</a>
                </Button>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="relative h-80 overflow-hidden rounded-3xl border border-white/15 shadow-2xl shadow-blue-950/30">
                <Image
                  src="/images/a man on the drivers seat.jpg"
                  alt="Smiling driver sitting in a car and giving a thumbs up"
                  fill
                  className="object-cover"
                  sizes="420px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative -mt-12 px-6 pb-12">
        <div className="mx-auto max-w-4xl">
          <Card className="overflow-hidden border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-sky-100 shadow-[0_24px_60px_-24px_rgba(37,99,235,0.45)]">
            <div className="flex flex-col gap-6 p-8 md:p-10 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-3 py-1 text-sm font-medium text-blue-700 backdrop-blur">
                  <PhoneCall className="h-4 w-4" />
                  {"{{BOOKING_BADGE_TEXT}}"}
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-950 md:text-3xl">
                  {"{{BOOKING_SECTION_TITLE}}"}
                </h2>
                <p className="mt-3 text-base leading-7 text-slate-600">
                  {"{{BOOKING_SECTION_DESCRIPTION}}"}
                </p>
                <div className="mt-5 flex flex-wrap gap-3 text-sm text-slate-600">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 shadow-sm">
                    <PhoneCall className="h-4 w-4 text-blue-600" />
                    {"{{BOOKING_FEATURE_1}}"}
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 shadow-sm">
                    <Clock3 className="h-4 w-4 text-blue-600" />
                    {"{{BOOKING_FEATURE_2}}"}
                  </div>
                </div>
              </div>
              <Button
                size="lg"
                className="w-full rounded-full bg-blue-600 px-8 py-6 text-base font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:-translate-y-0.5 hover:bg-blue-700 md:w-auto"
                asChild
              >
                <a href={phoneHref}>{"{{BOOKING_BUTTON_TEXT}}"}: {phoneDisplay}</a>
              </Button>
            </div>
          </Card>
        </div>
      </section>

      <section id="trust" className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold">
              {"{{TRUST_SECTION_TITLE}}"}
            </h2>
            <p className="text-lg text-muted-foreground">
              {"{{TRUST_SECTION_DESCRIPTION}}"}
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                title: "{{TRUST_CARD_1_TITLE}}",
                description: "{{TRUST_CARD_1_DESCRIPTION}}",
                stat: "{{TRUST_CARD_1_STAT}}",
                icon: ShieldCheck,
              },
              {
                title: "{{TRUST_CARD_2_TITLE}}",
                description: "{{TRUST_CARD_2_DESCRIPTION}}",
                stat: "{{TRUST_CARD_2_STAT}}",
                icon: Star,
              },
              {
                title: "{{TRUST_CARD_3_TITLE}}",
                description: "{{TRUST_CARD_3_DESCRIPTION}}",
                stat: "{{TRUST_CARD_3_STAT}}",
                icon: Users,
              },
            ].map((item) => (
              <Card
                key={item.title}
                className="border border-slate-100 bg-white p-8 shadow-[0_20px_45px_-25px_rgba(15,23,42,0.22)]"
              >
                <div className="mb-6 inline-flex rounded-2xl bg-blue-100 p-4 text-blue-700">
                  <item.icon className="h-7 w-7" />
                </div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">
                  {"{{TRUST_CARD_LABEL}}"}
                </p>
                <h3 className="mb-3 text-2xl font-bold text-slate-950">
                  {item.title}
                </h3>
                <p className="mb-5 text-base leading-7 text-slate-600">
                  {item.description}
                </p>
                <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700">
                  {item.stat}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 px-6 py-20 text-white">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-blue-300">
              {"{{FEATURE_SECTION_KICKER}}"}
            </p>
            <h2 className="max-w-2xl text-4xl font-bold tracking-tight md:text-5xl">
              {"{{FEATURE_SECTION_TITLE}}"}
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              {"{{FEATURE_SECTION_DESCRIPTION}}"}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button
                size="lg"
                className="bg-blue-600 text-white hover:bg-blue-500"
                asChild
              >
                <a href={phoneHref}>{"{{FEATURE_SECTION_BUTTON_TEXT}}"} {phoneDisplay}</a>
              </Button>
              <div className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm text-slate-200">
                {"{{FEATURE_SECTION_BADGE}}"}
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                value: "{{FEATURE_STAT_1_VALUE}}",
                label: "{{FEATURE_STAT_1_LABEL}}",
              },
              {
                value: "{{FEATURE_STAT_2_VALUE}}",
                label: "{{FEATURE_STAT_2_LABEL}}",
              },
              {
                value: "{{FEATURE_STAT_3_VALUE}}",
                label: "{{FEATURE_STAT_3_LABEL}}",
              },
              {
                value: "{{FEATURE_STAT_4_VALUE}}",
                label: "{{FEATURE_STAT_4_LABEL}}",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur"
              >
                <p className="text-3xl font-bold text-white">{item.value}</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-blue-700">
            {"{{CONTENT_SECTION_KICKER}}"}
          </p>
          <h2 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-slate-950 md:text-5xl">
            {"{{CONTENT_SECTION_TITLE}}"}
          </h2>
          <div className="mx-auto mt-8 max-w-3xl space-y-6 text-lg leading-8 text-slate-600">
            <p>{"{{CONTENT_SECTION_PARAGRAPH_1}}"}</p>
            <p>{"{{CONTENT_SECTION_PARAGRAPH_2}}"}</p>
            <p>{"{{CONTENT_SECTION_PARAGRAPH_3}}"}</p>
            <p>{"{{CONTENT_SECTION_PARAGRAPH_4}}"}</p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              {[
                "Location1",
                "Location2",
                "Location3",
                "Location4",
                "Location5",
                "Location6",
              ].map((city) => (
                <div
                  key={city}
                  className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700"
                >
                  {city}
                </div>
              ))}
            </div>
            <div className="pt-4">
              <h2 className="text-3xl font-bold tracking-tight text-slate-950">
                {"{{INFO_CONTENT_SECTION_TITLE}}"}
              </h2>
              <p className="mt-4">
                {"{{INFO_CONTENT_SECTION_INTRO}}"}
              </p>
              <div className="mt-6 space-y-6">
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight text-slate-950">
                    {"{{INFO_CONTENT_BLOCK_1_TITLE}}"}
                  </h3>
                  <p className="mt-2">{"{{INFO_CONTENT_BLOCK_1_BODY}}"}</p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight text-slate-950">
                    {"{{INFO_CONTENT_BLOCK_2_TITLE}}"}
                  </h3>
                  <p className="mt-2">{"{{INFO_CONTENT_BLOCK_2_BODY}}"}</p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight text-slate-950">
                    {"{{INFO_CONTENT_BLOCK_3_TITLE}}"}
                  </h3>
                  <p className="mt-2">{"{{INFO_CONTENT_BLOCK_3_BODY}}"}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="benefits"
        className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white px-6 py-20"
      >
        <div className="absolute inset-x-0 top-0 h-40 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.16),_transparent_60%)]" />
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-blue-700">
              {"{{BENEFITS_SECTION_KICKER}}"}
            </p>
            <h2 className="text-4xl font-bold tracking-tight text-slate-950 md:text-5xl">
              {"{{BENEFITS_SECTION_TITLE}}"}
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              {"{{BENEFITS_SECTION_DESCRIPTION}}"}
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                icon: BadgePoundSterling,
                title: "{{BENEFIT_1_TITLE}}",
                description: "{{BENEFIT_1_DESCRIPTION}}",
                detail: "{{BENEFIT_1_DETAIL}}",
              },
              {
                icon: Clock3,
                title: "{{BENEFIT_2_TITLE}}",
                description: "{{BENEFIT_2_DESCRIPTION}}",
                detail: "{{BENEFIT_2_DETAIL}}",
              },
              {
                icon: CheckCircle2,
                title: "{{BENEFIT_3_TITLE}}",
                description: "{{BENEFIT_3_DESCRIPTION}}",
                detail: "{{BENEFIT_3_DETAIL}}",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="group rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-[0_20px_50px_-30px_rgba(15,23,42,0.28)] transition hover:-translate-y-1 hover:shadow-[0_28px_60px_-30px_rgba(37,99,235,0.35)]"
              >
                <div className="mb-6 inline-flex rounded-2xl bg-blue-100 p-4 text-blue-700 transition group-hover:bg-blue-600 group-hover:text-white">
                  <item.icon className="h-7 w-7" />
                </div>
                <h3 className="mb-3 text-2xl font-bold text-slate-950">
                  {item.title}
                </h3>
                <p className="text-base leading-7 text-slate-600">
                  {item.description}
                </p>
                <div className="mt-6 inline-flex rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
                  {item.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-blue-700">
              {"{{FAQ_SECTION_KICKER}}"}
            </p>
            <h2 className="text-4xl font-bold tracking-tight text-slate-950 md:text-5xl">
              {"{{FAQ_SECTION_TITLE}}"}
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              {"{{FAQ_SECTION_DESCRIPTION}}"}
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-50 px-6 shadow-sm">
            {faqs.map((item, index) => (
              <details
                key={item.question}
                className="group border-b border-slate-200 last:border-b-0"
                open={index === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-left text-lg font-semibold text-slate-950">
                  <span>{item.question}</span>
                  <ChevronDown className="h-5 w-5 shrink-0 text-slate-500 transition-transform group-open:rotate-180" />
                </summary>
                <div className="pb-6 text-base leading-7 text-slate-600">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-blue-600 px-6 py-16 text-center text-white">
        <div className="mx-auto max-w-2xl">
          <h2 className="mb-4 text-4xl font-bold">{"{{CTA_TITLE}}"}</h2>
          <p className="mb-8 text-lg text-blue-100">
            {"{{CTA_DESCRIPTION}}"}
          </p>
          <Button
            size="lg"
            className="bg-white text-blue-600 hover:bg-gray-100"
            asChild
          >
            <a href={phoneHref}>{"{{CTA_BUTTON_TEXT}}"}</a>
          </Button>
        </div>
      </section>

      <footer
        id="contact"
        className="border-t bg-gray-900 px-6 py-12 text-gray-400"
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 shadow-lg shadow-black/10 ring-1 ring-white/10">
              <span className="text-lg font-black leading-none text-white">
                {companyName.charAt(0)}
              </span>
            </span>
            <h4 className="text-2xl font-bold text-white">{companyName}</h4>
          </div>
          <p className="mt-4 max-w-md text-sm">{companyTagline}</p>
          <div className="mt-8 border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2024 {companyName}. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
