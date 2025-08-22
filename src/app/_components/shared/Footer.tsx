import { Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';
import Image from 'next/image';

const footerLinks = {
  company: [
    { name: 'About us', href: '#' },
    { name: 'Contact us', href: '#' },
    { name: 'Blogs', href: '#' }
  ],
  quickLinks: [
    { name: 'Courses', href: '#' },
    { name: 'Mentorship', href: '#' },
    { name: 'Free Resources', href: '#' }
  ],
  support: [
    { name: 'Getting Started', href: '#' },
    { name: 'Help Center', href: '#' },
    { name: 'Report a Bug', href: '#' }
  ]
};

const socialLinks = [
  { name: 'Facebook', icon: Facebook, href: '#' },
  { name: 'Twitter', icon: Twitter, href: '#' },
  { name: 'Instagram', icon: Instagram, href: '#' },
  { name: 'LinkedIn', icon: Linkedin, href: '#' },
  { name: 'YouTube', icon: Youtube, href: '#' }
];

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-r from-[#4749B2] via-[#1F2053] to-[#1F2053]">
      <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <div className="grid sm:grid-cols-3 md:grid-cols-5 gap-8 lg:grid-cols-5">
          {/* Company Info */}
          <div className="col-span-3 sm:col-span-3 md:col-span-2 lg:col-span-2">
            <div className="flex items-center mb-6">
              <div className="flex items-center">
                <div className="w-12 h-10 flex items-center justify-center">
                 <Image src="/images/navbar/piplogo.svg" alt="Logo" width={200} height={200} />
                </div>
                <div>
                  <div className="text-white font-bold leading-6 text-2xl mt-2">PIPS</div>
                  <div className="text-white font-bold text-2xl -mt-2">THEORY</div>
                </div>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              Pips Theory is your trusted learning platform for mastering Forex, Crypto, and Stock trading. Learn in your language, trade with confidence.
            </p>
            
            {/* Social Media Icons */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-1">
            <h3 className="text-white font-semibold text-lg mb-6">Company</h3>
            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-1">
            <h3 className="text-white font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-4">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="lg:col-span-1">
            <h3 className="text-white font-semibold text-lg mb-6">Support</h3>
            <ul className="space-y-4">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 Pips Theory
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                All Rights Reserved
              </a>
              <span className="text-gray-400">|</span>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                Terms and Conditions
              </a>
              <span className="text-gray-400">|</span>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-200">
                Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
