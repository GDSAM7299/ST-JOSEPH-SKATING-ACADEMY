import { useEffect, useState } from 'react';
import {
  Award,
  ArrowRight,
  Check,
  ChevronDown,
  Medal,
  MapPin,
  Phone,
  Quote,
  ShieldCheck,
  Star,
  Trophy,
  Users,
  ClipboardList,
  HeartHandshake,
} from 'lucide-react';
import { IMAGES, imgSrc } from '../data/images';
import { SITE } from '../data/site';
import {
  GALLERY,
  PROGRAMMES,
  STATS,
  TESTIMONIALS,
} from '../data/content';
import {
  Badge,
  ButtonAnchor,
  ButtonLink,
  PhotoFrame,
  Reveal,
  SectionHeading,
} from '../components/ui';
import { Link } from '../components/router';

/* ================= Hero ================= */

function Hero() {
  const [loaded, setLoaded] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 60);
    return () => clearTimeout(t);
  }, []);

  // Automatically change images every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % IMAGES.heroSlides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative flex min-h-[88dvh] items-center overflow-hidden bg-navy-950 sm:min-h-[92dvh]">

      {/* Background Slideshow */}
      {IMAGES.heroSlides.map((slide, index) => (
        <img
          key={slide.base}
          src={imgSrc(slide.base, 2000)}
          alt={slide.alt}
          className={`absolute inset-0 block h-full w-full object-cover transition-opacity duration-1000 ${currentSlide === index ? 'opacity-100' : 'opacity-0'
            }`}
        />
      ))}

      {/* Dark overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/80 to-navy-950/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/50" />

      {/* Hero Content */}
      <div
        className={`relative mx-auto w-full max-w-7xl px-4 pb-20 pt-28 transition-all duration-1000 sm:px-6 sm:pb-24 sm:pt-36 lg:px-8 ${loaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
      >
        <Badge>Welcome to St Joseph Sports Academy</Badge>

        <h1 className="text-balance mt-5 max-w-3xl font-display text-[clamp(2.25rem,1.4rem+4.2vw,4.5rem)] font-semibold uppercase leading-[1.05] tracking-wide text-white sm:mt-6">
          Building Champions.
          <span className="mt-2 block text-accent-500">
            Developing Character.
          </span>
        </h1>

        <p className="text-pretty mt-5 max-w-xl text-base leading-relaxed text-navy-100/90 sm:mt-6 sm:text-lg">
          A premier sports academy where young athletes master roller skating,
          basketball and more — coached with passion, discipline and heart.
        </p>

        <div className="mt-7 flex flex-wrap gap-3 sm:mt-9 sm:gap-4">
          <ButtonLink to="/contact">Enroll Today</ButtonLink>

          <ButtonLink to="/programmes" variant="outline-light">
            Explore Programmes
          </ButtonLink>
        </div>

        <dl className="mt-10 grid max-w-2xl grid-cols-2 gap-4 sm:mt-16 sm:grid-cols-4 sm:gap-6">
          {STATS.map((s) => (
            <div key={s.label} className="border-l-2 border-accent-500/70 pl-3 sm:pl-4">
              <dt className="font-display text-2xl font-semibold text-white sm:text-3xl lg:text-4xl">
                {s.value}
              </dt>
              <dd className="mt-1 text-[11px] font-semibold uppercase tracking-widest text-navy-100/70 sm:text-xs">
                {s.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Slideshow indicators */}
      <div className="absolute bottom-5 right-4 z-10 flex gap-2 sm:bottom-8 sm:right-8">
        {IMAGES.heroSlides.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setCurrentSlide(index)}
            aria-label={`Show slide ${index + 1}`}
            aria-pressed={currentSlide === index}
            className={`h-2 rounded-full transition-all duration-300 ${currentSlide === index
                ? 'w-8 bg-accent-500'
                : 'w-2 bg-white/60 hover:bg-white'
              }`}
          />
        ))}
      </div>

      <ChevronDown className="absolute bottom-6 left-1/2 hidden h-7 w-7 -translate-x-1/2 animate-bounce text-white/60 sm:block" />
    </section>
  );
}

/* ================= Welcome ================= */

function Welcome() {
  return (
    <section className="overflow-x-clip bg-white py-14 sm:py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <Reveal className="relative">
          <PhotoFrame
            image={IMAGES.welcomeMain}
            ratio="aspect-[4/3]"
            width={1100}
            className="rounded-2xl shadow-2xl shadow-navy-900/20"
          />
          <div className="absolute -bottom-6 -right-3 hidden w-1/2 overflow-hidden rounded-xl border-8 border-white shadow-xl sm:block lg:-bottom-8 lg:-right-6">
            <PhotoFrame
              image={IMAGES.welcomeSecondary}
              ratio="aspect-[4/3]"
              width={600}
              imgClassName="group-hover:scale-100"
            />
          </div>
          <div className="absolute -left-3 -top-3 hidden rounded-xl bg-navy-900 px-5 py-3.5 shadow-xl sm:block lg:-left-6 lg:-top-4 lg:px-6 lg:py-4">
            <p className="font-display text-3xl font-semibold text-accent-400">6+</p>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-white/80">
              Years of excellence
            </p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <SectionHeading
            align="left"
            eyebrow="Welcome to SJSA"
            title="Where Young Athletes Rise"
            description="St Joseph Sports Academy is home to aspiring champions aged four and upward. From a child's first glide on skates to championship basketball, our certified coaches build skill, fitness and character in equal measure."
          />
          <ul className="mt-8 space-y-4">
            {[
              'Certified, experienced coaching team across every sport',
              'Structured pathways from beginner to competition level',
              'Small batches — every child gets real attention',
              'Focus on discipline, teamwork and sportsmanship',
            ].map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-500/10 text-accent-600">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                <span className="text-navy-700">{point}</span>
              </li>
            ))}
          </ul>
          <div className="mt-9">
            <ButtonLink to="/about" variant="navy">
              More About Us
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= Programme showcase ================= */

function ProgrammeShowcase() {
  const featured = PROGRAMMES.filter((p) => p.featured);
  return (
    <section className="bg-navy-950 py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            tone="dark"
            eyebrow="Flagship Programmes"
            title="Two Sports. One Standard. Excellence."
            description="Our two flagship programmes are the heart of the academy — supported by a growing range of other sports."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 sm:mt-16 sm:gap-8 lg:grid-cols-2">
          {featured.map((p, i) => (
            <Reveal key={p.id} delay={i * 120}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-navy-900 shadow-xl ring-1 ring-white/10 transition-all duration-500 hover:-translate-y-1.5 hover:ring-accent-500/50">
                <div className="relative">
                  <PhotoFrame
                    image={p.image}
                    ratio="aspect-[16/9]"
                    width={1100}
                    label={p.name}
                    imgClassName="group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-transparent" />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-accent-400">
                    {p.tagline}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold uppercase tracking-wide text-white">
                    {p.name}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-navy-100/75">
                    {p.description}
                  </p>
                  <div className="mt-6">
                    {p.link ? (
                      <ButtonLink to={p.link} variant="accent">
                        View Programme
                        <ArrowRight className="h-4 w-4" />
                      </ButtonLink>
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <p className="text-navy-100/70">
            Plus football, athletics, badminton, yoga & fitness.{' '}
            <Link
              to="/programmes"
              className="font-semibold text-accent-400 underline decoration-accent-500/40 underline-offset-4 transition-colors hover:text-accent-300"
            >
              See all programmes
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= Why choose us ================= */

const WHY_US = [
  {
    Icon: ClipboardList,
    title: 'Certified Coaches',
    text: 'Learn from experienced coaching professionals who guide athletes with structured training and individual attention.',
  },
  {
    Icon: ShieldCheck,
    title: 'Safe & Secure Ground',
    text: 'A safe training environment with proper safety practices and age-appropriate coaching for every child.',
  },
  {
    Icon: Users,
    title: 'Small Batches – Max 15 Kids',
    text: 'Limited batch sizes ensure every child receives personal attention, guidance and proper skill development.',
  },
  {
    Icon: Trophy,
    title: 'Monthly Tournaments',
    text: 'Regular tournaments give young athletes opportunities to gain match experience, build confidence and showcase their skills.',
  },
  {
    Icon: HeartHandshake,
    title: 'Fitness + Diet Guidance',
    text: 'Guidance on physical fitness, healthy eating habits and overall athletic development.',
  },
  {
    Icon: Award,
    title: 'Proven Results',
    text: 'Our athletes have achieved 350+ medals and titles through dedication, consistent training and competitive participation.',
  },
];

function WhyUs() {
  return (
    <section className="bg-navy-50 py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Why Parents Choose St Joseph?"
            description="We focus on quality coaching, a safe environment and the right guidance to help every child grow into a confident athlete."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:mt-16 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {WHY_US.map(({ Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 70}>
              <div className="group h-full rounded-2xl border border-navy-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/40 hover:shadow-xl hover:shadow-navy-900/5 sm:p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-accent-400 transition-colors duration-300 group-hover:bg-accent-500 group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold uppercase tracking-wide text-navy-900">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= Training highlights ================= */

function Highlights() {
  const items = [
    { image: IMAGES.highlightTactics, title: 'Strategy & Game IQ', text: 'Tactical boards and match-situation drills develop thinking players.' },
    { image: IMAGES.highlightCourt, title: 'Strength & Conditioning', text: 'Sport-specific fitness that keeps young athletes strong and injury-free.' },
    { image: IMAGES.highlightSkate, title: 'Track Racing', text: 'Timed laps, race craft and pacing on our dedicated skating track.' },
    { image: IMAGES.highlightWhistle, title: 'Expert Coaching', text: 'Certified coaches who correct, encourage and inspire every session.' },
  ];
  return (
    <section className="bg-white py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            align="left"
            eyebrow="Training Highlights"
            title="Inside a Typical Week"
          />
        </Reveal>
        <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 90}>
              <figure className="group overflow-hidden rounded-2xl bg-navy-950 shadow-lg">
                <PhotoFrame image={item.image} ratio="aspect-[4/5]" width={700} />
                <figcaption className="p-5">
                  <h3 className="font-display text-base font-semibold uppercase tracking-wide text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-navy-100/70">
                    {item.text}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= Achievements ================= */

function Achievements() {
  const achievements = [
    {
      year: '2025',
      title: 'SSFI National Championship',
      detail:
        'Representing the academy at the national level, our athletes showcased their dedication, discipline and competitive spirit among participants from across the country.',
    },
    {
      year: '2024',
      title: 'SSFI National Championship',
      detail:
        'An important milestone in our academy journey, providing our athletes with valuable national-level competition experience and opportunities to develop their sporting abilities.',
    },
    {
      year: '2026',
      title: 'SSFI State Championship',
      detail:
        'Our athletes took part in state-level competition, demonstrating their skating skills, determination and commitment to continuous improvement.',
    },
    {
      year: '2025',
      title: 'SSFI State Championship',
      detail:
        'A significant competitive experience for our academy athletes, encouraging sportsmanship, confidence and excellence in roller skating.',
    },
  ];

  return (
    <section className="relative overflow-hidden bg-navy-950 py-14 sm:py-20 lg:py-28">
      <div className="absolute inset-y-0 right-0 hidden w-1/2 lg:block">
        <img
          src={imgSrc(IMAGES.trophyMain.base, 1200)}
          alt={IMAGES.trophyMain.alt}
          className="h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/70 to-navy-950/20" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            tone="dark"
            align="left"
            eyebrow="Achievements"
            title="A Wall Worth Building"
            description="From state-level competitions to national championships, our athletes continue to push boundaries, develop their skills and represent the academy with pride."
          />
        </Reveal>

        <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 lg:max-w-3xl">
          {achievements.map((a, i) => (
            <Reveal key={a.title + a.year} delay={i * 80}>
              <div className="flex h-full gap-4 rounded-xl border border-white/10 bg-navy-900/70 p-5 backdrop-blur-sm transition-colors duration-300 hover:border-accent-500/40 sm:p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent-500/15 text-accent-400">
                  <Medal className="h-5 w-5" />
                </span>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent-400">
                    {a.year}
                  </p>

                  <h3 className="mt-1 font-display text-base font-semibold uppercase tracking-wide text-white">
                    {a.title}
                  </h3>

                  <p className="mt-1.5 text-xs leading-relaxed text-navy-100/70">
                    {a.detail}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <ButtonLink to="/about" variant="outline-light">
            Full Academy Achievements
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= Testimonials ================= */

function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % TESTIMONIALS.length);
    }, 6000);

    return () => clearInterval(t);
  }, []);

  return (
    <section className="bg-navy-50 py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Testimonials"
            title="Words From Our Academy Family"
          />
        </Reveal>

        <Reveal delay={100}>
          <div className="relative mt-12 rounded-3xl bg-white p-6 pt-10 shadow-xl shadow-navy-900/5 sm:p-12">
            <Quote className="absolute -top-6 left-1/2 h-12 w-12 -translate-x-1/2 rounded-full bg-accent-500 p-3 text-white" />

            <div className="flex justify-center gap-1 text-gold-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>

            <div className="mt-6 grid items-center">
              {TESTIMONIALS.map((t, i) => (
                <figure
                  key={t.name}
                  className={`[grid-area:1/1] transition-all duration-700 ${i === index
                      ? 'translate-y-0 opacity-100'
                      : 'pointer-events-none translate-y-3 opacity-0'
                    }`}
                  aria-hidden={i !== index}
                >
                  <blockquote className="text-base leading-relaxed text-navy-700 sm:text-lg">
                    “{t.quote}”
                  </blockquote>

                  <figcaption className="mt-6 flex items-center justify-center gap-3">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-500 text-sm font-bold text-white ring-2 ring-accent-500/60"
                      aria-label={`${t.name} profile initials`}
                    >
                      {t.name
                        .split(' ')
                        .map((part) => part[0])
                        .join('')
                        .slice(0, 2)
                        .toUpperCase()}
                    </div>

                    <span className="text-left">
                      <span className="block text-sm font-bold text-navy-900">
                        {t.name}
                      </span>

                      <span className="block text-xs text-navy-500">
                        {t.detail}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className="mt-6 flex justify-center gap-2">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.name}
                  type="button"
                  aria-label={`Show testimonial ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${i === index
                      ? 'w-8 bg-accent-500'
                      : 'w-2.5 bg-navy-200 hover:bg-navy-300'
                    }`}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
/* ================= Gallery preview ================= */

function GalleryPreview() {
  return (
    <section className="bg-white py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Gallery"
            title="Moments That Define Us"
            description="A glimpse of training days, competition highs and everything in between."
          />
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-2.5 sm:mt-14 sm:gap-4 lg:grid-cols-4">
          {GALLERY.slice(0, 8).map((g, i) => (
            <Reveal key={g.image.base + g.category} delay={i * 50}>
              <PhotoFrame
                image={g.image}
                ratio={i === 0 || i === 5 ? 'aspect-square lg:aspect-[3/4]' : 'aspect-square'}
                width={700}
                label={g.category}
                className="rounded-xl"
              />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 text-center">
          <ButtonLink to="/gallery" variant="navy">
            View Full Gallery
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

/* ================= Enrolment CTA + contact info ================= */

function EnrolCta() {
  return (
    <section className="relative overflow-hidden bg-accent-600 py-14 sm:py-20 lg:py-24">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, transparent, transparent 24px, rgba(255,255,255,.6) 24px, rgba(255,255,255,.6) 26px)',
        }}
      />
      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-balance font-display text-[clamp(1.75rem,1.25rem+2.8vw,3rem)] font-semibold uppercase leading-tight tracking-wide text-white">
            Ready to Start Your Child&apos;s Journey?
          </h2>
          <p className="text-pretty mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base lg:text-lg">
            Places in every batch are limited so each athlete gets the attention they
            deserve. Enquire today and book a free trial session.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:mt-9 sm:gap-4">
            <ButtonAnchor
              href={`tel:${SITE.phoneHref}`}
              className="!bg-navy-950 !shadow-navy-950/30 hover:!bg-navy-900"
            >
              <Phone className="h-4 w-4" />
              Call {SITE.phoneDisplay}
            </ButtonAnchor>
            <ButtonLink
              to="/contact"
              variant="outline-light"
              className="!border-navy-950/60 !text-navy-950 hover:!bg-navy-950 hover:!text-white"
            >
              Enroll Online
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ContactStrip() {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {[
            {
              Icon: MapPin,
              title: 'Visit Us',
              lines: SITE.addressLines,
              href: SITE.addressHref,
            },
            {
              Icon: Phone,
              title: 'Call Us',
              lines: [SITE.phoneDisplay, 'Speak to our coaching team'],
              href: `tel:${SITE.phoneHref}`,
            },
            {
              Icon: Medal,
              title: 'Email Us',
              lines: [SITE.email, 'We reply within one working day'],
              href: `https://mail.google.com/mail/?view=cm&fs=1&to=${SITE.email}`,
            },
            {
              Icon: ClipboardList,
              title: 'Training Hours',
              lines: SITE.hours.map((h) => `${h.days}: ${h.time}`),
              href: null,
            },
          ].map(({ Icon, title, lines, href }) => {
            const cardContent = (
              <div className="h-full min-w-0 rounded-2xl border border-navy-100 p-5 transition-all duration-300 hover:border-accent-500/40 hover:shadow-lg hover:shadow-navy-900/5 sm:p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy-900 text-accent-400">
                  <Icon className="h-5 w-5" />
                </span>

                <h3 className="mt-4 font-display text-base font-semibold uppercase tracking-wide text-navy-900">
                  {title}
                </h3>

                {lines.map((line) => (
                  <p
                    key={line}
                    className="mt-1 text-sm leading-relaxed text-navy-600 [overflow-wrap:anywhere]"
                  >
                    {line}
                  </p>
                ))}
              </div>
            );

            return (
              <Reveal key={title}>
                {href ? (
                  <a
                    href={href}
                    target={
                      title === 'Visit Us' || title === 'Email Us'
                        ? '_blank'
                        : undefined
                    }
                    rel="noopener noreferrer"
                    className="block h-full cursor-pointer"
                  >
                    {cardContent}
                  </a>
                ) : (
                  cardContent
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
/* ================= Page ================= */

export default function Home() {
  return (
    <>
      <Hero />
      <Welcome />
      <ProgrammeShowcase />
      <WhyUs />
      <Highlights />
      <Achievements />
      <Testimonials />
      <GalleryPreview />
      <EnrolCta />
      <ContactStrip />
    </>
  );
}
