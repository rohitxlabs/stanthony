"use client";

import { useSearchParams } from "next/navigation";
import { EVENT_CATEGORIES, GALLERY_PHOTOS, type EventCategory } from "@/lib/gallery-data";
import { LightboxGallery } from "@/components/LightboxGallery";

export function EventsExplorer() {
  const searchParams = useSearchParams();
  const paramCat = searchParams.get("category");
  const initialCategory: EventCategory = EVENT_CATEGORIES.includes(paramCat as EventCategory)
    ? (paramCat as EventCategory)
    : "All Events";

  return (
    <LightboxGallery
      key={initialCategory}
      photos={GALLERY_PHOTOS}
      initialCategory={initialCategory}
      showCategoryFilters
      variant="grid"
    />
  );
}
