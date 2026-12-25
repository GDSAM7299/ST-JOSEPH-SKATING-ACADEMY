import { ArrowRight, Check, Info, Package, ShoppingCart, Truck, Wrench } from 'lucide-react';
import { ButtonLink, PageHero, PhotoFrame, Reveal, SectionHeading } from '../components/ui';
import { IMAGES } from '../data/images';
import { STORE_CATEGORIES } from '../data/content';

const PERKS = [
  {
    Icon: Wrench,
    title: 'Coach-Fitted Gear',
    text: 'Skates and equipment sized and safety-checked by the coaches who train your child.',
  },
  {
    Icon: Package,
    title: 'Trusted Brands',
    text: 'Only training-grade equipment we would use in our own sessions.',
  },
  {
    Icon: Truck,
    title: 'Academy Pickup',
    text: 'Order online and collect at the academy counter during training hours.',
  },
];

export default function Store() {
  return (
    <>
      <PageHero
        image={IMAGES.heroStore}
        eyebrow="Online Store"
        title="Gear Up Like a Champion"
        description="Quality equipment and official academy merchandise — handpicked by our coaching team."
      />

      <section className="bg-white py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Shop Categories"
              title="What You'll Find in the Store"
              description="Browse our three main departments. Full online shopping with payments and delivery arrives in the next phase of the academy platform."
            />
          </Reveal>

          <div className="mt-10 grid gap-6 sm:mt-16 sm:gap-8 lg:grid-cols-3">
            {STORE_CATEGORIES.map((cat, i) => (
              <Reveal key={cat.name} delay={i * 100}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-navy-100 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-accent-500/40 hover:shadow-xl hover:shadow-navy-900/10">
                  <div className="relative">
                    <PhotoFrame image={cat.image} ratio="aspect-[4/3]" width={800} />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent" />
                    <h3 className="absolute bottom-4 left-5 right-5 font-display text-xl font-semibold uppercase tracking-wide text-white sm:left-6">
                      {cat.name}
                    </h3>
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-7">
                    <p className="text-sm leading-relaxed text-navy-600">{cat.description}</p>
                    <ul className="mt-5 flex-1 space-y-2.5">
                      {cat.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-navy-700">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" strokeWidth={3} />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6">
                      <ButtonLink to="/contact" variant="ghost" className="w-full">
                        Register Interest
                        <ArrowRight className="h-4 w-4" />
                      </ButtonLink>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Coming soon */}
      <section className="bg-navy-950 py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-3xl bg-gradient-to-br from-navy-900 to-navy-800 p-6 text-center ring-1 ring-white/10 sm:p-12 lg:p-16">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-accent-500/15 text-accent-400">
                <ShoppingCart className="h-8 w-8" />
              </span>
              <h2 className="mt-6 font-display text-3xl font-semibold uppercase tracking-wide text-white sm:text-4xl">
                Full Store Coming Soon
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-navy-100/75 sm:text-base">
                This storefront is the first step of our academy shop. In the next phase
                you will be able to browse every product, pay online and have gear ready
                for collection at your child’s next session. Until then, register your
                interest and we will notify you the moment it opens.
              </p>
              <div className="mt-8">
                <ButtonLink to="/contact">
                  Notify Me When Open
                  <ArrowRight className="h-4 w-4" />
                </ButtonLink>
              </div>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {PERKS.map(({ Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 80}>
                <div className="h-full rounded-2xl border border-white/10 bg-navy-900 p-7">
                  <Icon className="h-7 w-7 text-accent-400" />
                  <h3 className="mt-4 font-display text-base font-semibold uppercase tracking-wide text-white">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-100/75">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10">
            <div className="flex items-start gap-3 rounded-xl border border-gold-500/30 bg-gold-500/10 p-5 text-sm text-navy-100/85">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" />
              <p>
                Prices and stock availability will be published when the full store
                launches. Current academy families can ask at the front desk for
                equipment needs in the meantime.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
