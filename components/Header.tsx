'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon';
import { useQuote } from './QuoteProvider';
import { CATEGORIES, MENU_LIMIT } from '@/data/services';

const SECTIONS = ['rooms', 'projects', 'process', 'faq'] as const;
const NAV = [
  { href: '/#rooms', label: 'Find by room', id: 'rooms' },
  { href: '/#projects', label: 'Projects', id: 'projects' },
  { href: '/#process', label: 'How it works', id: 'process' },
  { href: '/#faq', label: 'FAQs', id: 'faq' },
];
// Pages with a dark photo banner at the top. Everything else starts light, so the header is solid.
const DARK_TOP = new Set(['/', '/maintenance', '/repair-list', '/contact', '/get-a-quote', ...CATEGORIES.map((c) => '/' + c.slug)]);
const SERVICE_PAGES = new Set(['/maintenance', '/repair-list', ...CATEGORIES.map((c) => '/' + c.slug)]);

const navItem =
  'relative flex w-full items-center justify-between gap-1.5 border-t border-line py-4 text-[1.38rem] leading-[1.3] font-[575] tracking-[-0.016em] ' +
  'xl:w-auto xl:justify-start xl:border-0 xl:py-3 xl:text-[clamp(1rem,1.1vw,1.15rem)] xl:max-3xl:text-[clamp(0.88rem,1.42vw,1rem)] xl:tracking-[-0.005em] ' +
  'xl:after:absolute xl:after:bottom-0.5 xl:after:left-0 xl:after:h-0.5 xl:after:w-full xl:after:origin-left xl:after:scale-x-0 xl:after:bg-orange xl:after:transition-transform xl:after:duration-300 xl:after:ease-fx ' +
  'xl:hover:after:scale-x-100 xl:[&[aria-current]]:after:scale-x-100 aria-expanded:xl:after:scale-x-100';

