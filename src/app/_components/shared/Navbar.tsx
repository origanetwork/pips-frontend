'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { createPortal } from 'react-dom';

const navItems: { name: string; href: string }[] = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/#about' },
  { name: 'Courses', href: '/#courses' },
  { name: 'Contact', href: '/#contact' },
];

export default function Navbar() {
  // Scroll/animation state
  const [showNav, setShowNav] = useState(true);
  const [isAtTop, setIsAtTop] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const menuScope = useRef<HTMLDivElement | null>(null);
  const [activeHref, setActiveHref] = useState<string>('/')

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);
  const SCROLL_THRESHOLD = 12; // 10-15px to prevent jitter

  useEffect(() => {
    setMounted(true);
  }, []);

  // Track active nav (pathname/hash)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const updateActive = () => {
      const { hash, pathname } = window.location;
      if (hash) setActiveHref(`/${hash}`);
      else setActiveHref(pathname || '/');
    };
    updateActive();
    window.addEventListener('hashchange', updateActive);
    window.addEventListener('popstate', updateActive);
    return () => {
      window.removeEventListener('hashchange', updateActive);
      window.removeEventListener('popstate', updateActive);
    };
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const body = document.body;
    if (isMenuOpen) {
      body.classList.add('menu-open');
      body.style.overflow = 'hidden';
    } else {
      body.classList.remove('menu-open');
      body.style.overflow = '';
    }
    return () => {
      body.classList.remove('menu-open');
      body.style.overflow = '';
    };
  }, [isMenuOpen, mounted]);

  // Close on ESC
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Mobile menu items animation (slide from right)
  useGSAP(
    () => {
      if (!isMenuOpen) return;
      if (prefersReducedMotion) return;
      // Prepare and animate items
      gsap.set('.mobile-nav-item', { x: 48, opacity: 0 });
      gsap.to('.mobile-nav-item', {
        x: 0,
        opacity: 1,
        duration: 0.5,
        ease: 'power3.out',
        stagger: 0.08,
        delay: 0.15,
      });
    },
    { dependencies: [isMenuOpen, prefersReducedMotion], scope: menuScope }
  );

  useEffect(() => {
    // Respect prefers-reduced-motion
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePRM = () => setPrefersReducedMotion(mq.matches);
    updatePRM();
    mq.addEventListener?.('change', updatePRM);

    const handleScrollCompute = () => {
      const currentY = Math.max(window.scrollY || 0, 0); // clamp for iOS rubber-banding
      const delta = currentY - lastScrollY.current;
      const absDelta = Math.abs(delta);
      const atTop = currentY <= 0;

      setIsAtTop(atTop);

      // Always show navbar at the very top
      if (atTop) {
        setShowNav(true);
        lastScrollY.current = 0;
        return;
      }

      if (absDelta < SCROLL_THRESHOLD) {
        // Avoid jitter but keep baseline up-to-date
        lastScrollY.current = currentY;
        return;
      }

      if (prefersReducedMotion) {
        setShowNav(true);
      } else {
        // Scrolling down -> hide; up -> show
        setShowNav(delta <= 0);
      }

      lastScrollY.current = currentY;
    };

    const onScroll = () => {
      if (!ticking.current) {
        ticking.current = true;
        window.requestAnimationFrame(() => {
          handleScrollCompute();
          ticking.current = false;
        });
      }
    };

    const onResize = () => {
      const y = Math.max(window.scrollY || 0, 0);
      const atTop = y <= 0;
      setIsAtTop(atTop);
      if (atTop) setShowNav(true);
    };

    // Initial values
    lastScrollY.current = Math.max(window.scrollY || 0, 0);
    const startAtTop = lastScrollY.current <= 0;
    setIsAtTop(startAtTop);
    if (startAtTop) setShowNav(true);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      mq.removeEventListener?.('change', updatePRM);
    };
  }, [prefersReducedMotion]);

  // Dynamic classes
  const motionDuration = prefersReducedMotion ? 'duration-0' : 'duration-300';
  const baseNav = `fixed top-0 left-0 right-0 z-50 transform-gpu will-change-transform transition-transform ${motionDuration} ease-[cubic-bezier(0.4,0,0.2,1)] md:transition-all md:ease-in-out`;
  const translateClass = showNav ? 'translate-y-0' : '-translate-y-full';
  // Wrapper glass only on desktop (md+) and only when not at the top
  const wrapperTransition = prefersReducedMotion ? 'md:duration-0' : 'md:duration-300';
  const imgTransition = prefersReducedMotion ? 'duration-0' : 'duration-300';
  const glass = isAtTop
    ? `bg-transparent md:bg-transparent md:transition-all md:ease-in-out ${wrapperTransition}`
    : `bg-transparent md:backdrop-blur-[10px] md:bg-white/30 md:dark:bg-white/10 md:border-b md:border-white/20 md:shadow-[0_4px_16px_rgba(0,0,0,0.1)] md:transition-all md:ease-in-out ${wrapperTransition}`;

  return (
    <header>
      <nav
        className={`${baseNav} ${translateClass} ${glass}`}
        aria-label="Primary Navigation"
        aria-live="polite"
        style={{ transform: isMenuOpen ? 'none' : undefined }}
      >
        <div className={`mx-auto px-4 sm:px-6 lg:px-15 ${isMenuOpen ? 'menu-open py-2' : 'py-2'} overflow-visible`}>
          <div className="flex items-center justify-between">

            {/* Desktop: Logo, Nav, Login */}
            <div className="hidden md:flex items-center justify-between w-full">
              <div className="flex items-center space-x-1">
                <Link href="/" aria-label="Go to homepage">
                  <div className={`relative w-50 ${isAtTop ? 'h-30': 'h-20'}`}>
                    {/* Light logo shown at top */}
                    <Image
                      src="/images/navbar/logo-Text.png"
                      alt="Pips Theory - Trading Education Platform"
                      fill
                      priority
                      aria-hidden={!isAtTop}
                      className={`object-contain transition-opacity ease-in-out ${imgTransition} ${isAtTop ? 'opacity-100' : 'opacity-0'}`}
                    />
                    {/* White logo shown when scrolled */}
                    <Image
                      src="/images/navbar/pips-white.png"
                      alt="Pips Theory - Trading Education Platform"
                      fill
                      priority
                      aria-hidden={isAtTop}
                      className={`object-contain transition-opacity ease-in-out ${imgTransition} ${isAtTop ? 'opacity-0' : 'opacity-100'}`}
                    />
                  </div>
                </Link>
                <h1 className="sr-only">Pips Theory - Trading Education Platform</h1>
              </div>
              <ul
                className={`flex items-center space-x-2 rounded-xl p-4 transition-colors duration-300 ${
                  isAtTop
                    ? 'bg-white/20 backdrop-blur-md border border-white/20'
                    : 'bg-transparent border-transparent backdrop-blur-0'
                  }`}
                role="list"
              >
                {navItems.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="px-4 py-2 rounded-md text-base font-medium text-white transition-colors hover:bg-white/10"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="flex items-center space-x-4">
                <Link
                  href="/auth/login"
                  className="px-6 py-2 rounded-md text-base font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 transition-colors"
                >
                  Login
                </Link>
              </div>
            </div>

            <div className="md:hidden flex items-center justify-between w-full rounded-2xl px-4 bg-white/20 backdrop-blur-md border border-white/20">
              <Link href="/" aria-label="Go to homepage" className="z-20">
                <Image
                  src="/images/navbar/logo-Text.png"
                  alt="Pips Theory - Trading Education Platform"
                  width={120}
                  height={120}
                  priority
                />
              </Link> 
              {/* Mobile Menu */}
              <div className="menu-toggle-container">
                <div onClick={toggleMenu} className="menu-toggle mt-2" role="button" aria-label="Toggle menu">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                {mounted &&
                  createPortal(
                    <div
                      className={`fixed inset-0 z-40 md:hidden transition-all ${
                        prefersReducedMotion ? '' : 'duration-500'
                      } ${isMenuOpen ? 'opacity-100 backdrop-blur-xl' : 'opacity-0 pointer-events-none backdrop-blur-0'}`}
                      style={{ backgroundColor: isMenuOpen ? 'rgba(37, 99, 235, 0.25)' : 'transparent' }}
                      role="dialog"
                      aria-modal="true"
                      aria-label="Mobile menu"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {/* Content container to prevent closing when clicking inside */}
                      <div
                        ref={menuScope}
                        className="relative h-full w-full"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ul className="absolute left-6 right-10 top-28 flex flex-col gap-3">
                          {navItems.map((item) => (
                            <li key={item.name} className="mobile-nav-item">
                              <Link
                                href={item.href}
                                onClick={() => { setActiveHref(item.href); setIsMenuOpen(false); }}
                                aria-current={activeHref === item.href ? 'page' : undefined}
                                className={`block text-white text-3xl font-extrabold tracking-wide py-2 pl-3`}
                              >
                                <span className="flex items-center gap-3">
                                  <span
                                    className={`h-7 w-[3px] rounded bg-white/95 transition-transform duration-300 ease-out origin-top ${activeHref === item.href ? 'scale-y-100' : 'scale-y-0'}`}
                                  />
                                  <span className="leading-none uppercase font-montserrat">{item.name}</span>
                                </span>
                              </Link>
                            </li>
                          ))}
                          <li className="mobile-nav-item pt-2 pl-7">
                            <Link
                              href="/auth/login"
                              onClick={() => { setActiveHref('/auth/login'); setIsMenuOpen(false); }}
                              aria-current={activeHref === '/auth/login' ? 'page' : undefined}
                              className="inline-block text-white text-xl font-semibold px-8 py-2 rounded-md bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 "
                            >
                              Login
                            </Link>
                          </li>
                        </ul>
                      </div>
                    </div>,
                    document.body
                  )}
              </div>
            </div>

          </div>
        </div>

        {/* Screen reader announcement for nav visibility */}
        <span className="sr-only" aria-live="polite" aria-atomic="true">
          {showNav ? 'Navigation bar shown' : 'Navigation bar hidden'}
        </span>
      </nav>
    </header>
  );
}


