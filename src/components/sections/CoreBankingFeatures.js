'use client'

import React from 'react'
import { motion } from 'framer-motion'

const col1 = [
  'Customer-On Boarding',
  'Managing deposits and withdrawals',
  'Transaction management',
  'Interest Calculation',
  'Payments processing (cash, cheques, mandates, NEFT, RTGS etc)',
]

const col2 = [
  'CRM Activities',
  'Configuring New Banking Products',
  'Loan disbursal and Loan management',
  'Establishing criteria for minimum balances, interest rates, number of withdrawals allowed and so on.',
]

const CheckIcon = () => (
  <div className="mt-0.5 flex-shrink-0 w-[20px] h-[20px] rounded-full bg-[linear-gradient(87.28deg,#00B4FD_-65.9%,#003ACE_78.4%)] flex items-center justify-center shadow-[0_0_10px_rgba(0,102,255,0.3)]">
    <svg width="10" height="8" viewBox="0 0 10 8" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>
)

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.3 } },
}

const itemVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
}

export default function CoreBankingFeatures() {
  return (
    <section className="relative overflow-hidden bg-[#000D12] py-20 lg:py-32">
      <div className="max-w-[1240px] mx-auto px-8 relative z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

        {/* LEFT — LAPTOP clipped to left edge */}
        <motion.div
          className="w-full lg:w-[45%] flex items-center justify-center lg:justify-start min-w-0"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >

          <div
            className="relative lg:-ml-12 xl:-ml-24 w-[90%] max-w-[500px] lg:w-full"
          >
            {/* ── LAPTOP FRAME (Screen + Chin) — single gradient wrapper ── */}
            <div
              className="rounded-t-[14px]"
              style={{
                background: 'linear-gradient(106.53deg, #00B4FD -5.68%, #003ACE 86.98%)',
                padding: '1.05px 1.05px 0 0',
              }}
            >
              <div className="rounded-t-[13px] bg-[#020E18]">
                {/* ── SCREEN ── */}
                <div className="px-[10px] pt-[6px]">
                  {/* Camera dot */}
                  <div className="w-[6px] h-[6px] rounded-full bg-[#0e2535] mx-auto mb-[10px]" />
                  {/* Dashboard screenshot */}
                  <img
                    src="/images/d2.svg"
                    alt="Core Banking Dashboard"
                    className="w-full block rounded-t-[4px] opacity-90"
                  />
                </div>
                {/* ── CHIN (bottom bezel) ── */}
                <div className="h-[16px] w-full" />
              </div>
            </div>

            {/* ── BASE BAR (standalone thin pill) ── */}
            <div className="flex justify-end">
              <div
                className="w-[105%] h-[16px] rounded-full"
                style={{
                  marginRight: '-8%',
                  background: 'linear-gradient(106.53deg, #00B4FD -5.68%, #003ACE 86.98%)',
                  padding: '1.05px',
                }}
              >
                <div className="w-full h-full rounded-full bg-[#000D12]" />
              </div>
            </div>
          </div>

        </motion.div>

        {/* RIGHT — TEXT CONTENT */}
        <motion.div
          className="w-full lg:w-[55%] z-10 pt-8 lg:pt-0"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        >
          <h2 className="text-[20px] sm:text-[24px] lg:text-[27px] leading-[1.25] font-['Archivo',sans-serif] font-normal text-[#E9F4F9] max-w-[600px]">
            Run a more efficient, flexible,and digitally connected corebanking system
          </h2>

          <h3 className="mt-8 text-[16px] font-bold text-white mb-6 font-['Archivo',sans-serif]">What you will get:</h3>

          <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 lg:gap-10">
            {/* Column 1 */}
            <motion.div
              className="flex flex-col gap-4 flex-1"
              variants={listVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
            >
              {col1.map((item, idx) => (
                <motion.div key={idx} className="flex items-start gap-3" variants={itemVariants}>
                  <CheckIcon />
                  <span className="text-[#A3AFB4] text-[16px] leading-[130%] font-normal">{item}</span>
                </motion.div>
              ))}
            </motion.div>
            {/* Column 2 */}
            <motion.div
              className="flex flex-col gap-4 flex-1"
              variants={listVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
            >
              {col2.map((item, idx) => (
                <motion.div key={idx} className="flex items-start gap-3" variants={itemVariants}>
                  <CheckIcon />
                  <span className="text-[#A3AFB4] text-[14px] leading-[1.5] font-normal">{item}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
