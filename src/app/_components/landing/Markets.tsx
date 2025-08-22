import { Bitcoin, Globe, AreaChart } from 'lucide-react';

const Markets = () => {
  return (
    <section className="py-5 sm:py-10">
      <div className="mx-auto px-6 lg:px-0">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="font-montserrat-local font-extrabold uppercase text-5xl sm:text-5xl md:text-6xl lg:text-8xl tracking-widest whitespace-normal lg:whitespace-nowrap">
            <span className="text-stroke-white hover:text-white transition-colors duration-300 cursor-pointer">CRYPTO.</span>{' '}
            <span className="text-stroke-white hover:text-white transition-colors duration-300 cursor-pointer">FOREX.</span>{' '}
            <span className="text-stroke-white hover:text-white transition-colors duration-300 cursor-pointer">STOCKS.</span>
          </h2>
        </div>

        {/* Live Trading Banners */}
        <div className="grid grid-cols-1 md:grid-cols-3 max-w-7xl mx-auto gap-6 lg:gap-8">
          {/* Crypto Card */}
          <div className="bg-[#0F172A]/50 rounded-xl overflow-hidden border border-indigo-500/20">
            <div className="bg-indigo-500/10 p-4 flex items-center gap-3">
              <Bitcoin className="w-5 h-5 text-indigo-300" />
              <h3 className="font-montserrat text-sm font-semibold text-indigo-200 uppercase tracking-wider">Cryptocurrency Live</h3>
            </div>
            <div className="p-4 text-xs font-mono text-slate-300 grid grid-cols-3 gap-4 items-center">
              <div className="truncate"><span className="text-green-400">BTC/USD</span><br/>45.02 (1.77%)</div>
              <div className="truncate"><span className="text-red-400">ETH/USD</span><br/>3786.34 (-2.15%)</div>
              <div className="truncate"><span className="text-green-400">BNB/USD</span><br/>580.1 (0.03%)</div>
            </div>
          </div>

          {/* Forex Card */}
          <div className="bg-[#0F172A]/50 rounded-xl overflow-hidden border border-indigo-500/20">
            <div className="bg-indigo-500/10 p-4 flex items-center gap-3">
              <Globe className="w-5 h-5 text-indigo-300" />
              <h3 className="font-montserrat text-sm font-semibold text-indigo-200 uppercase tracking-wider">Forex Live</h3>
            </div>
            <div className="p-4 text-xs font-mono text-slate-300 grid grid-cols-3 gap-4 items-center">
                <div className="truncate"><span className="text-red-400">GBP/USD</span><br/>1.2677 (-0.37%)</div>
                <div className="truncate"><span className="text-green-400">EUR/USD</span><br/>1.0850 (0.12%)</div>
                <div className="truncate"><span className="text-red-400">USD/JPY</span><br/>157.30 (-0.05%)</div>
            </div>
          </div>

          {/* Stocks Card */}
          <div className="bg-[#0F172A]/50 rounded-xl overflow-hidden border border-indigo-500/20">
            <div className="bg-indigo-500/10 p-4 flex items-center gap-3">
              <AreaChart className="w-5 h-5 text-indigo-300" />
              <h3 className="font-montserrat text-sm font-semibold text-indigo-200 uppercase tracking-wider">Indian Market Live</h3>
            </div>
            <div className="p-4 text-xs font-mono text-slate-300 grid grid-cols-3 gap-4 items-center">
                <div className="truncate"><span className="text-green-400">NIFTY</span><br/>23500 (0.69%)</div>
                <div className="truncate"><span className="text-red-400">TCS</span><br/>3788.00 (-0.36%)</div>
                <div className="truncate"><span className="text-green-400">RELIANCE</span><br/>2900 (1.20%)</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Markets;
