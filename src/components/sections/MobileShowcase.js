'use client'

import React from 'react'
import { motion } from 'framer-motion'
import CTA from './CTA'

const CheckIcon = () => (
  <div className="mt-0.5 flex-shrink-0 w-[16px] h-[16px] rounded-full bg-[linear-gradient(87.28deg,#00B4FD_-65.9%,#003ACE_78.4%)] flex items-center justify-center shadow-sm">
    <svg width="8" height="6" viewBox="0 0 10 8" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>
)

// CSS Phone Container Component
const PhoneMockup = ({ children }) => (
  <div className="w-[269px] h-[540px] rounded-[36px] border-[12px] border-[#16181A] bg-white shadow-[0_40px_80px_rgba(0,0,0,0.08)] relative overflow-hidden flex flex-col shrink-0">
    {/* Notch */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[110px] h-[26px] bg-[#16181A] rounded-b-[18px] z-20 flex justify-center items-end pb-1.5">
      <div className="w-[40px] h-[4px] rounded-full bg-[#2A2D32]" />
    </div>
    <div className="flex-1 w-full relative z-10 overflow-hidden bg-white flex flex-col">
      {children}
    </div>
    {/* Home Indicator */}
    <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-[100px] h-[4px] bg-black/30 rounded-full z-40" />
  </div>
)

export default function MobileShowcase() {
  return (
    <section className="relative overflow-hidden bg-[#E9F4F9]">
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
      `}} />

      {/* ── MARQUEE BANNER ── */}
      <div className="w-full bg-white py-3.5 border-b border-gray-100 flex overflow-hidden whitespace-nowrap">
        <div className="animate-marquee flex items-center gap-6 text-[47px] font-bold text-[#000D12] tracking-wide">
          {[...Array(6)].map((_, i) => (
            <React.Fragment key={i}>
              <span className="bg-[linear-gradient(106.53deg,#00B4FD_-5.68%,#003ACE_86.98%)] bg-clip-text text-transparent">N7</span>
              <img src="/images/say.svg" className="w-14 h-14 opacity-20 grayscale" alt="*" />
              <span>Say 👋 to the new way of banking</span>
              <img src="/images/say.svg" className="w-14 h-14 opacity-20 grayscale" alt="*" />
              <span className="bg-[linear-gradient(106.53deg,#00B4FD_-5.68%,#003ACE_86.98%)] bg-clip-text text-transparent">CB7</span>
              <img src="/images/say.svg" className="w-14 h-14 opacity-20 grayscale" alt="*" />
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-6 relative z-10 pt-28 pb-32">

        {/* HUGE BACKGROUND TEXT "N7" */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="absolute top-[-3%] left-[15%] pointer-events-none select-none z-0"
        >
          <span
            className="font-['Archivo',sans-serif] font-medium text-[572.63px] leading-[120%] tracking-normal bg-clip-text text-[#E9F4F9]"
            style={{
              WebkitTextStroke: '1.59px transparent',
              backgroundImage: 'linear-gradient(44.88deg, #E9F4F9 19.96%, rgba(233,244,249,0) 86.99%), linear-gradient(106.53deg, #8EB5D5 0%, #8EB5D5 100%)'
            }}
          >
            N7
          </span>
        </motion.div>

        {/* ── BACKGROUND CURVES (bg-vector) ── */}
        <div className="absolute top-[400px] left-[-100px] lg:left-[-50px] w-[600px] lg:w-[400px] pointer-events-none select-none z-0 overflow-visible">
          <img src="/images/bg-vector.svg" alt="Background Vector" className="w-full h-auto opacity-70" />
        </div>

        {/* ── RESPONSIVE GRID LAYOUT ── */}
        <div className="flex flex-col md:grid md:grid-cols-2 lg:grid-cols-3 gap-y-16 md:gap-x-12 md:gap-y-24 lg:gap-x-6 lg:gap-y-32 relative z-10 w-full mt-12 lg:mt-0">

          {/* --- ROW 1 --- */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="col-span-1 md:col-span-2 lg:col-span-1 lg:pr-6 lg:pt-10 flex flex-col items-center text-center lg:items-start lg:text-left"
          >
            <h2 className="text-[36px] lg:text-[53px] leading-[1.15] lg:leading-[120%] font-['Archivo',sans-serif] font-normal text-[#000D12] mb-6 tracking-tight">
              Digital banking <br className="hidden lg:block" /> out-of-the-box
            </h2>
            <p className="text-[15px] lg:text-[16px] text-[#465257] leading-[130%] font-normal mb-8 max-w-[400px]">
              N7 helps your financial institution improve the client experience, automate and optimize procedures
            </p>
            <div className="flex flex-col sm:flex-row lg:flex-col items-center lg:items-start gap-5 w-full sm:w-auto">
              <a
                className="inline-flex justify-center w-full sm:w-auto items-center px-[51px] py-[15px] rounded-[10px] bg-request-gradient text-white font-normal text-[15px] tracking-[0%] font-['Chivo%20Mono',monospace] hover:brightness-95 transition-colors duration-200 uppercase"
                href="#"
              >
                Request Demo
              </a>
              <a href="#" className="text-[14px] font-['Chivo_Mono',monospace] text-transparent bg-clip-text bg-request-gradient font-normal uppercase tracking-wider flex items-center gap-1 border-b border-[#0066FF] pb-0.5 hover:opacity-80">
                LEARN MORE <span className="text-[14px] ml-1">→</span>
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="col-span-1 flex justify-center relative z-20 md:order-none"
          >
            <PhoneMockup>
              <img src="/images/phone1.svg" alt="Phone 1 Dashboard UI" className="w-full h-full object-cover object-top" />
            </PhoneMockup>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="col-span-1 flex flex-col justify-center items-center text-center md:items-start md:text-left lg:items-start lg:text-left lg:pl-4 pt-8 md:pt-16 lg:pt-16 order-3 md:order-none lg:order-none"
          >
            <div className="text-[16px] font-['Archivo',sans-serif] font-medium text-[#000D12] mb-3">Fully compliant with regulatory <br className="hidden lg:block"/> requirement</div>
            <p className="text-[15px] lg:text-[16px] font-['Archivo',sans-serif] text-[#616B77] leading-[150%] mb-6 max-w-[280px]">
              The governance of risk management with regulations is achieved by our risk management framework that is fully integrated to work with digital bank's operational-risk protocols and procedures.
            </p>
            <div className="flex flex-col items-start gap-3">
              <div className="flex items-start gap-3 text-left"><CheckIcon /><span className="text-[15px] lg:text-[16px] text-[#677073] font-['Archivo',sans-serif] font-medium leading-snug">Pre-integrated Security System</span></div>
              <div className="flex items-start gap-3 text-left"><CheckIcon /><span className="text-[15px] lg:text-[16px] text-[#677073] font-['Archivo',sans-serif] font-medium leading-snug">Fully Compliant With Regulatory<br className="hidden lg:block"/>Requirement</span></div>
              <div className="flex items-start gap-3 text-left"><CheckIcon /><span className="text-[15px] lg:text-[16px] text-[#677073] font-['Archivo',sans-serif] font-medium leading-snug">Digitally Connected Core</span></div>
            </div>
          </motion.div>


          {/* --- ROW 2 --- */}
          <div className="col-span-1 hidden lg:block"></div> {/* Empty Left Track */}

          {/* On mobile, Phone 2 should appear BEFORE its text to keep rhythm (Phone -> Text -> Phone -> Text), 
              so we change DOM order or use order classes. For simplicity, we use flex-col on mobile. */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="col-span-1 flex justify-center relative z-20 order-5 md:order-none lg:order-none"
          >
            {/* Green box from user screenshot (omitted in final UI, just referencing position) */}
            <PhoneMockup>
              <img src="/images/phone2.svg" alt="Phone 2 Charts UI" className="w-full h-full object-cover object-top" />
            </PhoneMockup>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="col-span-1 flex flex-col justify-center items-center text-center md:items-start md:text-left lg:items-start lg:text-left lg:pr-4 order-6 md:order-none lg:order-none pt-8 lg:pt-0"
          >
            <div className="text-[16px] font-['Archivo',sans-serif] text-[#677073] font-medium mb-3">No legacy IT systems</div>
            <p className="text-[15px] lg:text-[16px] text-[#616B77] font-['Archivo',sans-serif] leading-[150%] mb-6 max-w-[280px]">
              Our Digital Banking solution and multilayered approach help financial institutions take advantage of digital transformation by ensuring customer trust and regulatory compliance.
            </p>
            <div className="flex flex-col items-start gap-3">
              <div className="flex items-start gap-3 text-left"><CheckIcon /><span className="text-[15px] lg:text-[16px] text-[#677073] font-['Archivo',sans-serif] font-medium leading-snug">Adaptive & intelligent API <br className="hidden lg:block"/> monetization</span></div>
              <div className="flex items-start gap-3 text-left"><CheckIcon /><span className="text-[15px] lg:text-[16px] text-[#677073] font-['Archivo',sans-serif] font-medium leading-snug">Ambient User Experience</span></div>
              <div className="flex items-start gap-3 text-left"><CheckIcon /><span className="text-[15px] lg:text-[16px] text-[#677073] font-['Archivo',sans-serif] font-medium leading-snug">Cloud-native With lower TCO</span></div>
            </div>
          </motion.div>




          {/* --- ROW 3 --- */}
          <div className="col-span-1 hidden lg:block"></div> {/* Empty Left Track */}

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="col-span-1 flex justify-center relative z-20 order-7 md:order-none lg:order-none"
          >
            <PhoneMockup>
              <img src="/images/phone3.svg" alt="Phone 3 Profile UI" className="w-full h-full object-cover object-top" />
            </PhoneMockup>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="col-span-1 flex flex-col justify-center items-center text-center md:items-start md:text-left lg:items-start lg:text-left lg:pl-4 lg:pt-20 order-8 md:order-none lg:order-none pt-8"
          >
            <div className="text-[16px] font-['Archivo',sans-serif] text-[#677073] font-medium mb-3">No traditional branches</div>
            <p className="text-[15px] lg:text-[16px] text-[#616B77] font-['Archivo',sans-serif] leading-[130%] mb-6 max-w-[280px]">
              Our Digital Banking out-of-the-box helps you to accelerate innovation while reducing risks and optimising operational costs for a seamless branchless experience.
            </p>
            <div className="flex flex-col items-start gap-3">
              <div className="flex items-start gap-3 text-left"><CheckIcon /><span className="text-[15px] lg:text-[16px] text-[#677073] font-['Archivo',sans-serif] font-medium leading-snug">Branchless & Paperless Banking</span></div>
              <div className="flex items-start gap-3 text-left"><CheckIcon /><span className="text-[15px] lg:text-[16px] text-[#677073] font-['Archivo',sans-serif] font-medium leading-snug">Digital Transformation Capability</span></div>
              <div className="flex items-start gap-3 text-left"><CheckIcon /><span className="text-[15px] lg:text-[16px] text-[#677073] font-['Archivo',sans-serif] font-medium leading-snug">Optimized, Adaptable and Scalable</span></div>
            </div>
          </motion.div>

        </div>

      </div>
         <CTA className="bg-transparent" bgText="N7" bgTextPosition="right" />
    </section>
  )
}
