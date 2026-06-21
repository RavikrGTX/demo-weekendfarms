"use client";

import { useState } from "react";
import SearchBar from "@/components/SearchBar";
import AccordionItem from "@/components/AccordionItem";
import PhotoTile from "@/components/PhotoTile";
import { property, facilities } from "@/data/property";
import { buildWhatsAppLink } from "@/lib/whatsapp";

// Static detail sections — separate from `facilities` because they render
// different content (text/lists/pricing) rather than photo grids.
const detailSections = [
  { id: "overview", title: "Overview", keywords: ["overview", "4bhk", "luxury", "shamirpet"] },
  { id: "perfect-for", title: "Perfect for", keywords: ["ideal", "weekend", "birthday", "bachelor", "family", "corporate"] },
  { id: "pricing", title: "Price details", keywords: ["price", "pricing", "rate", "cost", "charges"] },
  { id: "location", title: "Location & bookings", keywords: ["location", "contact", "booking", "whatsapp"] },
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [activeQuery, setActiveQuery] = useState("");
  // Pricing accordion starts open, matching the original demo
  const [openIds, setOpenIds] = useState<Set<string>>(new Set(["pricing"]));

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const updateQuery = (value: string) => {
    setQuery(value);
    if (!value.trim()) setActiveQuery("");
  };

  const runSearch = () => {
    const q = query.trim().toLowerCase();
    setActiveQuery(q);
    if (!q) return;
    // Auto-expand every section whose keywords match the query
    const matchingFacilityIds = facilities
      .filter((f) => f.keywords.some((k) => k.includes(q)) || f.label.toLowerCase().includes(q))
      .map((f) => f.id);
    const matchingDetailIds = detailSections
      .filter((d) => d.keywords.some((k) => k.includes(q)) || d.title.toLowerCase().includes(q))
      .map((d) => d.id);
    setOpenIds(new Set([...matchingFacilityIds, ...matchingDetailIds]));
  };

  const isHidden = (keywords: string[], label: string) => {
    if (!activeQuery) return false;
    return !keywords.some((k) => k.includes(activeQuery)) && !label.toLowerCase().includes(activeQuery);
  };

  const whatsappLink = buildWhatsAppLink(property.contact.phone, property.contact.whatsappMessage);

  return (
    <main className="min-h-screen py-6 sm:py-10 px-3 sm:px-4">
      <div className="max-w-3xl mx-auto">

        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-forest">{property.name}</h1>
          <p className="text-gold text-xs sm:text-sm font-bold tracking-wide px-2">
            {property.brand} · {property.location}
          </p>
        </div>

        <SearchBar value={query} onChange={updateQuery} onSearch={runSearch} />

        <p className="text-forest/50 text-xs font-bold uppercase tracking-wide mb-2 mt-6 px-1">
          Photos by facility
        </p>
        <div className="flex flex-col gap-2 sm:gap-3">
          {facilities.map((facility) => (
            <AccordionItem
              key={facility.id}
              title={facility.label.toUpperCase()}
              isOpen={openIds.has(facility.id)}
              isHidden={isHidden(facility.keywords, facility.label)}
              onToggle={() => toggle(facility.id)}
            >
              <div className="grid grid-cols-2 gap-2">
                {facility.photos.map((photo) => (
                  <PhotoTile
                    key={photo.id}
                    caption={photo.caption}
                    variant={photo.variant}
                    image={photo.image}
                  />
                ))}
              </div>
            </AccordionItem>
          ))}
        </div>

        <p className="text-forest/50 text-xs font-bold uppercase tracking-wide mb-2 mt-8 px-1">
          Property details
        </p>
        <div className="flex flex-col gap-2 sm:gap-3">

          <AccordionItem
            title="OVERVIEW"
            isOpen={openIds.has("overview")}
            isHidden={isHidden(detailSections[0].keywords, detailSections[0].title)}
            onToggle={() => toggle("overview")}
          >
            <p className="text-forest/80 text-sm leading-relaxed">{property.overview}</p>
          </AccordionItem>

          <AccordionItem
            title="PERFECT FOR"
            isOpen={openIds.has("perfect-for")}
            isHidden={isHidden(detailSections[1].keywords, detailSections[1].title)}
            onToggle={() => toggle("perfect-for")}
          >
            <ul className="text-forest/80 text-sm leading-relaxed list-disc pl-5 space-y-1">
              {property.idealFor.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </AccordionItem>

          <AccordionItem
            title="PRICE DETAILS"
            isOpen={openIds.has("pricing")}
            isHidden={isHidden(detailSections[2].keywords, detailSections[2].title)}
            onToggle={() => toggle("pricing")}
          >
            <div className="text-sm text-forest/80 space-y-2">
              {property.pricing.tiers.map((tier) => (
                <div
                  key={tier.id}
                  className="flex flex-wrap justify-between gap-1 border-b border-forest/10 pb-2"
                >
                  <span>
                    {tier.label} <span className="text-forest/50">(up to {tier.capacity} pax)</span>
                  </span>
                  <span className="font-bold text-gold">
                    ₹{tier.price.toLocaleString("en-IN")}
                  </span>
                </div>
              ))}
              <p className="text-xs text-forest/60 pt-1">
                Additional guest charge: ₹{property.pricing.extraGuestCharge} per person above{" "}
                {property.pricing.baseCapacity} guests
              </p>
            </div>
          </AccordionItem>

          <AccordionItem
            title="LOCATION & BOOKINGS"
            isOpen={openIds.has("location")}
            isHidden={isHidden(detailSections[3].keywords, detailSections[3].title)}
            onToggle={() => toggle("location")}
          >
            <div className="text-sm text-forest/80 space-y-3">
              <p>{property.location}</p>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-gold text-white font-bold px-5 py-3 rounded-full hover:brightness-105 active:scale-95 transition text-sm sm:text-base"
              >
                Call / WhatsApp {property.contact.phone.slice(2)}
              </a>
            </div>
          </AccordionItem>

        </div>

        <p className="text-center text-forest/40 text-xs mt-8 px-4">
          Limited slots available — book now
        </p>
      </div>
    </main>
  );
}
