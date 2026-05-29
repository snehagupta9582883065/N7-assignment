'use client'

export default function Insights() {
  return (
    <section className="bg-transparent py-24 px-6 sm:px-12 max-w-[1400px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">

        {/* Left Column */}
        <div className="lg:col-span-4 xl:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left pr-0 lg:pr-8">
          <h2 className="text-[38px] sm:text-[44px] lg:text-[46px] xl:text-[37px] font-['Archivo',sans-serif] text-[#E9F4F9] leading-[120%] mb-10 lg:mb-10 tracking-tight">
            Get yourself up-to-speed on<br className="hidden lg:block" /> all the things happening in<br className="hidden lg:block" /> fintech
          </h2>
          <a
            href="#"
            className="inline-flex items-center justify-center px-[59px] py-[15px] rounded-[12px] border border-[#E9F4F9] text-[15px] font-normal tracking-[0%] font-['Chivo_Mono',monospace] text-[#E9F4F9] hover:bg-white/5 hover:border-white/40 transition-all duration-200 uppercase"
          >
            Insights
          </a>
        </div>
        {/* Right Column (Bento Layout) */}
        <div className="lg:col-span-8 xl:col-span-7 flex flex-col gap-6">

          {/* Top Wide Card */}
          <div className="w-full bg-[#01141B] rounded-[24px] p-4 flex flex-col sm:flex-row gap-6">
            {/* Image Box */}
            <div className="sm:w-1/2 bg-[#071638] rounded-[20px] p-4 sm:p-10 flex items-center justify-center">
              <div className="grid grid-cols-2 gap-4 sm:gap-8 w-full max-w-[200px] sm:max-w-none">
                <img src="/images/insight.svg" alt="insight" className="w-full h-full object-contain" />
                <img src="/images/insight.svg" alt="insight" className="w-full h-full object-contain" />
                <img src="/images/insight.svg" alt="insight" className="w-full h-full object-contain" />
                <img src="/images/insight.svg" alt="insight" className="w-full h-full object-contain" />
              </div>
            </div>
            {/* Content */}
            <div className="sm:w-1/2 py-2 px-2 sm:py-4 sm:pr-6 sm:px-0 flex flex-col justify-between min-h-[220px]">
              <div>
                <div className="text-[#2490BB] text-[12px] font-['Chivo_Mono',monospace] tracking-widest mb-3 uppercase font-normal">Getting Started</div>
                <h3 className="text-[#E9F4F9] font-['Archivo',sans-serif] text-[27px] leading-[120%] mb-5 tracking-tight font-normal">
                  How to transition from a traditional to a digital bank
                </h3>
                <div className="text-[#64A8C4] text-[14px] font-['Archivo',sans-serif] flex items-center gap-3 mb-6 font-normal tracking-wide">
                  <span>David Grohl</span>
                  <span>17/08/24</span>
                </div>
              </div>
              <a
                href="#"
                className="block w-full py-3 px-4 rounded-[12px] border border-white/10 text-center text-[12px] font-['Chivo_Mono',monospace] text-[#8692A6] hover:bg-white/5 hover:text-white hover:border-white/20 transition-all duration-200 tracking-widest uppercase font-medium"
              >
                Read More
              </a>
            </div>
          </div>
          {/* Bottom Two Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Card 2 */}
            <div className="bg-[#01141B] rounded-[18px] p-6 sm:p-7 flex flex-col justify-between shadow-lg h-full min-h-[240px] sm:min-h-[280px]">
              <div>
                <div className="text-[#00B4FD] text-[12px] font-['Chivo_Mono',monospace] tracking-widest mb-3 uppercase font-normal">Getting Started</div>
                <h3 className="text-[#E9F4F9] font-['Archivo',sans-serif] text-[22px] lg:text-[27px] leading-[1.3] mb-5 tracking-tight font-normal">
                  How to transition from a traditional to a digital bank
                </h3>
                <div className="text-[#616B77] text-[14px] font-['Archivo',sans-serif] flex items-center gap-3 mb-8 font-medium tracking-wide">
                  <span>David Grohl</span>
                  <span>17/08/24</span>
                </div>
              </div>
              <a
                href="#"
                className="block w-full py-3 px-4 rounded-[12px] border border-white/10 text-center text-[12px] font-['Chivo_Mono',monospace] text-[#8692A6] hover:bg-white/5 hover:text-white hover:border-white/20 transition-all duration-200 tracking-widest uppercase font-medium mt-auto"
              >
                Read More
              </a>
            </div>
            {/* Card 3 */}
            <div className="bg-[#00151E] rounded-[18px] p-6 sm:p-7 flex flex-col justify-between shadow-lg h-full min-h-[240px] sm:min-h-[280px]">
              <div>
                <div className="text-[#00B4FD] text-[12px] font-['Chivo_Mono',monospace] tracking-widest mb-3 uppercase font-normal">Getting Started</div>
                <h3 className="text-[#E9F4F9] font-['Archivo',sans-serif] text-[22px] lg:text-[27px] leading-[1.3] mb-5 tracking-tight font-normal">
                  How to transition from a traditional to a digital bank
                </h3>
                <div className="text-[#616B77] text-[14px] font-['Archivo',sans-serif] flex items-center gap-3 mb-8 font-medium tracking-wide">
                  <span>David Grohl</span>
                  <span>17/08/24</span>
                </div>
              </div>
              <a
                href="#"
                className="block w-full py-3 px-4 rounded-[12px] border border-white/10 text-center text-[12px] font-['Chivo_Mono',monospace] text-[#8692A6] hover:bg-white/5 hover:text-white hover:border-white/20 transition-all duration-200 tracking-widest uppercase font-medium mt-auto"
              >
                Read More
              </a>
            </div>
          </div>
          {/* Link at Bottom */}
          <div className="flex justify-end mt-3 pr-2">
            <a
              href="#"
              className="text-[#00B4FD] text-[14px] font-['Chivo_Mono',monospace] tracking-widest flex items-center gap-2 hover:opacity-80 transition-opacity uppercase font-normal"
            >
              Read All Insights <span className="text-[16px] leading-none mb-0.5">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
