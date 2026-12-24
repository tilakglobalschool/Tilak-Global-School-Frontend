/**
 * home.js
 * Feeds HeroSection, StatsBar, and WelcomeSection on the homepage.
 */

// ── Hero Section ─────────────────────────────────────────────────────────────
export const hero = {
  eyebrow:      "Tilak Global School · Jaipur",
  badge:        "Admissions Open · Session 2027-28",
  headingLine1: "Welcome to",
  headingLine2: "Tilak Global School",
  heading:      "Welcome to Tilak Global School",
  subtext:
    "A CBSE Affiliated English-Medium School in Jaipur — Nursery to Class XII. Nurturing Curious Minds, Building Future Leaders.",
  imageSrc: "https://res.cloudinary.com/h6erncmn/image/upload/v1794421761/tilak-global-school/hero/homepage-hero.jpg",
  imageAlt: "Tilak Global School campus — Bindayaka, Jaipur",
  cta: [
    {
      label:   "Enquire for Admission",
      href:    "/admissions/online-admission-form",
      variant: "primary",
    },
    {
      label:   "Explore Academics",
      href:    "/academics",
      variant: "outline",
    },
  ],
};

// ── Stats Bar ─────────────────────────────────────────────────────────────────
export const stats = [
  {
    label:         "Nursery–XII",
    subtext:       "Classes offered",
    subtextMobile: "Classes offered",
  },
  {
    label:         "CBSE",
    subtext:       "NCERT syllabus",
    subtextMobile: "NCERT syllabus",
  },
  {
    label:         "Since 2016",
    subtext:       "Founded",
    subtextMobile: "Founded",
  },
  {
    label:         "Co-Ed",
    subtext:       "English medium",
    subtextMobile: "English medium",
  },
  {
    label:         "Tilak Group",
    subtext:       "Also runs Tilak Public School",
    subtextMobile: "Part of Tilak Group",
  },
];

// ── Director's Message ────────────────────────────────────────────────────────
export const directorMessage = {
  heading:     "Director's Message",
  quote:
    "Our vision is to create a nurturing and progressive learning environment where tradition meets innovation, knowledge inspires creativity, and values build character.",
  note:        "A Vision for Excellence, A Commitment to Values",
  name:        "Abhay Tanwar",
  designation: "Director, Tilak Global School",
  cta: {
    label: "Read Full Message",
    href:  "/about-us/directors-message",
  },
  image: {
    src:     "https://res.cloudinary.com/h6erncmn/image/upload/v1794547657/tilak-global-school/media/ppw2ynow0qf2lwg8bwno.jpg",
    alt:     "Abhay Tanwar – Director, Tilak Global School",
    caption: "Director",
  },
};
export const welcome = {
  label:   "Welcome to Tilak Global School",
  heading: "Welcome to Tilak Global School",
  paragraphs: [
    "Welcome to Tilak Global School, where every child's potential is nurtured with care, creativity, and commitment. Situated in Jaipur, our school is a CBSE-affiliated institution dedicated to providing quality education from Play Group to Class XII.",
    "At Tilak Global School, we believe education is not just about academics — it's about building well-rounded individuals. Our experienced faculty, modern infrastructure, and holistic approach ensure that every student thrives — academically, socially, and emotionally.",
  ],
  highlights: [
    { value: "Nursery–XII", label: "Classes offered" },
    { value: "CBSE",        label: "NCERT syllabus"  },
    { value: "2016",        label: "Established"     },
  ],
  cta: {
    label: "Read More",
    href:  "/about-us/our-school",
  },
  image: {
    src:     "https://res.cloudinary.com/h6erncmn/image/upload/v1794425393/tilak-global-school/hero/welcome-section.jpg",
    alt:     "Tilak Global School classroom",
    caption: "Tilak Global School · Jaipur",
  },
};

