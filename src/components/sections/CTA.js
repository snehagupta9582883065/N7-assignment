'use client'
import React from 'react'
import { motion } from 'framer-motion'

export default function CTA({ className, bgText = 'CB7', bgTextPosition = 'left' }) {
  return (
    <section className={`py-16 lg:py-20 px-4 sm:px-8 ${className !== undefined ? className : 'bg-[#000D12]'}`}>
      <motion.div
        className="max-w-[1240px] mx-auto relative rounded-[24px] overflow-hidden"
        style={{
          background: 'linear-gradient(99.21deg, #031E2A -12.22%, #000D12 59.26%)',
          boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
        }}
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >

        {/* Background outline text */}
        <div className={`absolute top-1/2 -translate-y-1/2 pointer-events-none select-none z-0 ${bgTextPosition === 'right'
            ? 'right-[-10%] lg:right-[5%]'
            : 'left-[30%] lg:left-[10%]'
          }`}>
          <span
            className="font-['Archivo',sans-serif] font-semibold text-[200px] lg:text-[572px] leading-none text-transparent tracking-normal"
            style={{ WebkitTextStroke: '1px rgba(0,180,253,0.15)' }}
          >
            {bgText}
          </span>
        </div>

        {/* Content */}
        <div className="relative z-10 px-8 py-16 lg:px-12 lg:py-24 flex flex-col lg:flex-row items-center justify-between gap-12">

          {/* Left side text */}
          <motion.div
            className="max-w-[580px] w-full text-center lg:text-left"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            <h2 className="text-[30px] sm:text-[44px] lg:text-[53px] leading-[1.15] whitespace-normal lg:whitespace-nowrap font-['Archivo',sans-serif] font-normal text-[#E9F4F9] mb-6">
              Take the full advantage of <br className="hidden sm:block" /> going paper-less now.
            </h2>
            <p className="text-[15px] lg:text-[16px] text-[#E9F4F9] leading-[1.5] font-normal max-w-[500px] mx-auto lg:mx-0">
              CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations
            </p>
          </motion.div>

          {/* Right side buttons */}
          <motion.div
            className="mt-6 lg:mt-9 flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start w-full lg:w-auto"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
          >
            <a
              className="inline-flex justify-center items-center w-full sm:w-auto px-[30px] lg:px-[59px] py-[15px] rounded-[10px] border border-[#E9F4F9] text-[#E9F4F9] font-normal text-[15px] tracking-[0%] font-['Chivo%20Mono',monospace] hover:border-white/40 hover:bg-white/5 transition-all duration-200 uppercase"
              href="#"
            >
              Contact Us
            </a>
            <a
              className="inline-flex justify-center items-center w-full sm:w-auto px-[30px] lg:px-[51px] py-[15px] rounded-[10px] bg-request-gradient text-white font-normal text-[15px] tracking-[0%] font-['Chivo%20Mono',monospace] hover:brightness-95 transition-colors duration-200 uppercase"
              href="#"
            >
              Request Demo
            </a>
          </motion.div>

        </div>
      </motion.div>
    </section>
  )
}
