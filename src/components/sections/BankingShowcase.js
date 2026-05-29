'use client'

import React from 'react'
import { motion } from 'framer-motion'

const bankingShowcaseContent = {
  title: 'A complete cloud-based core banking.',
  description: 'Faster time to market with our cloud-based core banking services',
  cta: 'Request Demo',
  link: 'Learn More',
  dashboardImage: '/images/banking.png',
}

export default function BankingShowcase() {
  return (
    <section className="relative overflow-hidden bg-[#000D12] min-h-[500px]">

      {/* ── CB7 Background Text — C partially clipped from left ── */}
      <div
        className="absolute top-1/2 -translate-y-1/2 pointer-events-none select-none z-0"
        style={{ left: 'clamp(-180px, -9vw, -80px)' }}
      >
        <span
          className="font-['Archivo',sans-serif] font-semibold text-[458px] leading-none text-transparent block tracking-normal"
          style={{ WebkitTextStroke: '1.5px rgba(0,180,253,0.13)' }}
        >
          CB7
        </span>
      </div>

      {/* ── MAIN LAYOUT ── */}
      <div
        className="relative z-10 flex flex-col lg:flex-row items-center min-h-[500px] px-6 lg:px-0"
        style={{ paddingLeft: 'clamp(24px, 6vw, 90px)' }}
      >

        {/* LEFT CONTENT */}
        <motion.div
          className="shrink-0 w-full max-w-[440px] py-[40px] lg:py-[60px] mx-auto lg:mx-0 flex flex-col items-center lg:items-start text-center lg:text-left"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >

          <h2 className="text-[#E9F4F9] font-normal leading-[110%] lg:leading-[120%] whitespace-normal lg:whitespace-nowrap font-['Archivo',sans-serif] text-[32px] sm:text-[40px] lg:text-[53px]">
            A complete cloud-based
            <br className="hidden lg:block" />
            core banking.
          </h2>

          <p className="text-[#E9F4F9] whitespace-normal mt-5 text-[15px] lg:text-[16px] leading-[130%] max-w-[320px]">
            Faster time to market with our cloud-based
            <br />
            core banking services
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5 w-full sm:w-auto">
            <button
              className="w-full sm:w-auto px-9 py-[13px] text-white text-[15px] font-normal uppercase rounded-[10px] cursor-pointer font-['Chivo_Mono',monospace] hover:brightness-110 transition-all duration-200"
              style={{ background: 'linear-gradient(106.53deg, #00B4FD -5.68%, #003ACE 86.98%)' }}
            >
              {bankingShowcaseContent.cta}
            </button>

            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 text-[#00B4FD] text-[14px] font-normal uppercase no-underline font-['Chivo_Mono',monospace] hover:gap-3 transition-all duration-200"
            >
              {bankingShowcaseContent.link}
              <span className="text-[18px]">→</span>
            </a>
          </div>
        </motion.div>

        {/* RIGHT — LAPTOP clipped to right edge */}
        <motion.div
          className="flex-1 w-full lg:w-auto flex justify-center lg:justify-end items-center pb-[30px] lg:pb-[10px] min-w-0 overflow-visible mt-8 lg:mt-0"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        >

          {/* Laptop wrapper */}
          <div
            className="relative lg:-mr-10 pt-[2px] w-[90%] max-w-[520px] lg:w-[clamp(360px,44vw,520px)]"
          >

            {/* ── LAPTOP FRAME (Screen + Chin) — single gradient wrapper ── */}
            <div
              className="rounded-t-[14px]"
              style={{
                background: 'linear-gradient(106.53deg, #00B4FD -5.68%, #003ACE 86.98%)',
                padding: '1.05px 0 0 1.05px',
              }}
            >
              <div className="rounded-t-[13px] bg-[#020E18]">
                {/* ── SCREEN ── */}
                <div className="px-[10px] pt-[6px]">
                  {/* Camera dot */}
                  <div className="w-[6px] h-[6px] rounded-full bg-[#0e2535] mx-auto mb-[10px]" />
                  {/* Dashboard screenshot */}
                  <img
                    src={bankingShowcaseContent.dashboardImage}
                    alt="Core Banking AML Dashboard"
                    className="w-full block rounded-t-[4px]"
                  />
                </div>
                {/* ── CHIN (bottom bezel) ── */}
                <div className="h-[16px] w-full" />
              </div>
            </div>

            {/* ── BASE BAR (standalone thin pill) ── */}
            <div className="flex justify-start">
              <div
                className="w-[105%] h-[16px] rounded-full"
                style={{
                  marginLeft: '-8%',
                  background: 'linear-gradient(106.53deg, #00B4FD -5.68%, #003ACE 86.98%)',
                  padding: '1.05px',
                }}
              >
                <div className="w-full h-full rounded-full bg-[#000D12]" />
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  )
}