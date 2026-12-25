import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BadgeCheck,
  Briefcase,
  Clock,
  Globe,
  GraduationCap,
  MapPin,
  Medal,
  Sparkles,
  Trophy,
  User,
  UserCheck,
  Users,
} from 'lucide-react';
import { Link, navigate, useRoute } from '../components/router';
import { ButtonLink, PageHero, Reveal, SectionHeading } from '../components/ui';
import { COACHES, type Coach } from '../data/content';
import { IMAGES, imgSrc, type StockImage } from '../data/images';

function CoachPortrait({
  image,
  alt,
  className = '',
}: {
  image: StockImage;
  alt: string;
  className?: string;
}) {
  const candidates = [
    ...(image.localPaths ?? []),
    imgSrc(image.base, 800),
  ];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
  }, [image.base]);

  const src = candidates[Math.min(index, candidates.length - 1)];

  return (
    <img
      src={src}
      alt={alt}
      onError={() => {
        if (index < candidates.length - 1) {
          setIndex((i) => i + 1);
        }
      }}
      className={className}
    />
  );
}

function OverviewItem({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Briefcase;
  label: string;
  value: string;
}) {
  return (
    <div className="flex min-w-0 items-start gap-3">
      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent-500" />
      <div className="min-w-0">
        <p className="text-[11px] font-bold uppercase tracking-wider text-navy-900">
          {label}
        </p>
        <p className="mt-0.5 text-sm text-navy-600">{value}</p>
      </div>
    </div>
  );
}

