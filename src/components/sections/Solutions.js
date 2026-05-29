import React from 'react'
import { motion } from 'framer-motion'
import { solutionsData as solutions } from '../../constants/data'

const iconFiles = {
  core: 's1.svg',
  digital: 's2.svg',
  open: 's3.svg',
  origination: 's4.svg',
  management: 's5.svg',
}

function SolutionIcon({ type }) {
  return (
    <img
      src={`/images/solutions/${iconFiles[type]}`}
      alt=""
      className="w-[47px] h-[49px] object-contain"
    />
  )
}

function SolutionCard({ title, description, icon, iconHighlight, nbfc, gridClass = '', index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`flex flex-col ${gridClass}`}
    >
      <div
        className={`mb-6 w-full flex items-center justify-between ${iconHighlight ? '' : ''
          }`}
      >
        <SolutionIcon type={icon} />
        {nbfc && (
          <span className="text-[14px] font-normal text-[#7D8B99] tracking-[0.02em] shrink-0">
            NBFC
          </span>
        )}

      </div>

      <div className="flex items-start justify-between gap-3 mb-3 w-full">
        <h3 className="text-[22px] font-semibold text-[#E9F4F9] leading-[120%] font-['Archivo',sans-serif] min-w-0">
          {title}
        </h3>
      </div>

      <p className="text-[16px] text-[#A3AFB4] leading-[150%] font-normal flex-1 mb-6 max-w-[340px]">
        {description}
      </p>

      <a
        href="#"
        className="inline-flex items-center text-[14px] font-medium text-[#00B4FD] tracking-[0.04em] font-['Chivo_Mono',monospace] uppercase hover:text-[#33c4ff] transition-colors w-fit"
      >
        Learn More →
      </a>
    </motion.article>
  )
}

export default function Solutions() {
  return (
    <section className="relative bg-[#000D12]">
      <div className="max-w-[1240px] mx-auto px-8 py-20 lg:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 xl:gap-16 items-start">
          {/* Left column */}
          <div className="lg:col-span-5 lg:pt-2">
            <h2 className="text-[30px] md:text-[37px] whitespace-normal md:whitespace-nowrap font-medium font-['Archivo',sans-serif] leading-[115%] tracking-[-1%] text-[#E9F4F9] max-w-[400px]">
              All of our solutions are <br className="hidden md:block" /> tailor-made to your needs
            </h2>

            <a
              href="#"
              className="inline-flex items-center mt-10 px-[51px] py-[15px] rounded-[10px] border border-[#E9F4F9] text-[#E9F4F9] font-normal text-[15px] tracking-[0%] font-['Chivo_Mono',monospace] hover:border-white/40 hover:bg-white/5 transition-all duration-200 uppercase"
            >
              Request Demo
            </a>
          </div>

          {/* Right column — card grid */}
          <div className="lg:col-span-7 relative min-w-0">
            <div
              className="solutions-glow absolute pointer-events-none"
              aria-hidden
              style={{ inset: '-15% -5% -15% -25%' }}
            />

            <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-12 lg:gap-x-10 lg:gap-y-14">
              {solutions.map((item, i) => (
                <SolutionCard key={item.title} {...item} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
