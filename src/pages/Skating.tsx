import { Check, Gauge, HeartPulse, Medal, Wind } from 'lucide-react';
import {
  ButtonAnchor,
  ButtonLink,
  PageHero,
  PhotoFrame,
  Reveal,
  SectionHeading,
} from '../components/ui';
import { IMAGES } from '../data/images';
import { whatsappLink } from '../data/site';

const SKATING_WHATSAPP_MESSAGE =
  "Hello SJSA, I'm interested in enrolling my child in your Roller Skating Programme. Please share the available batches, training timings, fees and beginner-level details. Thank you!";

const LEVELS = [
  {
    title: 'Beginner Training',
    tag: 'First steps on wheels',
    points: [
      'Falling safely, standing and balance drills',
      'Gliding, stopping and controlled turning',
      'Fun obstacle courses that build confidence',
      'Full safety-gear habit from the very first class',
    ],
  },
  {
    title: 'Advanced Training',
    tag: 'Speed, technique, racing',
    points: [
      'Speed technique, cornering and race starts',
      'Endurance and interval training on the track',
      'Slalom and agility tracks for precision',
      'District and state competition preparation',
    ],
  },
];

const PERKS = [
  {
    Icon: Gauge,
    title: 'Balance & Coordination',
    text: 'Skating develops balance and body control faster than almost any other sport.',
  },
  {
    Icon: HeartPulse,
    title: 'Full-Body Fitness',
    text: 'Legs, core and heart all work together in every session — great low-impact conditioning.',
  },
  {
    Icon: Medal,
    title: 'A Real Competitive Path',
    text: 'From club timing trials to district and state championships, progress is always measurable.',
  },
  {
    Icon: Wind,
    title: 'Confidence & Courage',
    text: 'Few moments match a child’s face the first time they glide freely on their own.',
  },
];

export default function Skating() {
  return (
    <>
      <PageHero
        image={IMAGES.heroSkating}
        eyebrow="Skating Programme"
        title="Glide. Speed. Soar."
        description="From a nervous first glide to the roar of a race-day finish — our skating programme takes children all the way."
      />

      {/* Introduction */}
      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <Reveal delay={120} className="order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
              <PhotoFrame
                image={IMAGES.skPractice}
                ratio="aspect-[3/4]"
                width={700}
                className="row-span-2 rounded-2xl shadow-xl shadow-navy-900/15"
              />
              <PhotoFrame
                image={IMAGES.skUrban}
                ratio="aspect-square"
                width={600}
                className="rounded-2xl shadow-xl shadow-navy-900/15"
              />
              <PhotoFrame
                image={IMAGES.skCones}
                ratio="aspect-square"
                width={600}
                className="rounded-2xl shadow-xl shadow-navy-900/15"
              />
            </div>
          </Reveal>

          <Reveal className="order-1 lg:order-2">
            <SectionHeading
              align="left"
              eyebrow="The Programme"
              title="Skating at SJSA"
              description="Roller skating is our founding sport and still our most loved. Children train on a dedicated skating track with certified coaches who specialise in safety-first progression — every new skill is built on the one before it, so confidence grows as fast as ability."
            />
            <ul className="mt-8 space-y-4">
              {[
                'Dedicated skating track with timing equipment',
                'Separate beginner and advanced batches',
                'Helmet, knee and elbow protection required always',
                'Regular timing trials to track every child’s progress',
              ].map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-500/10 text-accent-600">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  <span className="text-navy-700">{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-4">
              <ButtonAnchor href={whatsappLink(SKATING_WHATSAPP_MESSAGE)}>
                Enquire on WhatsApp
              </ButtonAnchor>
              <ButtonLink to="/contact" variant="ghost">
                Enquiry Form
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Beginner & advanced */}
      <section className="bg-navy-950 py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              tone="dark"
              eyebrow="Training Levels"
              title="Beginner to Advanced"
              description="Two clear stages of training, with skaters moved up as soon as they are ready."
            />
          </Reveal>
          <div className="mt-10 grid gap-6 sm:mt-14 lg:grid-cols-2">
            {LEVELS.map((level, i) => (
              <Reveal key={level.title} delay={i * 120}>
                <div className="flex h-full flex-col overflow-hidden rounded-2xl bg-navy-900 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:ring-accent-500/50">
                  <div className="relative">
                    <PhotoFrame
                      image={i === 0 ? IMAGES.skGroup : IMAGES.skTrack}
                      ratio="aspect-[16/10] sm:aspect-[16/8]"
                      width={1000}
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-900 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 sm:bottom-4 sm:left-6 sm:right-6">
                      <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-accent-400">
                        {level.tag}
                      </p>
                      <h3 className="font-display text-xl font-semibold uppercase tracking-wide text-white sm:text-2xl">
                        {level.title}
                      </h3>
                    </div>
                  </div>
                  <ul className="flex-1 space-y-3 p-6 sm:p-8">
                    {level.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-navy-100/80">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" strokeWidth={3} />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-navy-50 py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Why Skating"
              title="What Skating Gives Back"
            />
          </Reveal>
          <div className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {PERKS.map(({ Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 80}>
                <div className="h-full rounded-2xl bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-900/5 sm:p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-accent-400">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-base font-semibold uppercase tracking-wide text-navy-900">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-600">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14">
            <div className="grid gap-4 sm:grid-cols-3">
              {[IMAGES.skRace, IMAGES.skAdjust, IMAGES.skGear].map((image) => (
                <PhotoFrame
                  key={image.base}
                  image={image}
                  ratio="aspect-[4/3]"
                  width={800}
                  className="rounded-2xl shadow-lg shadow-navy-900/10"
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Enquiry CTA */}
      <section className="bg-accent-600 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold uppercase tracking-wide text-white sm:text-4xl">
              Ready to Roll?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/85">
              Beginner batches fill quickly each term. Message us on WhatsApp or send an
              enquiry and we will place your child in the right group.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <ButtonAnchor
                href={whatsappLink(SKATING_WHATSAPP_MESSAGE)}
                className="!bg-navy-950 !shadow-navy-950/30 hover:!bg-navy-900"
              >
                WhatsApp Enquiry
              </ButtonAnchor>
              <ButtonLink
                to="/contact"
                variant="outline-light"
                className="!border-navy-950/60 !text-navy-950 hover:!bg-navy-950 hover:!text-white"
              >
                Online Enquiry Form
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