function CoachProfileView({ coach }: { coach: Coach }) {
  return (
    <div className="mx-auto max-w-6xl">
      {/* Top navigation & quick coach switcher */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/coaches"
          className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-navy-800 transition-colors hover:text-accent-600"
        >
          <ArrowLeft className="h-4 w-4 text-accent-500" />
          Back to all Coaches
        </Link>

        <div className="flex flex-wrap items-center gap-2" role="navigation" aria-label="Select coach">
          {COACHES.map((item) => {
            const active = item.slug === coach.slug;
            return (
              <button
                key={item.slug}
                type="button"
                onClick={() => navigate(`/coaches/${item.slug}`)}
                aria-pressed={active}
                className={`min-h-[38px] rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider transition-all ${
                  active
                    ? 'bg-accent-500 text-white shadow-sm shadow-accent-500/25'
                    : 'border border-navy-200 bg-white text-navy-700 hover:border-accent-400 hover:text-accent-600'
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 2-column profile layout */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Profile Summary Card */}
        <aside className="overflow-hidden rounded-2xl border border-accent-200/80 bg-white shadow-sm lg:col-span-4">
          <div className="h-1.5 w-full bg-accent-500" />

          <div className="px-5 pb-6 pt-7 text-center sm:px-6 sm:pb-7 sm:pt-8">
            <div className="mx-auto h-44 w-44 overflow-hidden rounded-full bg-accent-500 p-1.5 shadow-md min-[400px]:h-52 min-[400px]:w-52 sm:h-56 sm:w-56">
              <CoachPortrait
                key={coach.slug}
                image={coach.image}
                alt={`${coach.name} — ${coach.role}`}
                className="h-full w-full rounded-full object-cover object-top"
              />
            </div>

            <h2 className="mt-5 font-display text-2xl font-semibold uppercase tracking-wide text-accent-500 sm:text-[26px]">
              {coach.name}
            </h2>
            <p className="mt-1 text-base font-bold text-navy-900">{coach.role}</p>

            <span className="mt-3 inline-block rounded-full bg-navy-100/80 px-4 py-1 text-xs font-medium text-navy-700">
              {coach.primarySport}
            </span>

            <p className="mt-4 flex items-center justify-center gap-1.5 text-sm font-medium text-navy-700">
              <MapPin className="h-4 w-4 text-accent-500" />
              {coach.location}
            </p>

            <div className="mt-6">
              <ButtonLink to="/contact" className="w-full max-w-[220px]">
                Book a Session
              </ButtonLink>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 border-t border-navy-100 px-4 py-4 sm:gap-4 sm:px-6 sm:py-5">
            <div className="flex min-w-0 items-start gap-2 sm:gap-2.5">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent-500" />
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-navy-400">
                  {coach.age ? 'Age' : 'Experience'}
                </p>
                <p className="mt-0.5 text-sm font-medium text-navy-800">
                  {coach.age ?? coach.overview.experience}
                </p>
              </div>
            </div>

            <div className="flex min-w-0 items-start gap-2 sm:gap-2.5">
              <Users className="mt-0.5 h-5 w-5 shrink-0 text-accent-500" />
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-navy-400">
                  Gender
                </p>
                <p className="mt-0.5 text-sm font-medium text-navy-800">{coach.gender}</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Right Details Column */}
        <div className="space-y-6 lg:col-span-8">
          {/* Professional Overview */}
          <div className="overflow-hidden rounded-2xl border border-accent-200/80 bg-white shadow-sm">
            <div className="flex items-center gap-2.5 border-b border-navy-100 px-5 py-4 sm:px-6">
              <Briefcase className="h-5 w-5 text-accent-500" />
              <h3 className="font-display text-base font-semibold uppercase tracking-wide text-navy-900">
                Professional Overview
              </h3>
            </div>

            <div className="grid gap-5 p-5 sm:grid-cols-2 sm:gap-6 sm:p-6 md:grid-cols-3">
              <OverviewItem
                icon={UserCheck}
                label="Field of Coaching"
                value={coach.overview.fieldOfCoaching}
              />
              <OverviewItem
                icon={Sparkles}
                label="Specialization"
                value={coach.overview.specialization}
              />
              <OverviewItem
                icon={Globe}
                label="Mode of Work"
                value={coach.overview.modeOfWork}
              />
              <OverviewItem
                icon={Award}
                label="Position"
                value={coach.overview.position}
              />
              <OverviewItem
                icon={Medal}
                label="Experience"
                value={coach.overview.experience}
              />
              <OverviewItem
                icon={Trophy}
                label="Key Milestone"
                value={coach.overview.highlight}
              />
            </div>
          </div>

          {/* About Coach */}
          <div className="overflow-hidden rounded-2xl border border-accent-200/80 bg-white shadow-sm">
            <div className="flex items-center gap-2.5 border-b border-navy-100 px-5 py-4 sm:px-6">
              <User className="h-5 w-5 text-accent-500" />
              <h3 className="font-display text-base font-semibold uppercase tracking-wide text-navy-900">
                About Coach
              </h3>
            </div>

            <div className="p-5 sm:p-6">
              <div className="space-y-4 text-sm leading-relaxed text-navy-700 sm:text-[15px]">
                {coach.about.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <ul className="mt-6 space-y-2.5 border-t border-navy-100 pt-5">
                {coach.qualifications.map((q) => (
                  <li
                    key={q}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-navy-700"
                  >
                    <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" />
                    {q}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AllCoachesGrid() {
  return (
    <div className="mx-auto max-w-7xl">
      <Reveal>
        <SectionHeading
          eyebrow="Meet the Team"
          title="The Coaching Staff"
          description="Select a coach to view their full professional overview, coaching philosophy and credentials."
        />
      </Reveal>

      <div className="mt-10 grid gap-6 sm:mt-14 sm:gap-8 md:grid-cols-2">
        {COACHES.map((coach, i) => (
          <Reveal key={coach.slug} delay={(i % 2) * 100}>
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-accent-200/70 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/60 hover:shadow-xl hover:shadow-navy-900/10">
              <div className="h-1 w-full bg-accent-500" />
              <div className="flex flex-1 flex-col p-5 sm:p-7 xl:flex-row xl:items-start xl:gap-7">
                <Link
                  to={`/coaches/${coach.slug}`}
                  ariaLabel={`View ${coach.name}'s profile`}
                  className="mx-auto block h-44 w-44 shrink-0 overflow-hidden rounded-full bg-accent-500 p-1.5 shadow-md min-[400px]:h-48 min-[400px]:w-48 sm:h-52 sm:w-52 xl:mx-0"
                >
                  <CoachPortrait
                    key={coach.slug}
                    image={coach.image}
                    alt={`${coach.name} — ${coach.role}`}
                    className="h-full w-full rounded-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>

                <div className="mt-5 flex flex-1 flex-col text-center xl:mt-0 xl:text-left">
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent-600">
                    {coach.primarySport}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold uppercase tracking-wide text-navy-900">
                    <Link
                      to={`/coaches/${coach.slug}`}
                      className="transition-colors hover:text-accent-600"
                    >
                      {coach.name}
                    </Link>
                  </h3>
                  <p className="text-sm font-semibold text-navy-600">{coach.role}</p>
                  <p className="mt-2.5 flex items-center justify-center gap-2 text-xs text-navy-600 xl:justify-start">
                    <Medal className="h-3.5 w-3.5 shrink-0 text-accent-500" />
                    {coach.experience}
                  </p>

                  <ul className="mt-4 flex-1 space-y-1.5 border-t border-navy-100 pt-4 text-left">
                    {coach.qualifications.map((q) => (
                      <li
                        key={q}
                        className="flex items-start gap-2 text-xs leading-relaxed text-navy-700"
                      >
                        <BadgeCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-500" />
                        {q}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap items-center justify-center gap-3 pt-1 xl:justify-start">
                    <Link
                      to={`/coaches/${coach.slug}`}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-accent-500 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-all hover:bg-accent-600"
                    >
                      View Profile
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      to="/contact"
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-navy-200 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-navy-700 transition-colors hover:border-navy-900 hover:text-navy-900"
                    >
                      Book a Session
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export default function Coaches() {
  const route = useRoute();
  const slug = route.startsWith('/coaches/')
    ? route.slice('/coaches/'.length)
    : '';
  const matchedCoach = slug ? COACHES.find((c) => c.slug === slug) : undefined;
  const showAll = !matchedCoach;

  return (
    <>
      <PageHero
        image={IMAGES.heroCoaches}
        eyebrow="Our Team"
        title="Coaches Who Build Champions"
        description="Certified, experienced and genuinely invested in every child who trains under them."
      />

      <section className="bg-navy-50/40 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {showAll ? (
            <AllCoachesGrid />
          ) : (
            <CoachProfileView coach={matchedCoach} />
          )}
        </div>
      </section>

      {/* Coaching standards */}
      <section className="bg-navy-950 py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              tone="dark"
              eyebrow="Our Standards"
              title="What Every SJSA Coach Commits To"
            />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {[
              {
                title: 'Certified & Verified',
                text: 'Formal coaching certification in their sport, plus background verification and child-safety training.',
              },
              {
                title: 'Always Learning',
                text: 'Coaches attend regular development workshops to keep methods current and effective.',
              },
              {
                title: 'Athlete-First',
                text: 'Encouragement over criticism, long-term development over short-term wins.',
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 90}>
                <div className="h-full rounded-2xl border border-white/10 bg-navy-900 p-8 text-center">
                  <GraduationCap className="mx-auto h-9 w-9 text-accent-400" />
                  <h3 className="mt-4 font-display text-lg font-semibold uppercase tracking-wide text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-100/75">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <ButtonLink to="/contact">Train With Our Team</ButtonLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
