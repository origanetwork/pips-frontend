import { TrendingUp, DollarSign, Bitcoin, Clock, Users, BookOpen, ArrowRight } from 'lucide-react';
import Image from 'next/image';

const courses = [
  {
    title: 'Indian Stock Market Mastery',
    description: 'Complete guide to Indian equity markets, fundamental and technical analysis, portfolio management',
    icon: TrendingUp,
    hours: '40+ Hours',
    students: '5,000+',
    modules: '12 Modules',
    features: [
      'NSE & BSE Trading Strategies',
      'Fundamental Analysis',
      'Technical Indicators'
    ]
  },
  {
    title: 'Forex Trading Excellence',
    description: 'Complete guide to Indian equity markets, fundamental and technical analysis, portfolio management',
    icon: DollarSign,
    hours: '50+ Hours',
    students: '5,000+',
    modules: '12 Modules',
    features: [
      'NSE & BSE Trading Strategies',
      'Fundamental Analysis',
      'Technical Indicators'
    ]
  },
  {
    title: 'Cryptocurrency Revolution',
    description: 'Complete guide to Indian equity markets, fundamental and technical analysis, portfolio management',
    icon: Bitcoin,
    hours: '50+ Hours',
    students: '5,000+',
    modules: '12 Modules',
    features: [
      'NSE & BSE Trading Strategies',
      'Fundamental Analysis',
      'Technical Indicators'
    ]
  }
];

export default function Success() {
  return (
    <section className="relative bg-gray-900 py-10 sm:py-32">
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
        <div className="hidden lg:block absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-gray-900 to-transparent"></div>
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-900 to-transparent"></div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center font-montserrat mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-6xl mb-6">
            Three Pillars of Financial Success
          </h2>
          <p className="text-xl leading-8 text-gray-300 max-w-4xl mx-auto">
            Master the complete ecosystem of modern trading with our expertly crafted courses. One purchase gives you access to all three domains in your chosen language.
          </p>
        </div>

        {/* Cards Section with Unified Glow */}
        <div className="mt-20">
          <div className="mx-auto max-w-6xl relative group">
            {/* Single rectangular glow background for all cards */}
            <div className="absolute -inset-8 bg-gradient-to-r from-indigo-500/30 via-[#6F7DD1]/40 to-indigo-500/30 rounded-3xl blur-2xl opacity-60 transition-all duration-500"></div>
            
            {/* Additional inner glow for more depth */}
            <div className="absolute -inset-4 bg-gradient-to-r from-indigo-400/20 via-purple-400/25 to-indigo-400/20 rounded-2xl blur-lg opacity-80 group-hover:opacity-100 transition-all duration-300"></div>
            
            <div className="relative grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => (
                <div key={course.title} className="relative group">
                  <div className="relative bg-slate-800/80 border border-indigo-500/40 rounded-xl p-6 h-full backdrop-blur-md hover:border-indigo-400/60 hover:bg-slate-800/90 transition-all duration-300 shadow-2xl">
                    {/* Icon */}
                    <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full mb-6">
                      <course.icon className="h-8 w-8 text-white" aria-hidden={true} />
                    </div>

                    {/* Course Title */}
                    <h3 className="text-xl font-semibold text-white mb-4">{course.title}</h3>
                    
                    {/* Description */}
                    <p className="text-gray-300 leading-relaxed mb-6">{course.description}</p>

                    {/* Stats */}
                    <div className="flex items-center justify-between text-sm text-gray-400 mb-6">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {course.hours}
                      </div>
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        {course.students}
                      </div>
                      <div className="flex items-center">
                        <BookOpen className="h-4 w-4 mr-1" />
                        {course.modules}
                      </div>
                    </div>

                    {/* Features */}
                    <div className="mb-6">
                      <p className="text-white font-medium mb-3">What You&epos;ll Learn:</p>
                      <ul className="space-y-2">
                        {course.features.map((feature, idx) => (
                          <li key={idx} className="text-gray-300 text-sm flex items-start">
                            <span className="text-indigo-400 mr-2">•</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Learn More Button */}
                    <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center group">
                      Learn More
                      <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                    </button>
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