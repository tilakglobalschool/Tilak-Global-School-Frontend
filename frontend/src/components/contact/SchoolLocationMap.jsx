import { schoolLocation as d } from "@/data/contact";

/**
 * SchoolLocationMap — server component.
 * Always-visible Google Maps embed for the Contact Us page.
 * Uses iframe embed with school address query — no paid API required.
 * Sharp corners, navy/red theme, consistent with the rest of the site.
 */
export default function SchoolLocationMap() {
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(d.mapQuery)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  return (
    <section className="w-full bg-white pt-8 md:pt-10 pb-12 md:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="mb-6 md:mb-8">
          <p className="text-xs font-bold tracking-widest text-[#C8102E] uppercase mb-2">
            {d.eyebrow}
          </p>
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#0B3D91] leading-tight">
            {d.heading}
          </h2>
          <div aria-hidden="true" className="w-10 h-[2px] bg-red-600 mt-3" />
          <p className="mt-3 text-sm text-[#5B6785] max-w-xl">
            {d.description}
          </p>
        </div>

        {/* Map container */}
        <div className="border-t-4 border-red-600 border border-[#0B3D91]/15 shadow-sm overflow-hidden">
          <iframe
            src={mapSrc}
            title="Tilak Global School Location — Bindayaka, Mukundpura Road, Jaipur"
            width="100%"
            className="h-[280px] sm:h-[340px] md:h-[400px] lg:h-[450px] w-full block"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>

        {/* Info strip below map */}
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4
                        border border-[#0B3D91]/10 bg-[#F4F7FC] px-5 py-4">

          {/* Address */}
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#0B3D91] leading-snug">{d.schoolName}</p>
            <p className="text-xs text-[#5B6785] mt-0.5 leading-relaxed">{d.address}</p>
          </div>

          {/* Get Directions button */}
          <a
            href={d.getDirections.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 shrink-0
                       bg-[#0B3D91] hover:bg-red-600 text-white
                       text-xs font-semibold px-5 py-2.5
                       transition-colors duration-200 whitespace-nowrap"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none"
              viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0L6.343 16.657a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {d.getDirections.label}
          </a>
        </div>

      </div>
    </section>
  );
}
