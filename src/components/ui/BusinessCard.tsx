import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowButton } from "./ArrowButton";
import { BusinessArea } from "@/types/content";
import { getLocalePath, SupportedLocale } from "@/lib/i18n";
import { getLocalizedMedicalAreaBySlug } from "@/data/medical-areas";
import { getAreaStatusBadge } from "@/components/ui/PlanningNoticeBanner";

interface BusinessCardProps {
  area: BusinessArea;
  priority?: boolean;
  currentLocale?: SupportedLocale;
}

export function BusinessCard({ area, priority = false, currentLocale = "de" }: BusinessCardProps) {
  const localizedArea = getLocalizedMedicalAreaBySlug(area.slug, currentLocale);
  const displayTitle = localizedArea?.title || area.title;
  const statusBadge = getAreaStatusBadge(area.slug, currentLocale);


  return (
    <Link
      href={getLocalePath(currentLocale, `areas/${area.slug}`)}
      className="group flex flex-col bg-white rounded-xl overflow-hidden border border-forest-900/10 shadow-[0_2px_12px_rgba(0,0,0,0.06)] transition-all duration-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)] hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
    >
      {/* Card Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-forest-950/10">
        <Image
          src={area.image}
          alt={displayTitle}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={priority}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-60" />
        {statusBadge && (
          <span
            className={`absolute top-2.5 left-2.5 z-10 inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm shadow-xs ${
              statusBadge.isMixed
                ? "bg-[#18261C]/90 text-[#ECCF96] border border-[#C5A56A]/50"
                : "bg-[#FAF8F3]/95 text-[#18261C] border border-[#C5A56A]/60"
            }`}
          >
            {statusBadge.label}
          </span>
        )}
      </div>

      {/* Card Footer / Content */}
      <div className="p-4 sm:p-5 flex items-center justify-between gap-3 bg-[#F8F5EE] border-t border-forest-900/5">
        <h3 className="font-sans text-sm sm:text-base font-semibold text-forest-950 tracking-tight leading-snug line-clamp-1 group-hover:text-gold-600 transition-colors">
          {displayTitle}
        </h3>
        <ArrowButton size="sm" variant="gold" />
      </div>
    </Link>
  );
}
