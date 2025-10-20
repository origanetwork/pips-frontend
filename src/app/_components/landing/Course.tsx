"use client"
import { Users, Check } from 'lucide-react';
import Button from '../ui/cardbutton';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';

// Import Swiper styles directly in the component that uses them.
import 'swiper/css';
import 'swiper/css/pagination';

import NeonCard from '../shared/neoncard';

const languagePackages = [
  {
    language: 'English',
    learners: '6,000+ learners',
    price: '₹999',
    originalPrice: '₹999',
    discount: '30% OFF',
    features: [
      'Complete Indian Stock Market Course',
      'Advanced Forex Trading Strategies',
      'Cryptocurrency & DeFi Mastery',
      'Live Trading Sessions',
      '24/7 Community Support',
      'Lifetime Access',
      'Regular Updates',
      'Mobile App Access',
      'Downloadable Resources',
      'Certificate of Completion'
    ]
  },
  {
    language: 'Hindi',
    learners: '12,000+ learners',
    price: '₹999',
    originalPrice: '₹999',
    discount: '30% OFF',
    features: [
      'पूर्ण भारतीय शेयर बाजार कोर्स',
      'उन्नत विदेशी मुद्रा व्यापार रणनीति',
      'क्रिप्टोकरेंसी और DeFi मास्टरी',
      'लाइव ट्रेडिंग सेशन',
      '24/7 कम्युनिटी सहायता',
      'जीवनभर पहुंच',
      'नियमित अपडेट',
      'मोबाइल ऐप एक्सेस',
      'डाउनलोड करने योग्य संसाधन',
      'पूर्णता प्रमाणपत्र'
    ]
  },
  {
    language: 'Malayalam',
    learners: '2,500+ learners',
    price: '₹999',
    originalPrice: '₹999',
    discount: '30% OFF',
    features: [
      'സമ്പൂർണ്ണ ഇന്ത്യൻ ഓഹരി വിപണി കോഴ്സ്',
      'വിദേശ കറൻസി ട്രേഡിംഗ് തന്ത്രങ്ങൾ',
      'ക്രിപ്റ്റോകറൻസിയും DeFi മാസ്റ്ററിയും',
      'ലൈവ ട്രേഡിംഗ് സെഷനുകൾ',
      '24/7 കമ്മ്യൂണിറ്റി പിന്തുണ',
      'ജീവിതകാല ആക്സസ്',
      'പതിവ് അപ്ഡേറ്റുകൾ',
      'മൊബൈൽ ആപ്പ് ആക്സസ്',
      'ഡൗൺലോഡ് ചെയ്യാവുന്ന റിസോഴ്സുകൾ',
      'പൂർത്തീകരണ സർട്ടിഫിക്കറ്റ്'
    ]
  },
  {
    language: 'Tamil',
    learners: '2,500+ learners',
    price: '₹999',
    originalPrice: '₹999',
    discount: '30% OFF',
    features: [
      'முழுமையான இந்திய பங்குச் சந்தை பாடம்',
      'மேம்பட்ட அந்நிய செலாவணி வர்த்தக உத்திகள்',
      'கிரிப்டோகரன்சி மற்றும் DeFi தேர்ச்சி',
      'நேரடி வர்த்தக அமர்வுகள்',
      '24/7 சமூக ஆதரவு',
      'வாழ்நாள் முழுவதும் அணுகல்',
      'வழக்கமான புதுப்பிப்புகள்',
      'மொபைல் ஆப் அணுகல்',
      'பதிவிறக்கம் செய்யக்கூடிய வளங்கள்',
      'நிறைவு சான்றிதழ்'
    ]
  }
];

