import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { Link, useRoute } from '../router';
import { SITE } from '../../data/site';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/basketball', label: 'Basketball' },
  { to: '/skating', label: 'Skating' },
  { to: '/programmes', label: 'Programmes' },
  { to: '/coaches', label: 'Coaches' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/store', label: 'Store' },
  { to: '/contact', label: 'Contact' },
];

export function Header() {
  const route = useRoute();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Track page scrolling for header styling.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [route]);

  // Prevent background scrolling while the mobile menu is open.
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'bg-navy-950/95 shadow-lg shadow-navy-950/20 backdrop-blur-md'
          : 'bg-gradient-to-b from-navy-950/80 to-transparent'
      }`}
    >
      {/* Header top section */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:px-8">

        {/* Official Academy Logo */}
        <Link
          to="/"
          className="flex shrink-0 items-center gap-3"
          ariaLabel={SITE.name}
        >
          <img
            src="/images/academy-logo.png"
            alt="St Joseph Sports Academy"
            className="h-14 w-14 object-contain sm:h-16 sm:w-16"
          />

          <span className="flex flex-col leading-none">
            <span className="font-display text-2xl font-bold uppercase tracking-wide text-white sm:text-[26px]">
              St Joseph
            </span>
            <span className="mt-0.5 font-display text-xs font-semibold uppercase tracking-[0.22em] text-accent-400 sm:text-[13px]">
              Sports Academy
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-1 xl:flex"
          aria-label="Primary"
        >
          {NAV_ITEMS.map((item) => {
            const active =
              route === item.to ||
              (item.to === '/coaches' && route.startsWith('/coaches/'));

            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative rounded-md px-3 py-2 text-[13px] font-semibold uppercase tracking-wider transition-colors duration-200 ${
                  active
                    ? 'text-accent-400'
                    : 'text-navy-100/90 hover:text-white'
                }`}
              >
                {item.label}

                <span
                  className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-accent-500 transition-all duration-300 ${
                    active ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Desktop Enquire Button */}
        <div className="hidden items-center gap-3 xl:flex">
          <a
            href={`tel:${SITE.phoneHref}`}
            className="flex items-center gap-2 rounded-lg border-2 border-accent-500 px-4 py-2 text-[13px] font-bold uppercase tracking-wider text-accent-400 transition-all duration-300 hover:bg-accent-500 hover:text-white"
          >
            <Phone className="h-4 w-4" />
            Enquire
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="flex h-11 w-11 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10 xl:hidden"
        >
          {open ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      <nav
        className={`overflow-y-auto overscroll-contain border-t border-white/10 bg-navy-950/98 transition-[max-height] duration-300 ease-out xl:hidden ${
          open
            ? 'max-h-[calc(100dvh-4rem)] sm:max-h-[calc(100dvh-5rem)]'
            : 'max-h-0'
        }`}
        aria-label="Mobile"
        aria-hidden={!open}
      >
        <ul className="space-y-1 px-4 py-4">
          {NAV_ITEMS.map((item) => {
            const active =
              route === item.to ||
              (item.to === '/coaches' && route.startsWith('/coaches/'));

            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={`block rounded-lg px-4 py-3 text-sm font-semibold uppercase tracking-wider transition-colors ${
                    active
                      ? 'bg-accent-500/15 text-accent-400'
                      : 'text-navy-100/90 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}

          {/* Call to Enquire */}
          <li className="pt-2">
            <a
              href={`tel:${SITE.phoneHref}`}
              className="flex items-center justify-center gap-2 rounded-lg bg-accent-500 px-4 py-3 text-sm font-bold uppercase tracking-wider text-white"
            >
              <Phone className="h-4 w-4" />
              Call to Enquire
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
