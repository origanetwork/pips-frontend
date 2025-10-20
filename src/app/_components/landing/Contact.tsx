'use client';

import { useEffect, useRef, useState } from 'react';
import { Instagram, Youtube, Mail, MessageCircle, ArrowRight } from 'lucide-react';
import { gsap, useGSAP, registerScrollTrigger } from '@/lib/gsap';

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });

  // Refs and state for SVG drawing
  const sectionRef = useRef<HTMLElement | null>(null);
  const svgWrapRef = useRef<HTMLDivElement | null>(null);
  const [svgMarkup, setSvgMarkup] = useState<string | null>(null);
  const [scrollReady, setScrollReady] = useState(false);

  // Load ScrollTrigger and SVG asset on the client
  useEffect(() => {
    let canceled = false;
    (async () => {
      await registerScrollTrigger();
      if (!canceled) setScrollReady(true);
    })();
    fetch('/images/home/growth-1.svg')
      .then((res) => res.text())
      .then((text) => {
        if (!canceled) setSvgMarkup(text);
      })
      .catch((err) => console.error('Failed to load growth.svg', err));
    return () => {
      canceled = true;
    };
  }, []);

  // Animate drawing of the SVG paths on scroll
  useGSAP(
    () => {
      if (!sectionRef.current || !svgWrapRef.current || !svgMarkup || !scrollReady) return;
      const container = svgWrapRef.current;
      const svgEl = container.querySelector('svg') as SVGSVGElement | null;
      if (!svgEl) return;

      // Ensure responsive sizing of the inlined SVG
      svgEl.removeAttribute('width');
      svgEl.removeAttribute('height');
      (svgEl.style as CSSStyleDeclaration).width = '100%';
      (svgEl.style as CSSStyleDeclaration).height = 'auto';

      // Reveal the SVG from left to right on scroll using a clip-path
      gsap.set(svgWrapRef.current, { clipPath: 'inset(0 100% 0 0)' });

      gsap.to(svgWrapRef.current, {
        clipPath: 'inset(0 0% 0 0)',
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'center center',
          scrub: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [svgMarkup, scrollReady] }
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <section id='contact' ref={sectionRef as any} className="relative py-10 sm:py-10 overflow-visible" style={{
    }}>
      {/* Left Side Chart Placeholder */}
      <div className="absolute -left-40 top-[75%] -translate-y-1/2 md:top-[65%] lg:top-[60%] opacity-100">
        <div className="relative w-full h-full">
          {/* Chart bars */}
          <div
            ref={svgWrapRef}
            className="w-[600px] max-w-full"
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: svgMarkup ?? '' }}
          />
        </div>
      </div>

      <div className="mx-auto max-w-8xl px-2 lg:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-6xl mb-6">
            Contact us
          </h2>
        </div>

        {/* Contact Card */}
        <div className="relative max-w-7xl mx-auto">
          <div className="bg-[#DCE1FF] rounded-3xl p-[2px] backdrop-blur-md border border-purple-400/30 shadow-2xl min-h-[600px] overflow-hidden">
            <div className="bg-[#DCE1FF] rounded-3xl backdrop-blur-md min-h-[inherit]">
              <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[inherit] p-2">
                {/* Left Column - Combined for mobile, Info for desktop */}
                <div className="relative bg-gradient-to-br from-[#2B3990] to-[#2f3fa6] rounded-3xl p-8 sm:p-12 flex flex-col min-h-[inherit] overflow-hidden">
                  {/* Desktop: Contact Info */}
                  <div className="hidden lg:flex flex-col text-left gap-8 flex-1">
                    <div className="font-montserrat">
                      <h3 className="text-3xl font-bold text-white mb-4">Contact Information</h3>
                      <p className="text-white/70">Say something to start a live chat!</p>
                    </div>
                    <div className="flex flex-col my-auto gap-5">
                      <div className="flex items-center space-x-3">
                        <Instagram className="h-5 w-5 text-white/80" />
                        <span className="text-white/90">@pipstheory</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Youtube className="h-5 w-5 text-white/80" />
                        <span className="text-white/90">Pips Theory Official</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Mail className="h-5 w-5 text-white/80" />
                        <span className="text-white/90">support@pipstheory.com</span>
                      </div>
                    </div>
                    <div className="mt-auto pt-8 pb-2 flex items-center gap-3 justify-start">
                      <button className="w-10 h-10 bg-white/15 hover:bg-white/25 border border-white/20 rounded-full flex items-center justify-center transition-all duration-200">
                        <Instagram className="h-5 w-5 text-white" />
                      </button>
                      <button className="w-10 h-10 bg-white/15 hover:bg-white/25 border border-white/20 rounded-full flex items-center justify-center transition-all duration-200">
                        <Youtube className="h-5 w-5 text-white" />
                      </button>
                      <button className="w-10 h-10 bg-white/15 hover:bg-white/25 border border-white/20 rounded-full flex items-center justify-center transition-all duration-200">
                        <Mail className="h-5 w-5 text-white" />
                      </button>
                      <button className="w-10 h-10 bg-white/15 hover:bg-white/25 border border-white/20 rounded-full flex items-center justify-center transition-all duration-200">
                        <MessageCircle className="h-5 w-5 text-white" />
                      </button>
                    </div>
                  </div>

                  {/* Mobile: Contact Form */}
                  <div className="lg:hidden">
                    <form onSubmit={handleSubmit} className="flex-1 flex flex-col h-full ">
                      <div className="space-y-6 z-100">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <div>
                            <label htmlFor="firstNameMobile" className="block text-sm font-medium text-white/80 mb-2">First Name</label>
                            <input type="text" id="firstNameMobile" name="firstName" value={formData.firstName} onChange={handleInputChange} className="w-full px-0 py-3 border-0 border-b-2 border-white/30 bg-transparent text-white focus:border-white focus:outline-none focus:ring-0 transition-colors" required />
                          </div>
                          <div>
                            <label htmlFor="lastNameMobile" className="block text-sm font-medium text-white/80 mb-2">Last Name</label>
                            <input type="text" id="lastNameMobile" name="lastName" value={formData.lastName} onChange={handleInputChange} placeholder="Doe" className="w-full px-0 py-3 border-0 border-b-2 border-white/30 bg-transparent text-white focus:border-white focus:outline-none focus:ring-0 transition-colors" required />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <div>
                            <label htmlFor="emailMobile" className="block text-sm font-medium text-white/80 mb-2">Email</label>
                            <input type="email" id="emailMobile" name="email" value={formData.email} onChange={handleInputChange} className="w-full px-0 py-3 border-0 border-b-2 border-white/30 bg-transparent text-white focus:border-white focus:outline-none focus:ring-0 transition-colors" required />
                          </div>
                          <div>
                            <label htmlFor="phoneMobile" className="block text-sm font-medium text-white/80 mb-2">Phone Number</label>
                            <input type="tel" id="phoneMobile" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="+1 012 3456 789" className="w-full px-0 py-3 border-0 border-b-2 border-white/30 bg-transparent text-white focus:border-white focus:outline-none focus:ring-0 transition-colors" />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-white/80 mb-4">Select Subject?</label>
                          <div className="grid grid-cols-2 gap-4">
                            {['General Inquiry', 'General Inquiry', 'General Inquiry', 'General Inquiry'].map((option, index) => (
                              <label key={index} className="flex items-center">
                                <input type="radio" name="subject" value={option} checked={formData.subject === option && index === 0} onChange={handleInputChange} className="mr-3 text-indigo-400 focus:ring-indigo-300 w-4 h-4 bg-transparent border-white/50" />
                                <span className="text-sm text-white/80">{option}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="flex-1 flex flex-col mt-6">
                        <label htmlFor="messageMobile" className="block text-sm font-medium text-white/80 mb-2">Message</label>
                        <textarea id="messageMobile" name="message" value={formData.message} onChange={handleInputChange} placeholder="Write your message.." className="w-full flex-1 px-0 py-3 border-0 border-b-2 border-white/30 bg-transparent focus:border-white focus:outline-none focus:ring-0 transition-colors resize-none text-white" required />
                      </div>
                      <div className="flex justify-end pt-4 mt-auto z-10">
                        <button type="submit" className="bg-white/90 hover:bg-white text-gray-900 px-8 py-3 rounded-full flex items-center space-x-2 transition-all duration-200 transform hover:scale-105 font-medium">
                          <span>SEND MESSAGE</span>
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* Decorative Circles */}
                  <div className="absolute -bottom-20 -right-20 z-0">
                    <div className="relative">
                      <div className="w-50 h-50 absolute bottom-40 right-40 bg-purple-500/20 rounded-full z-0"></div>
                      <div className="absolute -bottom-2 -right-2 w-70 h-70 bg-purple-400/15 rounded-full z-0"></div>
                    </div>
                  </div>
                </div>

                {/* Right Column - Desktop Only Contact Form */}
                <div className="p-8 relative min-h-[inherit] hidden lg:flex flex-col my-auto">
                  <form onSubmit={handleSubmit} className="flex-1 flex flex-col">
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">First Name</label>
                          <input type="text" id="firstName" name="firstName" value={formData.firstName} onChange={handleInputChange} className="w-full px-0 py-3 border-0 border-b-2 border-gray-400 bg-transparent focus:border-indigo-500 focus:outline-none focus:ring-0 transition-colors text-gray-900" required />
                        </div>
                        <div>
                          <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 ">Last Name</label>
                          <input type="text" id="lastName" name="lastName" value={formData.lastName} onChange={handleInputChange} placeholder="Doe" className="w-full px-0 py-3 border-0 border-b-2 border-gray-400 bg-transparent focus:border-indigo-500 focus:outline-none focus:ring-0 transition-colors text-gray-900" required />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                          <input type="email" id="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full px-0 py-3 border-0 border-b-2 border-gray-400 bg-transparent focus:border-indigo-500 focus:outline-none focus:ring-0 transition-colors text-gray-900" required />
                        </div>
                        <div>
                          <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
                          <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="+1 012 3456 789" className="w-full px-0 py-3 border-0 border-b-2 border-gray-400 bg-transparent focus:border-indigo-500 focus:outline-none focus:ring-0 transition-colors text-gray-900" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-4">Select Subject?</label>
                        <div className="flex flex-wrap gap-8">
                          {['General Inquiry', 'Technical Support', 'Billing', 'Partnership'].map((option, index) => {
                            const id = option.toLowerCase().replace(/\s+/g, '-');
                            return (
                              <div key={index} className="inline-flex items-center">
                                {/* Radio circle */}
                                <label
                                  htmlFor={id}
                                  className="relative flex cursor-pointer items-center rounded-full p-3"
                                >
                                  <input
                                    id={id}
                                    name="subject"
                                    type="radio"
                                    value={option}
                                    checked={formData.subject === option}
                                    onChange={handleInputChange}
                                    className="before:content-[''] peer h-5 w-5 cursor-pointer appearance-none rounded-full border border-indigo-400 checked:border-indigo-500 transition-all before:absolute before:top-2/4 before:left-2/4 before:block before:h-12 before:w-12 before:-translate-y-2/4 before:-translate-x-2/4 before:rounded-full before:bg-indigo-500 before:opacity-0 before:transition-opacity hover:before:opacity-10"
                                  />
                                  <span className="absolute bg-indigo-600 w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></span>
                                </label>

                                {/* Label text */}
                                <label
                                  htmlFor={id}
                                  className="text-gray-600 cursor-pointer text-sm sm:text-base"
                                >
                                  {option}
                                </label>
                              </div>
                            );
                          })}
                        </div>

                      </div>
                    </div>
                    <div className="flex-1 flex flex-col mt-6">
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                      <textarea id="message" name="message" value={formData.message} onChange={handleInputChange} placeholder="Write your message.." className="w-full flex-1 px-0 py-3 border-0 border-b-2 border-gray-400 bg-transparent focus:border-indigo-500 focus:outline-none focus:ring-0 transition-colors resize-none text-gray-900" required />
                    </div>
                    <div className="flex justify-end pt-4 mt-auto">
                      <button type="submit" className="bg-gray-900 hover:bg-black text-white px-8 py-3 rounded-full flex items-center space-x-2 transition-all duration-200 transform hover:scale-105 font-medium">
                        <span>SEND MESSAGE</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