// ── School Facilities ─────────────────────────────────────────────────────────
export const facilities = {
  heading: "School Facilities",
  subtext: "Spaces designed for learning, growth and creativity.",
  note:    "",
  items: [
    // ── Cloudinary images (actual school photographs) ───────────────────────
    {
      id:          "laboratory",
      title:       "Laboratory",
      description: "To enhance learning ability, develop practical skills and provide hands-on exposure to theoretical concepts, the school has modern laboratories for Physics, Chemistry, Biology, Mathematics, Geography and Computer Science.",
      image: {
        src:            "https://res.cloudinary.com/h6erncmn/image/upload/v1794421174/tilak-global-school/facilities/laboratory.jpg",
        alt:            "Modern school laboratory at Tilak Global School",
        objectPosition: "center",
      },
      href: "/about-us/infrastructure",
    },
    {
      id:          "smart-classrooms",
      title:       "Computer-Lab",
      description: "Computer-aided teaching through smart classrooms helps make the teaching and learning process more interactive, engaging and effective for students.",
      image: {
        src:            "https://res.cloudinary.com/h6erncmn/image/upload/v1794421180/tilak-global-school/facilities/smart-classrooms.jpg",
        alt:            "Smart classroom with digital board at Tilak Global School",
        objectPosition: "center",
      },
      href: "/about-us/infrastructure",
    },
    {
      id:          "library",
      title:       "Library",
      description: "The school library offers a wide range of resources to support students' academic needs, including books, journals, periodicals, newspapers and audiovisual materials. New resources are added regularly to keep the collection relevant and up to date.",
      image: {
        src:            "https://res.cloudinary.com/h6erncmn/image/upload/v1794421176/tilak-global-school/facilities/library.jpg",
        alt:            "School library at Tilak Global School",
        objectPosition: "center",
      },
      href: "/about-us/infrastructure",
    },
    {
      id:          "sports",
      title:       "Playground",
      description: "The school believes in a healthy mind in a healthy body. Facilities and activities include Basketball, Table Tennis, Cricket, Badminton, Volleyball, Chess and other indoor and outdoor games. Students participate in sports activities during school hours and may take part in inter-school, state and national competitions.",
      image: {
        src:            "https://res.cloudinary.com/h6erncmn/image/upload/v1794421181/tilak-global-school/facilities/sports.jpg",
        alt:            "Sports ground and facilities at Tilak Global School",
        objectPosition: "center",
      },
      href: "/about-us/infrastructure",
    },
    {
      id:          "multi-purpose-hall",
      title:       "Multi Purpose Hall",
      description: "The school has a multi-purpose hall and auditorium for cultural programmes, school functions, assemblies and other events.",
      image: {
        src:            "https://res.cloudinary.com/h6erncmn/image/upload/v1794978541/tilak-global-school/gallery/nsdcdqcyfnksihag1jve.jpg",
        alt:            "Multi-purpose hall and auditorium at Tilak Global School",
        objectPosition: "center",
      },
      href: "/about-us/infrastructure",
    },
    // ── Unsplash temporary images (no local photo available) ────────────────
    {
      id:          "music-dance",
      title:       "Music and Dance",
      description: "Students have opportunities to learn vocal music, instrumental music and dance during school hours. Dedicated music and dance rooms provide space for students to practise and develop their creative abilities.",
      image: {
        // TEMPORARY — replace with actual school photo when available
        src:            "https://res.cloudinary.com/h6erncmn/image/upload/v1794978374/tilak-global-school/gallery/rufluqfhljzwtzodldhc.jpg",
        alt:            "Music and dance room at Tilak Global School",
        objectPosition: "center",
      },
      href: "/about-us/infrastructure",
    },
    {
      id:          "transport",
      title:       "Transport",
      description: "The school provides transport facilities for students of different classes and for school-organised activities. School buses operate on multiple routes and are equipped with GPS tracking.",
      image: {
        src:            "https://res.cloudinary.com/h6erncmn/image/upload/v1794421434/tilak-global-school/facilities/transport.jpg",
        alt:            "School transport bus at Tilak Global School",
        objectPosition: "center",
      },
      href: "/about-us/infrastructure",
    },
    {
      id:          "art-room",
      title:       "Art Room",
      description: "A dedicated art room provides students with opportunities to explore drawing, painting, craft and other creative activities.",
      image: {
        // TEMPORARY — replace with actual school photo when available
        src:            "https://res.cloudinary.com/h6erncmn/image/upload/v1794548140/tilak-global-school/gallery/kpiy0uexbm5cx2vbj3hz.jpg",
        alt:            "Art room at Tilak Global School",
        objectPosition: "center",
      },
      href: "/about-us/infrastructure",
    },
  ],
};

