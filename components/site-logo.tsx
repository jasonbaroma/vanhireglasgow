"use client";

import { companyName, companyTagline, mainLocationName } from "@/lib/company";
import { getBrandInitials } from "@/lib/brand-mark";
import Link from "next/link";

type SiteLogoProps = {
  asLink?: boolean;
};

export function SiteLogo({ asLink = false }: SiteLogoProps) {
  const letters = getBrandInitials(mainLocationName || companyName);
  const content = (
    <>
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(145deg,#11265d,#2a54d6)] text-lg font-black italic tracking-[0.08em] text-white shadow-[0_14px_32px_-16px_rgba(29,78,216,0.7)] [font-family:Georgia,'Times_New_Roman',serif]">
        {letters}
      </span>
      <div>
        <div className="text-lg font-semibold tracking-[-0.02em] text-slate-950">
          {companyName}
        </div>
        <div className="text-xs uppercase tracking-[0.3em] text-slate-500">
          {companyTagline}
        </div>
      </div>
    </>
  );

  if (asLink) {
    return (
      <Link href="/" className="flex items-center gap-3">
        {content}
      </Link>
    );
  }

  return <div className="flex items-center gap-3">{content}</div>;
}
