'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Button from '../ui/Button';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // Scroll/animation state
  const [showNav, setShowNav] = useState(true);
  const [isAtTop, setIsAtTop] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const lastScrollY = useRef(0);
  const ticking = useRef(false);
  const SCROLL_THRESHOLD = 12; // 10-15px to prevent jitter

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
      >
        <div className="mx-auto px-4 sm:px-6 lg:px-15 py-2">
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
                <NavItem href="/" active>Home</NavItem>
                <NavItem href="/about">About us</NavItem>
                <NavItem href="/courses">Courses</NavItem>
                <NavItem href="/contact">Contact Us</NavItem>
              </ul>
              <Button className="px-4 py-2 rounded-full border border-white/20 text-sm font-medium transition-all duration-200 bg-white/10 backdrop-blur-md text-white hover:bg-white/20">
                Login
              </Button>
            </div>

            {/* Mobile: Logo and Hamburger Menu */}
            <div className="md:hidden flex items-center justify-between w-full  rounded-2xl px-4 bg-white/20 backdrop-blur-md border border-white/20">
              <Link href="/" aria-label="Go to homepage">
                <Image
                  src="/images/navbar/logo-Text.png"
                  alt="Pips Theory - Trading Education Platform"
                  width={120}
                  height={120}
                  priority
                />
              </Link>
              <h1 className="sr-only">Pips Theory - Trading Education Platform</h1>
              <button
                onClick={() => setIsMenuOpen(true)}
                className="text-white"
                aria-label="Open menu"
                aria-haspopup="true"
                aria-expanded={isMenuOpen}
                aria-controls="mobile-nav"
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {isMenuOpen && (
          <div
            id="mobile-nav"
            className="fixed inset-0 z-50 bg-slate-900/80 md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile menu"
          >
            <div className="flex justify-end p-4">
              <button
                onClick={() => setIsMenuOpen(false)}
                className="text-white"
                aria-label="Close menu"
              >
                <X size={28} />
              </button>
            </div>
            <ul className="flex flex-col items-center justify-center h-full space-y-8" role="list">
              <NavItem href="/">Home</NavItem>
              <NavItem href="/about">About us</NavItem>
              <NavItem href="/courses">Courses</NavItem>
              <NavItem href="/contact">Contact Us</NavItem>
            </ul>
            <Button className="mt-8 px-6 py-3 rounded-full border border-white/20 text-lg font-medium bg-white/10 text-white">
              Login
            </Button>
          </div>
        )}
        {/* Screen reader announcement for nav visibility */}
        <span className="sr-only" aria-live="polite" aria-atomic="true">
          {showNav ? 'Navigation bar shown' : 'Navigation bar hidden'}
        </span>
      </nav>
    </header>
  );
}

function NavItem({ href, children, active = false }: { href: string; children: React.ReactNode; active?: boolean }) {
  return (
    <li>
      <Link
        href={href}
        aria-current={active ? 'page' : undefined}
        className={`px-5 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${active ? 'bg-white/20 text-white shadow-lg' : 'text-gray-300 hover:text-white hover:bg-white/10'}`}
      >
        {children}
      </Link>
    </li>
  );
}