// ── Why Choose Tilak Global School ────────────────────────────────────────────
export const whyChoose = {
  heading: "Why Choose Tilak Global School",
  subtext: "Four reasons families trust us with their children's future.",
  items: [
    {
      id:          "curriculum",
      number:      "01",
      title:       "NCERT / CBSE Curriculum",
      description: "A structured academic programme preparing students for board examinations.",
      highlight:   false,
      image: {
        src: "https://res.cloudinary.com/h6erncmn/image/upload/v1794418739/tilak-global-school/why-us/ncert_curriculum.jpg",
        alt: "NCERT CBSE Curriculum at Tilak Global School",
      },
    },
    {
      id:          "environment",
      number:      "02",
      title:       "Stress-Free Environment",
      description: "A holistic, constructivist approach where every child can grow with confidence.",
      highlight:   false,
      image: {
        src: "https://res.cloudinary.com/h6erncmn/image/upload/v1794418741/tilak-global-school/why-us/stress_free_environment.jpg",
        alt: "Stress-free learning environment at Tilak Global School",
      },
    },
    {
      id:          "legacy",
      number:      "03",
      title:       "Tilak Group Legacy",
      description: "From the group that also runs Tilak Public School, Triveni Nagar, Jaipur.",
      highlight:   false,
      image: {
        src: "https://res.cloudinary.com/h6erncmn/image/upload/v1794418742/tilak-global-school/why-us/tilak_legacy.jpg",
        alt: "Tilak Group legacy and school building",
      },
    },
    {
      id:          "achievements",
      number:      "04",
      title:       "Achievements & Results",
      description: "Board results, achievements and awards — to be updated once verified by the school.",
      highlight:   true,
      image: {
        src: "https://res.cloudinary.com/h6erncmn/image/upload/v1794418743/tilak-global-school/why-us/achievements_results.jpg",
        alt: "Student achievements and results at Tilak Global School",
      },
    },
  ],
};

// ── FAQs ──────────────────────────────────────────────────────────────────────
export const faqs = {
  heading: "Frequently Asked Questions",
  subtext: "Quick answers to the most common questions from parents and students.",
  cta: {
    label: "Still have questions? Contact Us",
    href:  "/contact-us",
  },
  items: [
    {
      id: 1,
      question: "Which classes are offered at Tilak Global School?",
      answer:   "Tilak Global School offers classes from Nursery (Play Group) to Class XII under the NCERT/CBSE curriculum.",
    },
    {
      id: 2,
      question: "What is the admission process?",
      answer:   "The admission process involves submitting an enquiry, filling the application form, attending a brief interaction, and confirming the seat by submitting documents and paying the admission fee.",
    },
    {
      id: 3,
      question: "What documents are required for admission?",
      answer:   "Birth certificate, previous school Transfer Certificate (TC), Aadhaar card, 4 passport-size photographs, parent ID proof, and address proof.",
    },
    {
      id: 4,
      question: "Is transport facility available?",
      answer:   "Yes, school transport with security staff covers major routes in Jaipur. Routes and timings to be confirmed with the school office.",
    },
    {
      id: 5,
      question: "What are the office timings?",
      answer:   "The school office is open Monday to Saturday from 8:00 AM to 2:00 PM.",
    },
    {
      id: 6,
      question: "How can I contact the school?",
      answer:   "Phone/WhatsApp: +91 9119112335 | Email: schooltilak@gmail.com | Address: Bindayaka (Bhutawali), Mukundpura Road, Jaipur - 302041.",
    },
  ],
};

// ── Admission CTA Banner ───────────────────────────────────────────────────────
export const ctaBanner = {
  eyebrow:     "Admissions 2027-28",
  heading:     "Give your child the Tilak Global advantage",
  subtext:     "Admissions open · Nursery to Class XII · Session 2027-28",
  sessionYear: "",
  points: [
    "Nursery to Class XII",
    "CBSE · English medium",
    "Limited seats per class",
  ],
  primary: {
    label: "Apply for Admission",
    href:  "/admissions/online-admission-form",
  },
  secondary: {
    label: "Contact Us",
    href:  "/contact-us",
  },
  image: {
    src:  "https://res.cloudinary.com/h6erncmn/image/upload/v1794421761/tilak-global-school/hero/homepage-hero.jpg",
    alt:  "Tilak Global School campus — Bindayaka, Jaipur",
  },
};
