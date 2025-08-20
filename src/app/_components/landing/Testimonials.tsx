'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import Image from 'next/image';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Rahul M",
    role: "Forex Trader",
    content: "Before joining Pips Theory, I was completely new to trading and overwhelmed by all the information online. Their structured course and simple explanations helped me understand the basics of Forex trading in my own language. Now, I confidently analyze charts and place trades with a proper strategy. Highly recommend for anyone starting out!",
    avatar: "https://picsum.photos/seed/rahul/100/100"
  },
  {
    id: 2,
    name: "Ayesha R",
    role: "Crypto Trader",
    content: "I've taken a few trading courses before, but Pips Theory stood out with its clear focus on real strategies and psychological discipline. The live trading sessions gave me practical insights I couldn't get elsewhere. Thanks to them, I now trade crypto with more confidence and better risk management.",
    avatar: "https://picsum.photos/seed/ayesha/100/100"
  },
  {
    id: 3,
    name: "Priya S",
    role: "Stock Market Investor",
    content: "The multilingual approach of Pips Theory made all the difference for me. Learning complex trading concepts in my native language helped me grasp them much faster. Their mentorship program is excellent, and I've seen consistent profits in my stock investments since completing their course.",
    avatar: "https://picsum.photos/seed/priya/100/100"
  },
  {
    id: 4,
    name: "Arjun K",
    role: "Day Trader",
    content: "What sets Pips Theory apart is their focus on practical application. The course doesn't just teach theory - they show you how to implement strategies in real market conditions. The risk management techniques alone have saved me thousands of dollars. Worth every penny!",
    avatar: "https://picsum.photos/seed/arjun/100/100"
  },
  {
    id: 5,
    name: "Sneha T",
    role: "Options Trader",
    content: "As a working professional, I needed a course that fit my schedule. Pips Theory's flexible learning approach and comprehensive materials made it possible for me to learn options trading while managing my job. Their support team is incredibly responsive and helpful.",
    avatar: "https://picsum.photos/seed/sneha/100/100"
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const prevTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const goToSlide = (index: number) => {
    if (isAnimating || index === currentIndex) return;
    setIsAnimating(true);
    setCurrentIndex(index);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const getVisibleTestimonials = () => {
    const visible = [];
    for (let i = 0; i < 2; i++) {
      const index = (currentIndex + i) % testimonials.length;
      visible.push(testimonials[index]);
    }
    return visible;
  };

  return (
    <section className="relative bg-gray-900 py-10 sm:py-10 overflow-hidden">
      {/* Background */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        <Image
          src="/images/home/graph.png"
          alt=""
          fill
          className="object-cover opacity-5"
          priority={false}
        />
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-gray-900 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-900 to-transparent"></div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="text-left mb-16 font-montserrat">
          <h2 className="text-xl font-bold tracking-tight text-white sm:text-5xl mb-6">
            Trusted by Aspiring Traders
          </h2>
          <p className="text-lg font-semibold leading-8 text-gray-300 max-w-4xl">
            Hear From Our Students: Real Stories, Real Success
          </p>
        </div>

        {/* Testimonials Container */}
        <div className="relative max-w-7xl mx-auto">

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {getVisibleTestimonials().map((testimonial, index) => (
              <div
                key={`${testimonial.id}-${currentIndex}`}
                className={`relative group transition-all duration-300 ${
                  isAnimating ? 'opacity-0 transform scale-95' : 'opacity-100 transform scale-100'
                }`}
              >
                {/* Card with gradient background */}
                <div className="relative bg-gradient-to-tr from-indigo-600/90 via-purple-600/80 to-indigo-500/90 rounded-2xl p-8 h-full backdrop-blur-md border border-white/20 shadow-2xl">
                  {/* Quote Icon */}
                  <div className="absolute top-6 right-6">
                    <Quote className="h-12 w-12 text-white/30" fill="currentColor" />
                  </div>
                  
                  {/* Content */}
                  <div className="relative z-10">
                    {/* Profile Section */}
                    <div className="flex items-center mb-6">
                      <div className="relative">
                        <Image
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          width={60}
                          height={60}
                          className="rounded-full border-2 border-white/30"
                        />
                      </div>
                      <div className="ml-4">
                        <h3 className="text-xl font-semibold text-white">
                          {testimonial.name}
                        </h3>
                        <p className="text-white/80 font-medium">
                          {testimonial.role}
                        </p>
                      </div>
                    </div>

                    {/* Testimonial Content */}
                    <blockquote className="text-white/95 leading-relaxed text-base">
                      "{testimonial.content}"
                    </blockquote>
                  </div>

                  {/* Gradient Overlay for depth */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-white/10 rounded-2xl pointer-events-none"></div>
                </div>
              </div>
            ))}
          </div>

          {/* Dots Indicator and Navigation Buttons */}
          <div className="flex justify-between items-center mt-12">

            <div className='w-25 h-10'>

              
            </div>
            {/* Dots Indicator - Center */}
            <div className="flex justify-center flex-1">
              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    disabled={isAnimating}
                    className={`w-3 h-3 rounded-full transition-all duration-200 ${
                      index === currentIndex
                        ? 'bg-indigo-400 scale-110'
                        : 'bg-white/30 hover:bg-white/50'
                    } disabled:cursor-not-allowed`}
                  />
                ))}
              </div>
            </div>

            {/* Navigation Buttons - Right Side */}
            <div className="flex space-x-3">
              <button
                onClick={prevTestimonial}
                disabled={isAnimating}
                className="w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed border border-white/20"
              >
                <ChevronLeft className="h-6 w-6 text-white" />
              </button>
              
              <button
                onClick={nextTestimonial}
                disabled={isAnimating}
                className="w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed border border-white/20"
              >
                <ChevronRight className="h-6 w-6 text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}