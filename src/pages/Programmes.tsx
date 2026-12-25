import { ArrowRight, CalendarClock, Users } from 'lucide-react';
import {
  ButtonAnchor,
  ButtonLink,
  PageHero,
  PhotoFrame,
  Reveal,
  SectionHeading,
} from '../components/ui';
import { IMAGES } from '../data/images';
import { PROGRAMMES } from '../data/content';
import { whatsappLink, FREE_CONSULTATION_MESSAGE } from '../data/site';

export default function Programmes() {
  const featured = PROGRAMMES.filter((p) => p.featured);
  const others = PROGRAMMES.filter((p) => !p.featured);

  return (
    <>
      <PageHero
        image={IMAGES.heroProgrammes}
        eyebrow="Programmes"
        title="A Sport for Every Child"
        description="Six structured programmes across two flagship sports and four more disciplines — each with clear age groups and a path from beginner to competitor."
      />

      {/* Flagship programmes */}
      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl space-y-14 px-4 sm:space-y-20 sm:px-6 lg:px-8">
          {featured.map((p, i) => (
            <Reveal key={p.id}>
              <div
                className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                  i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
                }`}
              >
                <PhotoFrame
                  image={p.image}
                  ratio="aspect-[4/3]"
                  width={1100}
                  className="rounded-2xl shadow-2xl shadow-navy-900/15"
                />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-accent-600">
                    {p.tagline}
                  </p>
                  <h2 className="mt-2 font-display text-[clamp(1.625rem,1.2rem+2vw,2.25rem)] font-semibold uppercase tracking-wide text-navy-900">
                    {p.name}
                  </h2>
                  <p className="mt-4 leading-relaxed text-navy-600">
                    {p.description}
                  </p>

                  <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl bg-navy-50 p-4">
                      <dt className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-navy-500">
                        <Users className="h-4 w-4 text-accent-600" />
                        Age Groups
                      </dt>
                      <dd className="mt-1.5 text-sm font-semibold text-navy-900">
                        {p.ageGroups}
                      </dd>
                    </div>
                    <div className="rounded-xl bg-navy-50 p-4">
                      <dt className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-navy-500">
                        <CalendarClock className="h-4 w-4 text-accent-600" />
                        Schedule
                      </dt>
                      <dd className="mt-1.5 text-sm font-semibold text-navy-900">
                        {p.schedule}
                      </dd>
                    </div>
                  </dl>

                  <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                    {p.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-sm text-navy-700"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500" />
                        {h}
                      </li>
                    ))}
                  </ul>

                  {p.link && (
                    <div className="mt-8">
                      <ButtonLink to={p.link}>
                        Explore {p.name}
                        <ArrowRight className="h-4 w-4" />
                      </ButtonLink>
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Other sports */}
      <section className="bg-navy-950 py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              tone="dark"
              eyebrow="More Sports"
              title="And Everything Else We Coach"
              description="Our flagship programmes are supported by four additional disciplines — the same coaching quality across the board."
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {others.map((p, i) => (
              <Reveal key={p.id} delay={i * 80}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-navy-900 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:ring-accent-500/50">
                  <PhotoFrame
                    image={p.image}
                    ratio="aspect-[4/3]"
                    width={700}
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-white">
                      {p.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-accent-400">
                      {p.ageGroups}
                    </p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-navy-100/75">
                      {p.description}
                    </p>
                    <p className="mt-4 flex items-center gap-2 text-xs text-navy-100/60">
                      <CalendarClock className="h-3.5 w-3.5 text-accent-500" />
                      {p.schedule}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Free Consultation */}
          <Reveal className="mt-12 rounded-2xl bg-navy-900 p-6 text-center ring-1 ring-white/10 sm:mt-14 sm:p-10 lg:p-12">
            <h3 className="font-display text-2xl font-semibold uppercase tracking-wide text-white">
              Not Sure Which Programme Is Right for Your Child?
            </h3>

            <p className="mx-auto mt-3 max-w-xl text-sm text-navy-100/75 sm:text-base">
              Book a free consultation with our coaching team. We'll understand
              your child's interests, age and fitness level and help you choose
              the most suitable programme.
            </p>

            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <ButtonAnchor
                href={whatsappLink(FREE_CONSULTATION_MESSAGE)}
              >
                Book a Free Consultation
              </ButtonAnchor>

              <ButtonLink to="/contact" variant="outline-light">
                Send an Enquiry
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