export function Header() {
  const pathname = usePathname();
  const { openQuote } = useQuote();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [active, setActive] = useState<string>('');
  const hoverTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const hoverOpened = useRef(false);
  const mast = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const isHome = pathname === '/';
  const solid = scrolled || menuOpen || !DARK_TOP.has(pathname);

  // Solid header after scrolling, plus scroll-spy on the home page.
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 52);
        if (!isHome) return;
        const current = [...SECTIONS, 'services', 'reviews']
          .map((id) => document.getElementById(id))
          // A hidden section (Reviews while it is empty) has no size, and would count as being at the top.
          .filter((el): el is HTMLElement => !!el && el.offsetHeight > 0 && el.getBoundingClientRect().top <= 135)
          .sort((a, b) => b.getBoundingClientRect().top - a.getBoundingClientRect().top)[0];
        setActive(current?.id ?? '');
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [isHome]);

  // Close menus when the page changes, on Escape and when the screen size changes.
  const [shownPath, setShownPath] = useState(pathname);
  if (shownPath !== pathname) {
    setShownPath(pathname);
    setMenuOpen(false);
    setDropOpen(false);
  }
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (dropOpen) {
        setDropOpen(false);
        toggle.current?.focus();
      } else if (menuOpen) {
        setMenuOpen(false);
        burger.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (!t.closest('[data-navgroup]')) setDropOpen(false);
      if (!mast.current?.contains(t)) setMenuOpen(false);
    };
    const mq = matchMedia('(max-width: 980px)');
    const onChange = () => setMenuOpen(false);
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    mq.addEventListener('change', onChange);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
      mq.removeEventListener('change', onChange);
    };
  }, [dropOpen, menuOpen]);

  const desktopHover = () => matchMedia('(min-width: 981px) and (hover: hover) and (pointer: fine)').matches;
  const closeAll = () => {
    setMenuOpen(false);
    setDropOpen(false);
  };
  const quote = () => {
    closeAll();
    openQuote();
  };
  const servicesCurrent = SERVICE_PAGES.has(pathname) || (isHome && (active === 'services' || active === 'reviews'));

  return (
    <>
      {menuOpen && (
        <div
          id="menu-backdrop"
          aria-hidden="true"
          className="fixed inset-0 z-[15] animate-dim touch-none bg-[#0c0d0b99] xl:hidden"
          onClick={() => {
            closeAll();
            burger.current?.focus();
          }}
        />
      )}
      <header
        ref={mast}
        id="mast"
        onBlur={(e) => {
          const next = e.relatedTarget as HTMLElement | null;
          if (next && !mast.current?.contains(next)) closeAll();
          else if (next && !next.closest('[data-navgroup]')) setDropOpen(false);
        }}
        className={`fixed inset-x-0 top-0 z-20 transition-[background-color,box-shadow,color] duration-300 ${
          solid ? 'bg-paper text-ink shadow-[0_1px_0_#00000017]' : 'text-white'
        }`}
      >
        <div
          className={`wrap flex items-center justify-between border-b transition-[height] duration-300 ease-fx xl:grid xl:grid-cols-[1fr_auto_1fr] ${
            solid ? 'h-[4.15rem] border-transparent md:h-[4.5rem]' : 'h-nav border-white/25'
          }`}
        >
          <Link href="/" aria-label="Fixura home" className="inline-flex min-h-11 items-center gap-[0.32rem] justify-self-start text-[1.56rem] leading-none font-[740] tracking-[-0.042em] min-[386px]:text-[1.8rem] md:gap-2 md:text-[2.25rem] xl:max-3xl:text-[1.9rem]">
            <Image src="/assets/brand/fixura.svg" alt="" width={44} height={44} className="size-[1.13em] md:size-[1.16em]" priority />
            Fixura
          </Link>

          <nav
            id="navigation"
            aria-label="Main"
            className={`absolute inset-x-0 top-full max-h-[calc(100dvh-var(--nav-size))] overflow-auto overscroll-contain bg-paper px-[var(--frame)] pb-7 text-ink shadow-[0_18px_28px_#0001] xl:static xl:flex xl:max-h-none xl:items-center xl:gap-[clamp(1.1rem,2.28vw,2.7rem)] xl:max-3xl:gap-[clamp(0.9rem,1.75vw,1.6rem)] xl:overflow-visible xl:bg-transparent xl:p-0 xl:text-inherit xl:shadow-none ${
              menuOpen ? 'block' : 'hidden xl:flex'
            } ${solid ? '' : 'xl:[&>a]:text-glow xl:[&_#services-toggle]:text-glow'}`}
          >
            <Link href="/" className={navItem} aria-current={isHome && !active ? 'page' : undefined} onClick={closeAll}>
              Home
            </Link>
            <div
              data-navgroup
              className="xl:static"
              onMouseEnter={() => {
                if (!desktopHover()) return;
                clearTimeout(hoverTimer.current);
                if (!dropOpen) {
                  setDropOpen(true);
                  hoverOpened.current = true;
                }
              }}
              onMouseLeave={() => {
                if (!desktopHover()) return;
                hoverTimer.current = setTimeout(() => {
                  setDropOpen(false);
                  hoverOpened.current = false;
                }, 220);
              }}
            >
              <button
                ref={toggle}
                id="services-toggle"
                type="button"
                className={navItem}
                aria-controls="dropdown"
                aria-expanded={dropOpen}
                aria-current={servicesCurrent ? 'page' : undefined}
                onClick={() => {
                  if (hoverOpened.current) {
                    hoverOpened.current = false;
                    return;
                  }
                  setDropOpen((v) => !v);
                }}
              >
                Services
                <Icon name="down" className={`size-[1.4rem] transition-transform xl:size-4 ${dropOpen ? 'rotate-180' : ''}`} />
              </button>
              <div
                id="dropdown"
                hidden={!dropOpen}
                className="w-full animate-arrive pb-5 text-ink xl:absolute xl:inset-x-0 xl:top-[calc(100%+0.5rem)] xl:mx-auto xl:max-h-[calc(100vh-var(--nav-size)-1.5rem)] xl:w-[min(calc(100%-2*var(--frame)),1680px)] xl:overflow-auto xl:overscroll-contain xl:rounded-[20px] xl:bg-paper xl:px-[clamp(1.5rem,2.2vw,2.3rem)] xl:pt-[clamp(1.5rem,2.2vw,2.3rem)] xl:pb-[clamp(1rem,1.4vw,1.4rem)] xl:shadow-[0_18px_60px_#08090924]"
              >
                <div className="grid grid-cols-2 gap-x-4 xl:grid-cols-5 xl:gap-x-[1.3rem] xl:gap-y-[1.6rem]">
                  {CATEGORIES.map((c) => (
                    <div key={c.slug}>
                      <Link
                        href={`/${c.slug}`}
                        onClick={closeAll}
                        aria-current={pathname === '/' + c.slug ? 'page' : undefined}
                        className="flex min-h-11 items-center gap-2 border-line py-3 text-[1.05rem] leading-[1.2] font-[680] tracking-[-0.02em] transition-colors hover:text-rust [&[aria-current]]:text-rust xl:mb-2.5 xl:min-h-0 xl:border-b xl:pt-0 xl:pb-3 xl:text-base"
                      >
                        <Icon name={c.icon} className="size-[1.15rem] text-rust" />
                        {c.name}
                      </Link>
                      <ul className="hidden xl:block">
                        {c.items.slice(0, MENU_LIMIT).map((i) => (
                          <li key={i.id}>
                            <Link href={`/${c.slug}#${i.id}`} onClick={closeAll} className="block py-[0.3rem] text-[0.92rem] leading-[1.3] font-medium tracking-[-0.01em] text-[#43463f] transition hover:translate-x-0.5 hover:text-rust">
                              {i.name}
                            </Link>
                          </li>
                        ))}
                        <li>
                          <Link
                            href={`/${c.slug}#services`}
                            onClick={closeAll}
                            aria-label={`View all ${c.name.charAt(0).toLowerCase() + c.name.slice(1)}`}
                            className="mt-1 inline-flex border-b-[1.5px] border-orange pb-px text-[0.92rem] font-[650]"
                          >
                            View all
                          </Link>
                        </li>
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex flex-col items-start gap-x-8 gap-y-3.5 rounded-[14px] bg-[#efebe4] px-5 py-4 xl:mt-7 xl:flex-row xl:flex-wrap xl:items-center xl:justify-between">
                  <p className="m-0 text-[0.95rem]">Not sure what you need? Describe the problem and we’ll point you to the right team.</p>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
                    {[
                      ['/maintenance', 'Maintenance & repairs'],
                      ['/repair-list', 'Build a repair list'],
                    ].map(([href, label]) => (
                      <Link key={href} href={href} onClick={closeAll} className="inline-flex min-h-11 items-center text-[0.95rem] font-[620] underline decoration-orange decoration-[1.5px] underline-offset-[0.3em] xl:min-h-0">
                        {label}
                      </Link>
                    ))}
                    <button type="button" className="btn btn-orange min-h-11 gap-2 px-[1.15rem] py-[0.55rem] text-[0.92rem]" onClick={quote}>
                      <Icon name="chat" />
                      Book now
                    </button>
                  </div>
                </div>
              </div>
            </div>
            {NAV.map((n) => (
              <a key={n.id} href={n.href} className={navItem} aria-current={isHome && active === n.id ? 'location' : undefined} onClick={closeAll}>
                {n.label}
              </a>
            ))}
            <Link href="/contact" className={navItem} aria-current={pathname === '/contact' ? 'page' : undefined} onClick={closeAll}>
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-[0.65rem] justify-self-end md:gap-[0.95rem]">
            <button
              type="button"
              className={`btn min-h-11 gap-[0.6rem] px-[0.8rem] py-[0.53rem] text-[0.875rem] min-[386px]:px-4 min-[386px]:text-[0.9rem] md:min-h-[2.96rem] md:px-[1.4rem] md:py-[0.72rem] md:text-[0.94rem] xl:max-3xl:px-[1.1rem] ${
                solid ? 'btn-ink' : 'btn-pale'
              }`}
              onClick={quote}
            >
              <Icon name="chat" className="hidden md:block xl:max-2xl:hidden" />
              Book now
            </button>
            <button
              ref={burger}
              id="burger"
              type="button"
              className={`flex size-11 flex-col items-center justify-center gap-1.5 rounded-full border xl:hidden ${solid ? 'border-[#19191855]' : 'border-white/45'}`}
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
              aria-controls="navigation"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className={`h-[1.5px] w-[18px] bg-current transition-transform ${menuOpen ? 'translate-y-[3.75px] rotate-45' : ''}`} />
              <span className={`h-[1.5px] w-[18px] bg-current transition-transform ${menuOpen ? '-translate-y-[3.75px] -rotate-45' : ''}`} />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
