import { Check, Dumbbell, Target, Users, Zap } from 'lucide-react';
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

const BASKETBALL_WHATSAPP_MESSAGE =
  "Hello SJSA, I'm interested in enrolling my child in your Basketball Programme. Please share the available batches, training timings, fees and age-group details. Thank you!";

const BENEFITS = [
  {
    Icon: Zap,
    title: 'Explosive Athleticism',
    text: 'Sprinting, jumping and lateral movement build fast-twitch strength that benefits every sport.',
  },
  {
    Icon: Users,
    title: 'True Teamwork',
    text: 'Five players, one ball — basketball teaches spacing, trust and communication like few sports can.',
  },
  {
    Icon: Target,
    title: 'Focus Under Pressure',
    text: 'Reading defences and making split-second decisions sharpens concentration and composure.',
  },
  {
    Icon: Dumbbell,
    title: 'Lifelong Fitness',
    text: 'A high-energy game that builds endurance, coordination and healthy habits for life.',
  },
];

const TRAINING = [
  {
    title: 'Fundamentals Squad',
    level: 'Under 10 · Under 13',
    points: ['Ball-handling and passing basics', 'Shooting form from day one', 'Fun small-sided games'],
  },
  {
    title: 'Development Squad',
    level: 'Under 16',
    points: ['Positional skills and footwork', 'Team offence & defence concepts', 'Match-situation scrimmages'],
  },
  {
    title: 'Competition Squad',
    level: 'Selection based',
    points: ['Advanced tactics and conditioning', 'District & state tournament play', 'Individual performance tracking'],
  },
];

export default function Basketball() {
  return (
    <>
      <PageHero
        image={IMAGES.heroBasketball}
        eyebrow="Basketball Programme"
        title="Train Hard. Play Smart. Win Together."
        description="A complete basketball pathway — from a child's first dribble to competitive, championship-level play."
      />

      {/* Introduction */}
      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow="The Programme"
              title="Basketball at SJSA"
              description="Our basketball programme develops complete players: confident ball-handlers, intelligent movers and disciplined teammates. Sessions blend technical drills, tactical teaching and plenty of game play — because skills only matter when you can use them under pressure."
            />
            <ul className="mt-8 space-y-4">
              {[
                'Three age-group squads with clear progression criteria',
                'Weekly match-situation scrimmages on full and half court',
                'Strength, agility and conditioning built into every week',
                'Selection pathways to district and state level competition',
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
              <ButtonAnchor href={whatsappLink(BASKETBALL_WHATSAPP_MESSAGE)}>
                Enquire on WhatsApp
              </ButtonAnchor>
              <ButtonLink to="/contact" variant="ghost">
                Enquiry Form
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={120} className="grid grid-cols-2 gap-2.5 sm:gap-4">
            <PhotoFrame
              image={IMAGES.bbDunk}
              ratio="aspect-[3/4]"
              width={700}
              className="row-span-2 rounded-2xl shadow-xl shadow-navy-900/15"
            />
            <PhotoFrame
              image={IMAGES.bbIndoor}
              ratio="aspect-square"
              width={600}
              className="rounded-2xl shadow-xl shadow-navy-900/15"
            />
            <PhotoFrame
              image={IMAGES.bbKidsCamp}
              ratio="aspect-square"
              width={600}
              className="rounded-2xl shadow-xl shadow-navy-900/15"
            />
          </Reveal>
        </div>
      </section>

      {/* Training programmes */}
      <section className="bg-navy-950 py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              tone="dark"
              eyebrow="Squads"
              title="Training Programmes"
              description="Every player is placed in the squad that fits their age and ability — with a visible pathway upward."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 sm:mt-14 sm:gap-6 lg:grid-cols-3">
            {TRAINING.map((t, i) => (
              <Reveal key={t.title} delay={i * 100}>
                <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-navy-900 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/50 sm:p-8">
                  <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-accent-400">
                    {t.level}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold uppercase tracking-wide text-white">
                    {t.title}
                  </h3>
                  <ul className="mt-5 flex-1 space-y-3">
                    {t.points.map((point) => (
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
              eyebrow="Why Basketball"
              title="Benefits Beyond the Buzzer"
              description="Basketball is one of the best all-round development sports a young person can play."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {BENEFITS.map(({ Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 80}>
                <div className="h-full rounded-2xl bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-900/5 sm:p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-500 text-white">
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
        </div>
      </section>

      {/* Photo strip */}
      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          {[IMAGES.bbNight, IMAGES.bbCoachTeam, IMAGES.bbAction].map((image, i) => (
            <Reveal key={image.base} delay={i * 80}>
              <PhotoFrame
                image={image}
                ratio="aspect-[4/3]"
                width={800}
                className="rounded-2xl shadow-lg shadow-navy-900/10"
              />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Enquiry CTA */}
      <section className="bg-navy-950 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold uppercase tracking-wide text-white sm:text-4xl">
              Join the Basketball Programme
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-navy-100/80">
              New players are welcome at any point in the season. Message us to arrange a
              free trial session for your child.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <ButtonAnchor href={whatsappLink(BASKETBALL_WHATSAPP_MESSAGE)}>
                WhatsApp Enquiry
              </ButtonAnchor>
              <ButtonLink to="/contact" variant="outline-light">
                Online Enquiry Form
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
