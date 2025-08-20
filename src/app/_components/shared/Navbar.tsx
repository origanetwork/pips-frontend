'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Button from '../ui/Button';

export default function  Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent" aria-label="Primary Navigation">
        <div className="mx-auto px-4 sm:px-6 lg:px-15 py-2">
          <div className="flex items-center justify-between">

            {/* Desktop: Logo, Nav, Login */}
            <div className="hidden md:flex items-center justify-between w-full">
              <div className="flex items-center space-x-1">
                <Link href="/" aria-label="Go to homepage">
                  <Image
                    src="/images/navbar/logo-Text.png"
                    alt="Pips Theory - Trading Education Platform"
                    width={180}
                    height={180}
                    priority
                  />
                </Link>
                <h1 className="sr-only">Pips Theory - Trading Education Platform</h1>
              </div>
              <ul className="flex items-center space-x-2 bg-white/20 backdrop-blur-md rounded-xl p-4 border border-white/20" role="list">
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
            <div className="md:hidden flex items-center justify-between w-full bg-white/20 backdrop-blur-md rounded-2xl px-4 border border-white/20">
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
            className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-lg md:hidden"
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
