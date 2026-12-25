import {
  Compass,
  Eye,
  Medal,
  Target,
  Trophy,
  Users,
  ClipboardList,
} from 'lucide-react';
import { PageHero, PhotoFrame, Reveal, SectionHeading, ButtonLink } from '../components/ui';
import { IMAGES } from '../data/images';
import { ACHIEVEMENTS, STATS } from '../data/content';

const VALUES = [
  {
    Icon: Target,
    title: 'Our Mission',
    text: 'To give every child in our community access to professional-grade sports coaching — building fitness, skill and self-belief through structured, joyful training.',
  },
  {
    Icon: Eye,
    title: 'Our Vision',
    text: 'To be the region’s most trusted sports academy: a place where champions are made and, more importantly, where strong, disciplined young people are shaped.',
  },
  {
    Icon: Compass,
    title: 'Our Philosophy',
    text: 'Sport is the teacher. Every drill, defeat and victory is coached into a lesson on effort, humility and teamwork that carries far beyond the field of play.',
  },
];

export default function About() {
  return (
    <>
      <PageHero
        image={IMAGES.heroAbout}
        eyebrow="About Us"
        title="More Than a Sports Academy"
        description="For over a decade, St Joseph Sports Academy has helped young athletes discover what they are capable of — in sport and in life."
      />

      {/* Introduction */}
      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="Who We Are"
              title="Built by Coaches Who Care"
              description="St Joseph Sports Academy began with a simple idea: that great coaching changes lives. What started as a small weekend skating group has grown into a full sports academy serving hundreds of young athletes every week."
            />
            <div className="mt-6 space-y-4 text-navy-600">
              <p>
                Today we run structured programmes in roller skating and basketball as
                our flagship sports, alongside football, athletics, badminton and yoga.
                Every programme follows the same principle: small batches, certified
                coaches and a clear pathway from beginner to competition level.
              </p>
              <p>
                We are proud of our trophies — but prouder still of the discipline,
                confidence and sportsmanship our students carry out of every session.
              </p>
            </div>
            <dl className="mt-8 grid grid-cols-2 gap-4 sm:mt-10 sm:grid-cols-4 sm:gap-6">
              {STATS.map((s) => (
                <div key={s.label} className="border-l-2 border-accent-500 pl-3 sm:pl-4">
                  <dt className="font-display text-2xl font-semibold text-navy-900 sm:text-3xl">
                    {s.value}
                  </dt>
                  <dd className="mt-1 text-[11px] font-semibold uppercase tracking-widest text-navy-500 sm:text-xs">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={120}>
            <PhotoFrame
              image={IMAGES.bbCoachOutdoor}
              ratio="aspect-[4/5]"
              width={1000}
              className="rounded-2xl shadow-2xl shadow-navy-900/20"
            />
          </Reveal>
        </div>
      </section>

      {/* Mission / vision / philosophy */}
      <section className="bg-navy-950 py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              tone="dark"
              eyebrow="What Drives Us"
              title="Mission, Vision & Philosophy"
            />
          </Reveal>
          <div className="mt-10 grid gap-5 sm:mt-14 sm:gap-6 lg:grid-cols-3">
            {VALUES.map(({ Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 100}>
                <div className="h-full rounded-2xl border border-white/10 bg-navy-900 p-6 transition-colors duration-300 hover:border-accent-500/40 sm:p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-500/15 text-accent-400">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold uppercase tracking-wide text-white">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-100/75">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Training philosophy detail */}
      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <Reveal className="order-2 lg:order-1">
            <PhotoFrame
              image={IMAGES.bbKidsDrills}
              ratio="aspect-[4/3]"
              width={1100}
              className="rounded-2xl shadow-2xl shadow-navy-900/20"
            />
          </Reveal>
          <Reveal delay={120} className="order-1 lg:order-2">
            <SectionHeading
              align="left"
              eyebrow="Training Philosophy"
              title="How We Coach"
              description="Our method is simple and deliberate — four pillars that shape every session plan."
            />
            <ol className="mt-8 space-y-6">
              {[
                {
                  title: 'Fundamentals first',
                  text: 'Balance, grip, footwork and control are mastered before anything fancy is attempted.',
                },
                {
                  title: 'Progressive challenge',
                  text: 'Athletes train at the edge of their ability — stretched, never overwhelmed.',
                },
                {
                  title: 'Game intelligence',
                  text: 'We teach the “why” behind every drill so players think, not just repeat.',
                },
                {
                  title: 'Character in competition',
                  text: 'Winning with humility and losing with grace are coached as deliberately as technique.',
                },
              ].map((step, i) => (
                <li key={step.title} className="flex gap-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy-900 font-display text-base font-semibold text-accent-400">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold uppercase tracking-wide text-navy-900">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-navy-600">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Achievements */}
      <section className="bg-navy-50 py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Academy Achievements"
              title="Our Recent Honours"
              description="A few highlights from the academy's trophy cabinet and honour roll."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
            {ACHIEVEMENTS.map((a, i) => (
              <Reveal key={a.title + a.year} delay={i * 70}>
                <div className="h-full rounded-2xl border border-navy-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/40 hover:shadow-xl hover:shadow-navy-900/5 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy-900 text-accent-400">
                      {a.year === 'Ongoing' ? (
                        <Users className="h-5 w-5" />
                      ) : a.title.includes('Skating') ? (
                        <Medal className="h-5 w-5" />
                      ) : (
                        <Trophy className="h-5 w-5" />
                      )}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-navy-400">
                      {a.year}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold uppercase tracking-wide text-navy-900">
                    {a.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-600">{a.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 rounded-2xl bg-navy-950 p-6 text-center sm:mt-14 sm:p-10 lg:p-14">
            <ClipboardList className="mx-auto h-10 w-10 text-accent-400" />
            <h3 className="mt-4 font-display text-2xl font-semibold uppercase tracking-wide text-white sm:text-3xl">
              Want Your Name on This Wall?
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm text-navy-100/75 sm:text-base">
              Join one of our programmes and start writing your own chapter of the
              academy story.
            </p>
            <div className="mt-7">
              <ButtonLink to="/contact">Enrol Today</ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
