import { cbseCurriculum as d } from "@/data/academics";

/**
 * CbseCurriculum — server component.
 * Props:
 *   content — CMS blocks from /api/content/academics (optional)
 *             Falls back to static data/academics.js if key missing or empty.
 */
export default function CbseCurriculum({ content = {} }) {
  // CMS overrides with static fallback
  const description = content?.["academics.curriculum.description"]?.value || d.description;
  const rawHighlights = content?.["academics.curriculum.highlights"]?.value;
  const highlights = (Array.isArray(rawHighlights) && rawHighlights.length > 0)
    ? rawHighlights
    : typeof rawHighlights === 'string' && rawHighlights.trim()
      ? rawHighlights.split('\n').map(s => s.trim()).filter(Boolean)
      : d.highlights;

  return (
    <div>
      {/* Eyebrow */}
      <span className="inline-flex items-center gap-2 text-[11px] md:text-xs font-semibold uppercase tracking-[0.2em] text-red-600">
        <span aria-hidden="true" className="w-8 h-[2px] bg-red-600 shrink-0" />
        {d.eyebrow}
      </span>

      {/* Heading */}
      <h2 className="mt-4 text-2xl md:text-4xl font-serif font-bold text-[#0B3D91] leading-tight">
        {d.heading}
      </h2>

      {/* Red rule */}
      <div aria-hidden="true" className="w-12 h-[2px] md:h-1 bg-red-600 mt-4" />

      {/* Description — CMS or static */}
      <p className="mt-5 text-sm md:text-base text-gray-600 leading-relaxed">
        {description}
      </p>

      {/* Note */}
      <div className="mt-5 border-l-4 border-red-600 bg-red-50/60 px-4 py-3">
        <p className="text-[11px] md:text-xs uppercase tracking-wider text-red-700 leading-relaxed">
          {d.note}
        </p>
      </div>

      {/* Highlights — CMS list or static array */}
      <ul className="mt-6 divide-y divide-gray-200 border-y border-gray-200">
        {highlights.map((item) => (
          <li key={item} className="group flex items-start gap-4 py-3 px-2 hover:bg-[#EEF3FB] transition-colors duration-200">
            <span aria-hidden="true" className="mt-[5px] w-2 h-2 bg-red-600 shrink-0 group-hover:scale-110 transition-transform duration-200" />
            <span className="text-sm md:text-base text-gray-700 leading-relaxed">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
