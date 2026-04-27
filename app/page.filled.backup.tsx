"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { companyName, companyTagline } from "@/lib/company";
import { phoneDisplay, phoneHref } from "@/lib/contact";
import Image from "next/image";
import Link from "next/link";
import {
  BadgePoundSterling,
  CheckCircle2,
  ChevronDown,
  Clock3,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";

const locations = [
  { label: "Bristol", href: "/location1" },
  { label: "Bath", href: "/location2" },
  { label: "Swindon", href: "/location3" },
  { label: "Gloucester", href: "/location4" },
  { label: "Cheltenham", href: "/location5" },
  { label: "Newport", href: "/location6" },
];

const trustCards = [
  {
    title: "Insured fleet",
    description: "Late-model vehicles maintained on strict service schedules and checked before every handover.",
    stat: "98% vehicle availability",
    icon: ShieldCheck,
  },
  {
    title: "Local service",
    description: "A friendly team that helps you choose the right vehicle, explain mileage, and get on the road quickly.",
    stat: "4.9/5 average rating",
    icon: Star,
  },
  {
    title: "Regular hirers",
    description: "Used by contractors, growing families, students, and businesses that need dependable short-term transport.",
    stat: "2,400+ bookings last year",
    icon: Users,
  },
];

const featureStats = [
  {
    badge: "Urgent hire",
    value: "Same day",
    label: "Last-minute bookings handled quickly when vehicles are available",
  },
  {
    badge: "Booking terms",
    value: "Flexible hire",
    label: "Choose daily, weekend, or weekly plans to match the job",
  },
  {
    badge: "Customer care",
    value: "Local support",
    label: "Helpful guidance before pickup, during hire, and at return",
  },
  {
    badge: "Fleet range",
    value: "Wide choice",
    label: "Cars, vans, and people carriers for personal and business use",
  },
];

const benefits = [
  {
    icon: BadgePoundSterling,
    title: "Clear pricing",
    description: "Straightforward rates, simple deposits, and no confusing upsells when you arrive at the desk.",
    detail: "Daily, weekend, and weekly options",
  },
  {
    icon: Clock3,
    title: "Fast turnaround",
    description: "Ideal for urgent moves, replacement transport, and last-minute business needs when timing matters.",
    detail: "Quick collection and return process",
  },
  {
    icon: CheckCircle2,
    title: "Easy to book",
    description: "Call the team, confirm your dates, and collect a vehicle that fits your trip without a long checkout flow.",
    detail: "Helpful support from first enquiry to return",
  },
];

export default function Home() {
  const currentYear = new Date().getFullYear();
  const faqs = [
    {
      question: "What do I need to hire a vehicle?",
      answer:
        "Most hires require a full driving licence, proof of address, and a payment card for the security deposit. Requirements can vary depending on the vehicle type and driver age, so our team confirms everything before collection.",
    },
    {
      question: "Can I book a van or car for the same day?",
      answer:
        "Yes, same-day hire is often available when vehicles are in the yard and paperwork can be completed in time. Calling directly is the quickest way to check live availability and reserve the right option.",
    },
    {
      question: "Do your rates include mileage and insurance?",
      answer:
        "Our sample layout assumes standard cover and a mileage allowance are included in many bookings, with clear add-ons explained upfront if you need extra mileage or specialist cover.",
    },
    {
      question: "Which areas do you cover?",
      answer:
        "This demo homepage shows coverage across Bristol and surrounding towns, but the layout works equally well for any regional network of branches or delivery areas.",
    },
    {
      question: "Can businesses open a trade account?",
      answer:
        "Yes. Many repeat customers prefer account-based booking for staff travel, temporary vans, and project-based transport. The page layout supports promoting those trade services clearly.",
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
                private hire made easy
              </div>
            </div>
          </Link>

          <div className="hidden items-center gap-3 md:flex">
            <Button
              asChild
              className="rounded-full bg-[linear-gradient(135deg,#16295f,#2a54d6)] px-6 text-white shadow-[0_16px_40px_-20px_rgba(29,78,216,0.75)] hover:bg-[linear-gradient(135deg,#16295f,#2a54d6)] hover:opacity-95"
            >
              <a href={phoneHref}>Book by phone</a>
            </Button>
          </div>
        </header>

        <div className="relative z-10 mx-auto grid max-w-7xl gap-12 px-6 pb-20 pt-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:pb-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/85 px-4 py-2 text-sm text-sky-700 shadow-sm shadow-sky-100/70">
              <PhoneCall className="h-4 w-4" />
              Fast quotes. Friendly support. Local collection.
            </div>
            <h1 className="mt-8 text-5xl font-semibold tracking-[-0.06em] text-slate-950 md:text-6xl lg:text-7xl">
              Vehicle hire that feels simple from the first call.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 md:text-xl">
              Compare vans, cars, and people carriers for work, moving day, and weekend trips. This sample version shows how the homepage reads once real content replaces the template placeholders.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button
                size="lg"
                asChild
                className="rounded-full bg-[linear-gradient(135deg,#16295f,#2a54d6)] px-8 text-white shadow-[0_18px_44px_-22px_rgba(29,78,216,0.72)] hover:bg-[linear-gradient(135deg,#16295f,#2a54d6)] hover:opacity-95"
              >
                <a href={phoneHref} className="inline-flex items-center gap-2">
                  <PhoneCall className="h-4 w-4" />
                  <span>Call Us Now</span>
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
                  src="/images/Scenic Road in the UK.jpg"
                  alt="Scenic road in the UK with open countryside views"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 560px"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 rounded-[1.5rem] bg-white/88 p-5 text-slate-950 shadow-lg backdrop-blur">
                  <div className="text-xs uppercase tracking-[0.28em] text-sky-700">
                    Popular with movers and business hires
                  </div>
                  <div className="mt-2 text-xl font-semibold tracking-[-0.03em]">
                    Clean, modern vehicles with flexible hire terms
                  </div>
                  <div className="mt-2 text-sm leading-6 text-slate-600">
                    Designed to highlight your most convincing promise in a compact space.
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-[1fr_0.9fr]">
              <Card className="rounded-[2rem] border border-white/80 bg-white/85 p-6 shadow-[0_24px_60px_-38px_rgba(15,23,42,0.2)]">
                <div className="text-xs uppercase tracking-[0.28em] text-slate-400">
                  direct booking line
                </div>
                <div className="mt-3 text-3xl font-semibold tracking-[-0.04em]">{phoneDisplay}</div>
                <div className="mt-3 text-sm leading-7 text-slate-600">
                  Call for a quick quote, confirm your dates, and collect a vehicle that suits the job. This section is ideal for your strongest conversion message.
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                    No long booking forms
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                    Helpful pickup guidance
                  </span>
                </div>
              </Card>

              <div className="relative overflow-hidden rounded-[2rem] border border-white/80">
                <div className="relative h-full min-h-[220px]">
                  <Image
                    src="/images/a man on the drivers seat.jpg"
                    alt="Smiling driver sitting in a car and giving a thumbs up"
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
              Why drivers choose us
            </div>
            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.05em] md:text-5xl">
              A smoother way to arrange local vehicle hire
            </h2>
            <p className="mt-6 text-lg leading-8 text-sky-50/82">
              Use this area to explain how your service works, what makes your fleet stand out, and why customers trust your team with urgent or important trips.
            </p>
            <Button
              asChild
              className="mt-8 rounded-full bg-[linear-gradient(135deg,#16295f,#2a54d6)] px-8 text-white shadow-[0_18px_44px_-22px_rgba(29,78,216,0.72)] hover:bg-[linear-gradient(135deg,#16295f,#2a54d6)] hover:opacity-95"
            >
              <a href={phoneHref}>Speak to the hire desk {phoneDisplay}</a>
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
              Local vehicle hire
            </div>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] md:text-5xl">
              Built for everyday hires, business travel, and last-minute plans
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              This content is written as realistic demo copy so you can judge spacing, pacing, and section hierarchy instead of placeholder tokens.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="grid gap-6">
              <Card className="rounded-[2.2rem] border border-white/80 bg-white/88 p-8 shadow-[0_24px_60px_-40px_rgba(15,23,42,0.16)]">
                <p className="text-base leading-8 text-slate-600">
                  Whether a customer needs a van for moving house, a short-term replacement car, or extra transport for a busy week, the homepage should quickly reassure them that the process is easy and the fleet is dependable.
                </p>
              </Card>
              <Card className="rounded-[2.2rem] border border-white/80 bg-white/88 p-8 shadow-[0_24px_60px_-40px_rgba(15,23,42,0.16)]">
                <p className="text-base leading-8 text-slate-600">
                  A strong homepage usually balances trust signals, service detail, and a clear route to booking. This version gives each of those jobs more room so the layout feels complete.
                </p>
                <p className="mt-4 text-base leading-8 text-slate-600">
                  It also shows how your copy can stay local and practical without becoming repetitive. Once you approve the structure, we can tailor every section to your actual locations, fleet, and offers.
                </p>
              </Card>
            </div>

            <Card className="rounded-[2.2rem] border border-white/80 bg-white/88 p-8 shadow-[0_24px_60px_-40px_rgba(15,23,42,0.16)]">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-medium uppercase tracking-[0.28em] text-slate-400">
                    Coverage and service areas
                  </div>
                  <div className="mt-3 text-2xl font-semibold tracking-[-0.03em]">
                    Show customers where you operate and reassure them that help is nearby.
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
                    Flexible hire periods
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    Offer day hire, weekend rates, and weekly plans so customers can match the booking to the trip instead of overpaying for time they do not need.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold tracking-[-0.03em]">
                    Straightforward collection
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    Keep collection simple with clear ID checks, vehicle handover notes, and support if a customer has not hired with you before.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold tracking-[-0.03em]">
                    Support that feels personal
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    Local businesses often win on service. This area works well for highlighting your team, local knowledge, and willingness to help with unusual bookings.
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
              Local highlights
            </div>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] md:text-5xl">
              Explore more of the area once you are on the road
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              This section works well for location-led content such as tourist attractions, day-trip ideas, local landmarks, or nearby places customers might want to visit during their hire.
            </p>
          </div>

          <div className="max-w-5xl space-y-10">
            <div>
              <div className="text-sm font-medium uppercase tracking-[0.28em] text-sky-700">
                Visitor guide
              </div>
              <h3 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-slate-950 md:text-4xl">
                Tourist attractions and easy day trips
              </h3>
              <div className="mt-6 space-y-5 text-base leading-8 text-slate-600">
                <p>
                  If your customers often hire for weekends away, family visits, or exploring the region, this content block can highlight the places that make the area worth the trip.
                </p>
                <p>
                  It also gives your homepage more depth by combining booking intent with genuinely useful local information, which can make the page feel more established and location-aware.
                </p>
              </div>
            </div>

            <div className="space-y-8 border-t border-slate-200 pt-8">
              <div>
                <h3 className="text-2xl font-semibold tracking-[-0.03em] text-slate-950">
                  Historic city centres and waterfront walks
                </h3>
                <p className="mt-4 text-base leading-8 text-slate-600">
                  Use a section like this to describe popular places customers can reach easily by car or van, whether that is a city centre for shopping and dining, a marina for a slow afternoon, or a scenic route for a weekend drive.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold tracking-[-0.03em] text-slate-950">
                  Family attractions, parks, and countryside stops
                </h3>
                <p className="mt-4 text-base leading-8 text-slate-600">
                  This can be tailored to nearby attractions such as museums, country parks, heritage railways, gardens, zoo visits, or coastal spots. It is a useful way to make the page feel more local while still supporting booking-focused content.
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
              Common questions
            </div>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] md:text-5xl">
              Answers customers often look for before they book
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              A well-written FAQ helps reduce hesitation and gives the lower half of the page useful detail without breaking the overall flow.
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
                ready to book
              </div>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] md:text-5xl">
                Ready to turn this into your final homepage?
              </h2>
              <p className="mt-5 text-lg leading-8 text-sky-50/82">
                If this structure feels right, the next step is replacing the sample copy with your real service areas, booking rules, and offers.
              </p>
            </div>
            <Button
              size="lg"
              asChild
              className="rounded-full bg-white px-8 text-slate-950 hover:bg-slate-100"
            >
              <a href={phoneHref}>Request a tailored version</a>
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
