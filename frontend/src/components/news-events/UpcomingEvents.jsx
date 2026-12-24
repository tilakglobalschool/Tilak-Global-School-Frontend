"use client";

import MobileSlider     from "@/components/ui/MobileSlider";
import EventCard        from "@/components/news-events/EventCard";
import { getUploadUrl } from "@/lib/uploadUrl";
import { resolveImage, resolveAlt, resolvePosition } from "@/lib/sectionImages";
import { upcomingEvents as d } from "@/data/newsEvents";

/**
 * UpcomingEvents — client component (MobileSlider needs useState/useRef).
 *
 * Props:
 *   dbEvents      — UpcomingEvent docs from /api/upcoming-events (new DB-backed)
 *   apiItems      — NewsPost docs from /api/news (category=Event, date>=today) — legacy
 *   sectionImages — admin image assignments map from /api/section-images
 *
 * Priority:
 *   1. dbEvents (new UpcomingEvent MongoDB collection) — if available
 *   2. apiItems (News category=Event) — legacy fallback
 *   3. d.items (static data/newsEvents.js) — offline fallback
 */
export default function UpcomingEvents({ dbEvents = [], apiItems = [], sectionImages = {} }) {

  // Map DB events to EventCard shape
  const dbCards = dbEvents.map(ev => {
    const dateDisplay = ev.dateStatus === 'confirmed' && ev.eventDate
      ? new Date(ev.eventDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
      : ev.dateLabel || 'Date to be announced';

    return {
      id:            ev.slotKey,          // stable slotKey for image resolution
      title:         ev.title,
      description:   ev.shortDescription,
      category:      ev.category,
      date:          dateDisplay,
      dateConfirmed: ev.dateStatus === 'confirmed',
      image: {
        src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=clip&w=900&q=80&fm=webp",
        alt: ev.title,
      },
    };
  });

  // Legacy: map NewsPost docs
  const apiCards = apiItems.map(p => ({
    id:            p._id,
    title:         p.title,
    description:   p.summary || "",
    category:      p.category,
    date:          new Date(p.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }),
    dateConfirmed: true,
    slug:          p.slug,
    image: {
      src: p.imageUrl ? getUploadUrl(p.imageUrl) : "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=clip&w=900&q=80&fm=webp",
      alt: p.title,
    },
  }));

  // Priority: DB events → legacy events → static fallback
  const items = dbCards.length > 0 ? dbCards : apiCards.length > 0 ? apiCards : d.items;
  if (!items || items.length === 0) return null;

  return (
    <section className="w-full bg-white py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-10 md:mb-14">
          <span className="inline-flex items-center justify-center gap-2 text-[11px] md:text-xs font-semibold uppercase tracking-[0.2em] text-red-600">
            <span aria-hidden="true" className="w-8 h-[2px] bg-red-600 shrink-0" />
            {d.eyebrow}
            <span aria-hidden="true" className="w-8 h-[2px] bg-red-600 shrink-0" />
          </span>
          <h2 className="mt-4 text-2xl md:text-4xl font-serif font-bold text-[#0B3D91]">{d.heading}</h2>
          <div aria-hidden="true" className="w-12 h-[2px] md:h-1 bg-red-600 mx-auto mt-4" />
          {d.description && <p className="mt-4 text-xs md:text-base text-gray-600 max-w-xl mx-auto">{d.description}</p>}
        </div>

        <MobileSlider
          items={items}
          breakpoint="md"
          slideWidth="w-[calc(100vw-2.5rem)]"
          activeDotClass="w-6 h-2 bg-red-600"
          inactiveDotClass="w-2 h-2 bg-gray-300"
          renderItem={(item) => {
            const resolved = resolveEventImage(item, 'upcomingEvents', sectionImages);
            return <EventCard item={{ ...item, image: resolved }} showDetails={true} />;
          }}
        />

        <div className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-8">
          {items.map((item) => {
            const resolved = resolveEventImage(item, 'upcomingEvents', sectionImages);
            return <EventCard key={item.id} item={{ ...item, image: resolved }} showDetails={true} />;
          })}
        </div>
      </div>
    </section>
  );
}

function resolveEventImage(item, sectionKey, sectionImages) {
  const slotKey = item.id;
  const src = resolveImage(sectionImages,    sectionKey, slotKey, item.image.src);
  const alt = resolveAlt(sectionImages,      sectionKey, slotKey, item.image.alt);
  const pos = resolvePosition(sectionImages, sectionKey, slotKey, 'center');
  return { src, alt, objectPosition: pos };
}
