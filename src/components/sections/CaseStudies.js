'use client'
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { insightsCaseStudies as caseStudies } from '../../constants/data'

export default function CaseStudies() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? caseStudies.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === caseStudies.length - 1 ? 0 : prev + 1));
  };

  const prevIndex = currentIndex === 0 ? caseStudies.length - 1 : currentIndex - 1;
  const nextIndex = currentIndex === caseStudies.length - 1 ? 0 : currentIndex + 1;

  return (
    <section className="bg-transparent py-24 px-6 sm:px-12 w-full overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="max-w-[1400px] mx-auto flex flex-col items-center"
      >
        {/* Title */}
        <h2 className="text-[36px] sm:text-[44px] lg:text-[53px] font-['Archivo',sans-serif] text-[#E9F4F9] text-center mb-16 font-normal">
          Our Case Studies
        </h2>

        {/* Carousel Container */}
        <div className="relative w-full flex justify-center items-center min-h-[360px] md:h-[420px]">

          {/* Background Left Card */}
          <div className="absolute top-1/2 -translate-y-1/2 right-[53%] lg:right-[54%] w-[850px] min-h-[320px] md:h-[390px] bg-[#01141B] rounded-[18px] opacity-[0.2] scale-[0.85] z-0 hidden md:flex pointer-events-none">
            <div className="w-[48%] bg-[#07193C] m-3.5 rounded-[12px] flex items-center justify-center overflow-hidden">
              <div className="grid grid-cols-2 gap-4 w-full h-full p-8 opacity-40">
                <img src="/images/insight.svg" alt="insight" className="w-full h-full object-contain" />
                <img src="/images/insight.svg" alt="insight" className="w-full h-full object-contain" />
                <img src="/images/insight.svg" alt="insight" className="w-full h-full object-contain" />
                <img src="/images/insight.svg" alt="insight" className="w-full h-full object-contain" />
              </div>
            </div>
            <div className="w-[52%] p-8 lg:p-12 pl-6 flex flex-col justify-between h-full opacity-0">
            </div>
          </div>

          {/* Background Right Card */}
          <div className="absolute top-1/2 -translate-y-1/2 left-[53%] lg:left-[54%] w-[850px] min-h-[320px] md:h-[390px] bg-[#020F16] rounded-[24px] opacity-[0.2] scale-[0.85] z-0 hidden md:flex pointer-events-none border border-[#ffffff05]">
            <div className="w-[48%] bg-[#071638] m-3.5 rounded-[20px] flex items-center justify-center overflow-hidden opacity-0">
              {/* Invisible image box to maintain structure */}
            </div>
            <div className="w-[52%] p-8 lg:p-12 pl-6 flex flex-col justify-between h-full opacity-40">
              <div>
                <div className="text-[#2490BB] text-[12px] font-['Chivo_Mono',monospace] tracking-[0%] mb-4 uppercase font-normal">{caseStudies[nextIndex].tag}</div>
                <h3 className="text-[#E9F4F9] font-['Archivo',sans-serif] text-[24px] sm:text-[28px] md:text-[22px] lg:text-[34px] xl:text-[43px] leading-[1.15] mb-8 tracking-tight font-normal whitespace-pre-line">{caseStudies[nextIndex].title}</h3>
                <div className="flex items-center gap-2 mb-8">
                  <img src={caseStudies[nextIndex].logo} alt="insight" className="w-6 h-6 rounded-full" />
                  <span className="text-[#586E84] font-['Archivo',sans-serif] text-[16px] sm:text-[18px] md:text-[16px] lg:text-[22px] font-bold tracking-wide">
                    {caseStudies[nextIndex].authorName}
                  </span>
                </div>
              </div>
              <div className="block w-full py-4 px-4 rounded-[10px] border border-[#616B7730] text-center text-[10px] font-['Chivo_Mono',monospace] text-[#616B77] tracking-[0.2em] uppercase font-medium mt-auto">
                Read More
              </div>
            </div>
          </div>

          {/* Active Center Card */}
          <div className="relative z-10 w-full max-w-[850px] min-h-[320px] md:h-[390px] bg-[#020F16] rounded-[24px] flex flex-col md:flex-row shadow-[0_20px_60px_rgba(0,0,0,0.6)] border border-[#ffffff05]">

            {/* Left Image Area */}
            <div className="hidden md:flex md:w-[48%] bg-[#071638] m-3.5 rounded-[20px] items-center justify-center">
              <div className="grid grid-cols-2 gap-4 w-full h-full p-10">
                <img src="/images/insight.svg" alt="insight" className="w-full h-full object-contain" />
                <img src="/images/insight.svg" alt="insight" className="w-full h-full object-contain" />
                <img src="/images/insight.svg" alt="insight" className="w-full h-full object-contain" />
                <img src="/images/insight.svg" alt="insight" className="w-full h-full object-contain" />
              </div>
            </div>

            {/* Right Content Area */}
            <div className="w-full md:w-[52%] p-8 lg:py-10 lg:px-12 md:pl-8 flex flex-col justify-between h-full">
              <div>
                <div className="text-[#00B4FD] text-[11px] font-['Chivo_Mono',monospace] tracking-[0.1em] mb-4 uppercase font-medium">
                  {caseStudies[currentIndex].tag}
                </div>
                <h3 className="text-white font-['Archivo',sans-serif] text-[24px] sm:text-[28px] md:text-[22px] lg:text-[34px] xl:text-[40px] leading-[1.15] mb-8 tracking-tight font-normal whitespace-pre-line">
                  {caseStudies[currentIndex].title}
                </h3>
                <div className="flex items-center gap-2 mb-8">
                  <img src={caseStudies[currentIndex].logo} alt="insight" className="w-6 h-6 rounded-full" />
                  <span className="text-[#586E84] font-['Archivo',sans-serif] text-[16px] sm:text-[18px] md:text-[16px] lg:text-[22px] font-bold tracking-wide">
                    {caseStudies[currentIndex].authorName}
                  </span>
                </div>
              </div>

              <a
                href="#"
                className="block w-full py-4 px-4 rounded-[10px] border border-[#E9F4F980] text-center text-[12px] font-['Chivo_Mono',monospace] text-[#E9F4F980] hover:bg-white/5 hover:text-white hover:border-[#616B7780] transition-all duration-200 tracking-[0.2em] uppercase font-medium mt-auto"
              >
                Read More
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Controls */}
        <div className="w-full max-w-[850px] mt-12 flex items-center justify-center relative">

          {/* Navigation & Pagination */}
          <div className="flex items-center gap-6">
            <button onClick={prevSlide} className="w-10 h-10 rounded-full border border-[#00B4FD] flex items-center justify-center text-[#00B4FD] hover:bg-[#00B4FD]/10 transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="flex items-center gap-2.5">
              {caseStudies.map((_, i) => (
                <div
                  key={i}
                  className={`rounded-full transition-all duration-300 ${i === currentIndex
                    ? "w-[22px] h-[7px] bg-[#0B4B63]"
                    : "w-[7px] h-[7px] border border-[#0B4B63]"
                    }`}
                />
              ))}
            </div>

            <button onClick={nextSlide} className="w-10 h-10 rounded-full border border-[#00B4FD] flex items-center justify-center text-[#00B4FD] hover:bg-[#00B4FD]/10 transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* View All Link */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden sm:block">
            <a
              href="#"
              className="text-[#00B4FD] text-[14px] font-['Chivo_Mono',monospace] uppercase tracking-widest flex items-center gap-1.5 hover:opacity-80 transition font-normal border-b border-[#00B4FD] pb-0.5"
            >
              VIEW ALL <span className="text-[16px] leading-none mb-0.5">→</span>
            </a>
          </div>

        </div>

      </motion.div>
    </section>
  )
}
