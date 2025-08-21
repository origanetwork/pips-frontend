import { GraduationCap, Target, BookOpen } from 'lucide-react';
import Image from 'next/image';

const features = [
  {
    name: 'Our Story',
    description: 'We started Pips Theory to help learners navigate Crypto, Forex, and Stock trading in their own language.',
    icon: BookOpen,
  },
  {
    name: 'Our Mission',
    description: 'We started Pips Theory to help aspiring traders break through the complexity of the markets.',
    icon: Target,
  },
  {
    name: 'Why Choose Us',
    description: 'We offer real strategies, hands-on learning, and multilingual support for an effective, personalized trading journey.',
    icon: GraduationCap,
  },
];

interface FeatureCardProps {
  feature: {
    name: string;
    description: string;
    icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  };
}

function FeatureCard({ feature }: FeatureCardProps) {
  return (
    <div className="relative group">
      {/* Card content */}
      <div className="relative bg-slate-800/80 border border-indigo-500/40 rounded-xl p-6 h-full backdrop-blur-md hover:border-indigo-400/60 hover:bg-slate-800/90 transition-all duration-300 shadow-2xl">
        
        
        <div className="flex items-center mb-4">
          <div className="flex-shrink-0">
            <feature.icon className="h-6 w-6 text-indigo-400" aria-hidden={true} />
          </div>
          <h3 className="ml-3 text-lg font-semibold text-white">{feature.name}</h3>
        </div>
        <p className="text-gray-300 leading-relaxed mb-4">{feature.description}</p>
        <a href="#" className="text-indigo-400 hover:text-indigo-300 transition-colors duration-200 font-medium">
          Learn more
        </a>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section className="relative bg-gray-900 py-16 sm:py-15">
      {/* Background image with fade effects */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        <Image
          src="/images/home/graph.png"
          alt=""
          fill
          className="object-cover opacity-5"
          priority={false}
        />
        {/* Top fade */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-gray-900 to-transparent"></div>
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-900 to-transparent"></div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header Section - Single Column */}
        <div className="px-6 lg:px-10">
          <div className="max-w-4xl text-left">
            <h2 className="text-xl  font-montserrat font-semibold leading-7 tracking-widest text-white ">ABOUT US</h2>
          </div>
        </div>

        {/* Description Section - Two Column Grid Layout */}
        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:grid-cols-2 lg:items-start">
          <div className="px-6 lg:px-10 lg:pr-4">
            <div className="relative isolate">
               <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              To empower new traders through multilingual, strategy-driven trading education
            </p>
            </div>
          </div>

          <div className="px-6 lg:px-10 lg:pl-4">
            <div className="relative isolate">
              <p className="text-lg leading-8 text-gray-300">
              Pips Theory is a next-gen EdTech platform built for aspiring traders who want to master Crypto, Forex, and Stock markets with clarity and confidence. Whether you&apos;re just getting started or trying to make sense of charts, we’re here to simplify your trading journey.              </p>
            </div>
          </div>
        </div>

        {/* Cards Section - Full Width Centered with Unified Glow */}
        <div className="mt-20">
          <div className="mx-auto max-w-6xl relative group">
            {/* Single rectangular glow background for all cards */}
            <div className="absolute -inset-8 bg-gradient-to-r from-indigo-500/30  via-[#6F7DD1]/40 to-indigo-500/30 rounded-3xl blur-2xl opacity-60 transition-all duration-500"></div>
            
            {/* Additional inner glow for more depth */}
            <div className="absolute -inset-4 bg-gradient-to-r from-indigo-400/20 via-purple-400/25 to-indigo-400/20 rounded-2xl blur-lg opacity-80 group-hover:opacity-100 transition-all duration-300"></div>
            
            <div className="relative grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <FeatureCard key={feature.name} feature={feature} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}