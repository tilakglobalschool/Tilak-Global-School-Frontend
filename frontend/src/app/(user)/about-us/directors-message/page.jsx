import Image    from "next/image";
import PageHero from "@/components/shared/PageHero";
import CtaBanner from "@/components/shared/CtaBanner";
import { getSettings, getContent } from "@/lib/api";
import { directorsMessageHero, subpageCta } from "@/data/about";

export const dynamic = "force-dynamic";

export const metadata = {
  title:       "Director's Message — Tilak Global School",
  description: "A vision for excellence, a commitment to values — from the Director of Tilak Global School, Jaipur.",
};

// Static fallback paragraphs
const STATIC_MESSAGE = [
  "Dear Parents, Students, and Well-Wishers,",
  "It gives me immense pleasure to welcome you to Tilak Global School, a place where young minds are nurtured, dreams are encouraged, and every child is inspired to discover their true potential.",
  "I firmly believe that education is not merely about acquiring knowledge or achieving academic excellence; it is about shaping character, instilling values, and preparing young individuals to face life's challenges with confidence, compassion, and integrity.",
  "At Tilak Global School, our vision is to create a nurturing and progressive learning environment where tradition meets innovation, knowledge inspires creativity, and values build character. We strive to provide holistic education that promotes intellectual curiosity, emotional well-being, leadership, and a strong sense of social responsibility.",
  "In today's rapidly evolving world, we are committed to embracing modern teaching methodologies and innovative learning experiences while remaining deeply rooted in our cultural heritage and moral values.",
  "I strongly believe that every child possesses unique talents and limitless possibilities. Our responsibility is to recognize those abilities, encourage their growth, and empower each student to become a confident, responsible, and compassionate individual.",
  "Together with our dedicated educators and supportive parents, we aspire to build not just successful students, but thoughtful individuals and responsible citizens who will contribute meaningfully to society and the nation.",
  "Let us continue this beautiful journey of learning, growth, and excellence together.",
];

export default async function DirectorsMessagePage() {
  const [settingsRes, contentRes] = await Promise.all([
    getSettings(),
    getContent("about"),
  ]);

  const settings = settingsRes.data?.settings || null;
  const content  = contentRes.data?.content   || {};

  /* Prefer live settings data, fallback to static */
  const name        = settings?.directorName        || "Abhay Tanwar";
  const designation = settings?.directorDesignation || "Director, Tilak Global School";
  const photoUrl    = settings?.directorPhotoUrl?.startsWith("http")
    ? settings.directorPhotoUrl
    : "https://res.cloudinary.com/h6erncmn/image/upload/v1794547657/tilak-global-school/media/ppw2ynow0qf2lwg8bwno.jpg";

  /* Full message from CMS → split on \n\n, fallback to static paragraphs */
  // Director uses its own key — separate from Chairman's message
  const cmsMessage = content?.["about.director.fullmessage"]?.value;
  const paragraphs = cmsMessage && cmsMessage.trim()
    ? cmsMessage.split(/\n\n+/).map(p => p.trim()).filter(Boolean)
    : STATIC_MESSAGE;

  return (
    <>
      <PageHero data={directorsMessageHero} />

      <section
        className="relative overflow-hidden bg-[#EAF0FB] py-16 md:py-24"
        style={{
          backgroundImage: "radial-gradient(rgba(11,61,145,0.06) 1px, transparent 1px)",
          backgroundSize:  "24px 24px",
        }}
      >
        {/* Decorative glows */}
        <div aria-hidden="true" className="absolute -top-24 -left-24 w-80 h-80 bg-[#0B3D91]/5 blur-3xl pointer-events-none" />
        <div aria-hidden="true" className="absolute -bottom-28 -right-20 w-96 h-96 bg-red-600/5 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8
                        grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* ── LEFT: Portrait — sticky on desktop ── */}
          <div className="lg:col-span-4 flex justify-center lg:justify-start lg:sticky lg:top-28">
            <div className="relative w-56 sm:w-64 md:w-72 lg:w-full max-w-xs pb-4">
              {/* Navy backing plate */}
              <div aria-hidden="true" className="absolute -top-4 -left-4 w-full h-full bg-[#0B3D91] z-0" />
              {/* Red outline frame */}
              <div aria-hidden="true" className="absolute -bottom-4 -right-4 w-full h-full border-2 border-red-600 z-0" />

              <div className="relative z-10 w-full aspect-[4/5] overflow-hidden shadow-2xl group">
                <Image
                  src={photoUrl}
                  alt={`${name} — ${designation}`}
                  fill
                  sizes="(max-width: 1024px) 70vw, 30vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0B3D91]/90 to-transparent pointer-events-none" />
                <div aria-hidden="true" className="absolute inset-0 bg-red-600 opacity-0 md:group-hover:opacity-15 transition-opacity duration-500 mix-blend-multiply pointer-events-none" />
                <div className="absolute bottom-4 left-4 border-l-2 border-red-500 pl-2">
                  <p className="text-sm font-serif font-bold text-white">{name}</p>
                  <p className="text-[10px] uppercase tracking-wider text-red-200 mt-0.5">Director</p>
                </div>
              </div>
            </div>
          </div>

          {/* ── RIGHT: Full message ── */}
          <div className="lg:col-span-8">
            <div className="relative bg-white border border-[#0B3D91]/15 shadow-lg p-6 md:p-10">
              {/* Red top rule */}
              <div aria-hidden="true" className="absolute top-0 left-0 w-24 h-1 bg-red-600" />
              {/* Inner offset border */}
              <div aria-hidden="true" className="absolute inset-2 border border-[#0B3D91]/10 pointer-events-none" />

              {/* Eyebrow */}
              <span className="inline-flex items-center gap-2 text-[11px] md:text-xs font-semibold uppercase tracking-[0.2em] text-red-600">
                <span aria-hidden="true" className="w-8 h-[2px] bg-red-600 shrink-0" />
                Director's Message
              </span>

              {/* Sub-heading */}
              <h2 className="mt-3 text-lg md:text-2xl font-serif font-bold text-[#0B3D91]">
                A Vision for Excellence, A Commitment to Values
              </h2>

              {/* Red rule */}
              <div aria-hidden="true" className="w-12 h-[2px] bg-red-600 mt-3 mb-5" />

              {/* Full message paragraphs — CMS or static fallback */}
              <div className="space-y-4">
                {paragraphs.map((para, i) => (
                  <p
                    key={i}
                    className={`text-sm md:text-base leading-relaxed
                      ${i === 0 ? "font-semibold text-[#0B3D91]" : "text-gray-700"}`}
                  >
                    {para}
                  </p>
                ))}
              </div>

              {/* Closing */}
              <p className="mt-6 text-sm text-gray-600 italic">With warm regards and best wishes,</p>

              {/* Signature */}
              <div className="mt-5 pt-5 border-t border-gray-200 flex items-center gap-4">
                <span aria-hidden="true" className="w-10 h-[2px] bg-[#0B3D91] shrink-0" />
                <div>
                  <p className="text-sm md:text-base font-bold text-[#0B3D91]">{name}</p>
                  <p className="text-xs md:text-sm text-gray-600">{designation}</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      <CtaBanner data={subpageCta} />
    </>
  );
}
