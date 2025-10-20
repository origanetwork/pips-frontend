"use client";

import { Play, ArrowRight } from 'lucide-react';

const sampleLessons = [
  {
    title: 'Introduction to Indian Stock Markets',
    subtitle: 'From Indian Market Mastery',
    category: 'Demo Class',
    videoPlaceholder: 'indian stock market',
    lectureNumber: 'Lecture 1',
    buttonText: 'Coming Soon'
  },
  {
    title: 'Introduction to Forex trading',
    subtitle: 'From Forex Trading Mastery',
    category: 'Demo Class',
    videoPlaceholder: 'forex trading',
    lectureNumber: 'Lecture 1',
    buttonText: 'View Sample Lecture'
  },
  {
    title: 'Introduction to Crypto Currency',
    subtitle: 'From Crypto Currency Mastery',
    category: 'Demo Class',
    videoPlaceholder: 'crypto currency',
    lectureNumber: 'Lecture 1',
    buttonText: 'Coming Soon'
  }
];

export default function Lession() {
  return (
    <section className="relative py-10 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center font-montserrat mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-6xl mb-6">
            Watch Sample Lessons
          </h2>
          <p className="text-xl leading-8 text-gray-300 max-w-4xl mx-auto">
            Get a preview of our expert-led courses with these free demo classes. Experience our teaching methodology before enrolling.
          </p>
        </div>

        {/* Lessons Grid */}
        <div className="mt-20">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {sampleLessons.map((lesson) => (
                <div key={lesson.title} className="relative group">
                  <div className="relative bg-slate-800/80 border border-indigo-500/40 rounded-xl overflow-hidden backdrop-blur-md hover:border-indigo-400/60 hover:bg-slate-800/90 transition-all duration-300 shadow-2xl">
                    
                    {/* Video Placeholder */}
                    <div className="relative aspect-video bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center">
                      {/* Video Background with overlay text */}
                      <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 to-purple-600/20"></div>
                      
                      {/* Placeholder content */}
                      <div className="relative z-10 text-center">
                        <div className="text-4xl font-bold text-white/80 mb-2 capitalize">
                          {lesson.videoPlaceholder}
                        </div>
                        <div className="text-lg text-white/60 font-medium">
                          {lesson.lectureNumber}
                        </div>
                      </div>
                      
                      {/* Play Button */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center hover:bg-white cursor-pointer group-hover:scale-110 transform transition-all duration-200">
                          <Play className="h-8 w-8 text-indigo-600 ml-1" fill="currentColor" />
                        </div>
                      </div>
                      
                      {/* Demo Class Badge */}
                      <div className="absolute top-4 left-4">
                        <span className="bg-indigo-600 text-white text-sm font-medium px-3 py-1 rounded-full">
                          {lesson.category}
                        </span>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-6">
                      {/* Title */}
                      <h3 className="text-xl font-semibold text-white mb-2 line-clamp-2">
                        {lesson.title}
                      </h3>
                      
                      {/* Subtitle */}
                      <p className="text-gray-400 text-sm mb-6">
                        {lesson.subtitle}
                      </p>

                      {/* View Sample Lecture Button */}
                      <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center group">
                        {lesson.buttonText}
                        <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