export default function Course() {
  return (
    <section id='courses' className="relative py-16 sm:py-15">
      <div className="mx-auto max-w-8xl px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center font-montserrat mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-6xl mb-6">
            One Course, Multiple Languages
          </h2>
          <p className="text-xl leading-8 text-gray-300 max-w-4xl mx-auto">
            Learn trading in your native language with the same comprehensive curriculum. Each package includes access to all three trading domains.
          </p>
        </div>

        {/* Cards Section with Unified Glow */}
        <div className="mt-20">
          <div className="mx-auto max-w-7xl relative group">
            {/* Single rectangular glow background for all cards */}
            <div className="absolute -inset-8 bg-gradient-to-r from-indigo-500/30 via-[#6F7DD1]/40 to-indigo-500/30 rounded-3xl blur-2xl opacity-60 transition-all duration-500"></div>
            
            {/* Additional inner glow for more depth */}
            <div className="absolute -inset-4 bg-gradient-to-r from-indigo-400/20 via-purple-400/25 to-indigo-400/20 rounded-2xl blur-lg opacity-80 group-hover:opacity-100 transition-all duration-300"></div>

            {/* Small screens: Swiper carousel */}
            <div className="relative md:hidden pb-8">
              <Swiper
                modules={[Pagination, Autoplay]}
                spaceBetween={24}
                slidesPerView={1}
                pagination={{ clickable: true }}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                loop
                speed={600}
                className="!overflow-visible course-swiper"
              >
                {languagePackages.map((pkg) => (
                  <SwiperSlide key={pkg.language}>
                    <div className="relative group h-full">
                      <NeonCard className="relative h-full min-h-[560px] p-6" contentClassName="h-full" header={(
                        <div className="text-center mb-6">
                          <h3 className="text-2xl font-bold text-white mb-2">{pkg.language}</h3>
                          <div className="flex items-center justify-center text-gray-400 text-sm mb-4">
                            <Users className="h-4 w-4 mr-1" />
                            {pkg.learners}
                          </div>
                        </div>
                      )}>
                        {/* Pricing */}
                        <div className="text-center mb-6">
                          <div className="flex items-center justify-center gap-2 mb-2">
                            <span className="text-3xl font-bold text-white">{pkg.price}</span>
                            <span className="text-sm text-gray-400">+GST</span>
                            <span className="text-lg text-gray-500 line-through">{pkg.originalPrice}</span>
                          </div>
                          <div className="inline-block bg-green-500/20 text-green-400 text-sm font-medium px-3 py-1 rounded-full">
                            {pkg.discount}
                          </div>
                        </div>

                        {/* Features List */}
                        <div className="mb-6 flex-grow">
                          <ul className="space-y-3">
                            {pkg.features.map((feature, idx) => (
                              <li key={idx} className="text-gray-300 text-sm flex items-start">
                                <Check className="h-4 w-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Get Started Button */}
                        <div className="mt-auto mx-auto">
                          <Button className='rounded-2xl text-center sm:w-[30vw] md:w-[15vw] px-6 py-3 bg-gradient-to-r from-[#6A11CB] to-[#2575FC] 
text-white font-medium shadow-md transition-all duration-200 ease-in-out 
hover:from-[#7B2FFF] hover:to-[#3399FF] hover:shadow-lg hover:scale-105 
active:from-[#4E0DAB] active:to-[#1E63D6] active:scale-95 
focus:outline-none focus:ring-2 focus:ring-[#6A11CB]/60 focus:ring-offset-2 ' label='Get Started' />
                        </div>
                      </NeonCard>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            {/* md+ screens: Grid layout */}
            <div className="relative hidden md:grid grid-cols-2 lg:grid-cols-4 gap-6 md:auto-rows-fr">
              {languagePackages.map((pkg) => (
                <div key={pkg.language} className="relative group h-full">
                  <NeonCard className="relative h-full min-h-[560px] p-6" contentClassName="h-full" header={(
                    <div className="text-center mb-6">
                      <h3 className="text-2xl font-bold text-white mb-2">{pkg.language}</h3>
                      <div className="flex items-center justify-center text-gray-400 text-sm mb-4">
                        <Users className="h-4 w-4 mr-1" />
                        {pkg.learners}
                      </div>
                    </div>
                  )}>
                    {/* Pricing */}
                    <div className="text-center mb-6">
                      <div className="flex items-center justify-center gap-2 mb-2">
                        <span className="text-3xl font-bold text-white">{pkg.price}</span>
                        <span className="text-sm text-gray-400">+GST</span>
                        <span className="text-lg text-gray-500 line-through">{pkg.originalPrice}</span>
                      </div>
                      <div className="inline-block bg-green-500/20 text-green-400 text-sm font-medium px-3 py-1 rounded-full">
                        {pkg.discount}
                      </div>
                    </div>

                    {/* Features List */}
                    <div className="mb-6 flex-grow">
                      <ul className="space-y-3">
                        {pkg.features.map((feature, idx) => (
                          <li key={idx} className="text-gray-300 text-sm flex items-start">
                            <Check className="h-4 w-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Get Started Button */}
                    <div className="mt-auto mx-auto">
                      <Button className='rounded-2xl text-center sm:w-[30vw] md:w-[12vw] px-6 py-3 bg-gradient-to-r from-[#6A11CB] to-[#2575FC] 
text-white font-medium shadow-md transition-all duration-200 ease-in-out 
hover:from-[#7B2FFF] hover:to-[#3399FF] hover:shadow-lg hover:scale-105 
active:from-[#4E0DAB] active:to-[#1E63D6] active:scale-95 
focus:outline-none focus:ring-2 focus:ring-[#6A11CB]/60 focus:ring-offset-2 ' label='Get Started' />
                    </div>
                  </NeonCard>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}