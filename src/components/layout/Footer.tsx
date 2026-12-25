import { Clock, Facebook, Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import { Link } from '../router';
import { SITE } from '../../data/site';
import { PROGRAMMES } from '../../data/content';

export function Footer() {
  return (
    <footer className="bg-navy-950 text-navy-100">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <img
                   src="/images/academy-logo.png"
                    alt="St Joseph Sports Academy Logo"
                      className="h-11 w-11 rounded-lg object-contain"
                  />
              <span className="flex flex-col leading-tight">
                <span className="font-display text-base font-semibold uppercase tracking-[0.18em] text-white">
                  St Joseph
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-accent-400">
                  Sports Academy
                </span>
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-navy-100/70">
              {SITE.tagline} Professional coaching in roller skating, basketball and
              more — helping young athletes become their best, on and off the court.
            </p>

            <div className="mt-6 flex gap-3">
              {[
                { href: SITE.socials.instagram, Icon: Instagram, label: 'Instagram' },
                { href: SITE.socials.facebook, Icon: Facebook, label: 'Facebook' },
                { href: SITE.socials.youtube, Icon: Youtube, label: 'YouTube' },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-navy-100/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-500 hover:bg-accent-500 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-white">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                { to: '/about', label: 'About Us' },
                { to: '/programmes', label: 'Programmes' },
                { to: '/coaches', label: 'Coaches' },
                { to: '/gallery', label: 'Gallery' },
                { to: '/store', label: 'Online Store' },
                { to: '/contact', label: 'Contact & Enquiry' },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-navy-100/70 transition-colors hover:text-accent-400"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programmes */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-white">
              Our Sports
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {PROGRAMMES.slice(0, 5).map((p) => (
                <li key={p.id}>
                  <Link
                    to={p.link ?? '/programmes'}
                    className="text-navy-100/70 transition-colors hover:text-accent-400"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-white">
              Reach Us
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-navy-100/70">

              {/* Clickable Google Maps Address */}
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                <a
                  href={SITE.addressHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-accent-400"
                >
                  {SITE.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </a>
              </li>

              {/* Clickable Phone Number */}
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                <a href={`tel:${SITE.phoneHref}`} className="hover:text-accent-400">
                  {SITE.phoneDisplay}
                </a>
              </li>

              {/* Clickable Gmail Address */}
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                <a
                   href={SITE.emailHref}
                    target="_blank"
                   rel="noopener noreferrer"
                  className="break-all hover:text-accent-400"
                >
                {SITE.emailDisplay}
                </a>
              </li>

              {/* Academy Working Hours */}
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" />
                <span>
                  {SITE.hours.map((h) => (
                    <span key={h.days} className="block">
                      {h.days}: {h.time}
                    </span>
                  ))}
                </span>
              </li>

            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-8 text-center text-xs text-navy-100/50 sm:mt-14 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p className="uppercase tracking-[0.16em] sm:tracking-[0.2em]">{SITE.tagline}</p>
        </div>
      </div>
    </footer>
  );
}