import { BadgeCheck, GraduationCap, Medal } from 'lucide-react';
import { ButtonLink, PageHero, PhotoFrame, Reveal, SectionHeading } from '../components/ui';
import { IMAGES } from '../data/images';
import { COACHES } from '../data/content';

export default function Coaches() {
  return (
    <>
      <PageHero
        image={IMAGES.heroCoaches}
        eyebrow="Our Team"
        title="Coaches Who Build Champions"
        description="Certified, experienced and genuinely invested in every child who trains under them."
      />

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Meet the Team"
              title="The Coaching Staff"
              description="Every SJSA coach is certified in their sport and trained in child-safe coaching practice."
            />
          </Reveal>

          <div className="mt-16 grid gap-8 md:grid-cols-2">
            {COACHES.map((coach, i) => (
              <Reveal key={coach.name} delay={(i % 2) * 100}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy-100 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/40 hover:shadow-xl hover:shadow-navy-900/10 sm:flex-row">
                  <PhotoFrame
                    image={coach.image}
                    ratio="aspect-[4/3] sm:w-44 sm:shrink-0 sm:aspect-auto"
                    width={600}
                    imgClassName="group-hover:scale-105"
                  />
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-accent-600">
                      {coach.sport}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-semibold uppercase tracking-wide text-navy-900">
                      {coach.name}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-navy-500">{coach.role}</p>
                    <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-navy-600">
                      <Medal className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-500" />
                      {coach.experience}
                    </p>
                    <ul className="mt-4 flex-1 space-y-2 border-t border-navy-100 pt-4">
                      {coach.qualifications.map((q) => (
                        <li key={q} className="flex items-start gap-2 text-xs leading-relaxed text-navy-700">
                          <BadgeCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-600" />
                          {q}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Coaching standards */}
      <section className="bg-navy-950 py-20 sm:py-24">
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
