import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden flex items-start">
      <div className="mx-auto max-w-7xl px-6 lg:px-12 py-4 sm:py-8 lg:py-15 w-full">
        {/* Centered LEARN title - much larger */}
        <div className="relative flex justify-center items-center">
          <span className="font-bold uppercase font-montserrat tracking-tight text-white leading-none select-none pointer-events-none text-[25vw] sm:text-[28vw] md:text-[22vw] lg:text-[18vw] xl:text-[18vw]">
            LEARN
          </span>

          {/* Floating chips positioned over LEARN */}
          <div aria-hidden className="absolute inset-0 z-10 hidden md:block">
            <span className="absolute top-[70%] left-[22%] md:left-[25%] transform -translate-x-1/2 -translate-y-1/2 bg-[#9DABFF]/60 text-indigo-900 border border-indigo-300/40 px-3 py-2 rounded-full text-base font-medium shadow-sm backdrop-blur">
              Technical analysis
            </span>
            <span className="absolute top-[25%] left-[40%] transform -translate-x-1/2 -translate-y-1/2 bg-[#9DABFF]/70 text-indigo-900 border border-indigo-300/40 px-3 py-2 rounded-full text-base font-medium shadow-sm backdrop-blur">
              Trading psychology
            </span>
            <span className="absolute top-[60%] left-[55%] transform -translate-x-1/2 -translate-y-1/2 bg-[#9DABFF]/70 text-indigo-900 border border-indigo-300/40 px-3 py-2 rounded-full text-base font-medium shadow-sm backdrop-blur">
              Price Action Mastery
            </span>
            <span className="absolute top-[25%] right-[15%] md:right-[30%] transform translate-x-1/2 -translate-y-1/2 bg-[#9DABFF]/70 text-indigo-900 border border-indigo-300/40 px-3 py-2 rounded-full text-base font-medium shadow-sm backdrop-blur">
              Risk Management
            </span>
          </div>
          
          {/* Image placeholders positioned on top-right of LEARN */}
          <div className="-z-10 md:z-20 absolute top-0 right-0 w-[40%] h-[200px] sm:h-[250px] md:h-[300px] lg:h-[350px]">
            {/* Large bottom card */}
            <div className="absolute top-30 right-10 md:top-50 md:left-10 w-[20vh] md:w-[85%] aspect-[16/10] rounded-xl bg-white/5 backdrop-blur-md border border-indigo-300/60 shadow-2xl shadow-indigo-900/30 ring-1 ring-indigo-500/40">
              <Image priority width={1000} height={600} src="/images/home/Trader.png" alt="Trader" className="flex h-full items-center justify-center rounded-xl" />
            </div>
            {/* Small top-right card */}
            <div className="absolute top-50 -right-10 md:top-10 md:-right-30 w-full md:w-[60%] aspect-[10/8] rounded-xl bg-white/5 backdrop-blur-md border-2 border-indigo-300 shadow-xl shadow-indigo-900/30 ring-1 ring-indigo-400/40">
              <Image priority width={1000} height={600} src="/images/home/stock.jpg" alt="Trader" className="flex h-full items-center justify-center rounded-xl" />
            </div>  
          </div>
        </div>

        {/* Main heading and subheading - left aligned */}
        <div className="relative z-20 text-left max-w-4xl">
          <h1 className="text-white font-bold tracking-tight font-montserrat uppercase text-4xl sm:text-4xl md:text-4xl lg:text-5xl mb-6">
            TRADING IN YOUR LANGUAGE
          </h1>
          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl font-montserrat leading-relaxed">
            Get complete trading education in English, Malayalam, Hindi, and Tamil. One course. Multiple markets. Designed for new and aspiring traders.
          </p>

          {/* Chips for mobile view */}
          <div className="mt-8 grid grid-cols-2 items-start gap-3 md:hidden">
            <span className="bg-[#9DABFF]/60 text-indigo-900 border border-indigo-300/40 px-3 py-2 rounded-full text-sm font-medium shadow-sm backdrop-blur">
              Technical analysis
            </span>
            <span className="bg-[#9DABFF]/70 text-indigo-900 border border-indigo-300/40 px-3 py-2 rounded-full text-sm font-medium shadow-sm backdrop-blur">
              Trading psychology
            </span>
            <span className="bg-[#9DABFF]/70 text-indigo-900 border border-indigo-300/40 px-3 py-2 rounded-full text-sm font-medium shadow-sm backdrop-blur">
              Price Action Mastery
            </span>
            <span className="bg-[#9DABFF]/70 text-indigo-900 border border-indigo-300/40 px-3 py-2 rounded-full text-sm font-medium shadow-sm backdrop-blur">
              Risk Management
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
