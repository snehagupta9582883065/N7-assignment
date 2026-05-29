import React from 'react'
import { footerSolutionsLinks, footerN7BankingLinks, footerSocialLinks } from '../../constants/data'

export default function Footer() {

  const renderArrowIcon = () => (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#00B4FD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-80 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-1">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  )

  return (
    <footer className="w-full bg-transparent pt-32 pb-12 px-6 sm:px-12 border-t border-[#ffffff05]">
      <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-20 lg:gap-8">

        {/* Left Logo */}
        <div className="w-full lg:w-[35%] flex justify-center lg:justify-start items-center lg:items-start mb-8 lg:mb-0">
          <h1 className="text-[180px] md:text-[220px] lg:text-[260px] font-semibold leading-[0.8] tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-[#00B4FD] to-[#0044FF] font-['Archivo',sans-serif] select-none text-center lg:text-left">
            N7
          </h1>
        </div>

        {/* Right Content */}
        <div className="lg:w-[65%] flex flex-col gap-20">

          {/* Top Addresses Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 md:gap-8">
            <div>
              <h4 className="text-[#E9F4F9] text-[16px] font-['Archivo',sans-serif] mb-6">London</h4>
              <p className="text-[#A3AFB4] text-[16px] font-['Archivo',sans-serif] leading-[1.6]">
                Linktia Infosystems Ltd – CB7,<br />
                26 Main Road Sundridge,TN14 6EP,
                England, United Kingdom.
              </p>
            </div>
            <div>
              <h4 className="text-[#E9F4F9] text-[16px] font-['Archivo',sans-serif] mb-6">Dubai</h4>
              <p className="text-[#A3AFB4] text-[16px] font-['Archivo',sans-serif] leading-[1.6]">
                Linktia Infosystems Ltd
                CB7,Jumeirah Business, Center 5
                Cluster W, Jumeirah Lakes Towers,
                Dubai, United Arab Emirates
              </p>
            </div>
            <div>
              <h4 className="text-[#E9F4F9] text-[16px] font-['Archivo',sans-serif] mb-6">Pune</h4>
              <p className="text-[#A3AFB4] text-[16px] font-['Archivo',sans-serif] leading-[1.6]">
                Linktia Infosystems Ltd
                CB7,Nirmal, Anand Nagar,
                Suncity Road, Pune,
                Maharashtra, 411041, India
              </p>
            </div>
          </div>

          {/* Bottom Links Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 md:gap-8">
            {/* Solutions Column */}
            <div>
              <h4 className="text-[#E9F4F9] text-[16px] font-['Archivo',sans-serif] mb-6">Solutions</h4>
              <ul className="flex flex-col gap-5">
                {footerSolutionsLinks.map((link, idx) => (
                  <li key={idx}>
                    <a href="#" className="group flex justify-between items-start text-[#A3AFB4] text-[16px] font-['Archivo',sans-serif] hover:text-[#E9F4F9] transition-colors w-full max-w-[200px]">
                      <span className="leading-[1.1] whitespace-pre-line">{link}</span>
                      {renderArrowIcon()}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* N7 Banking Column */}
            <div>
              <h4 className="text-[#E9F4F9] text-[16px] font-['Archivo',sans-serif] mb-6">N7 Banking</h4>
              <ul className="flex flex-col gap-5">
                {footerN7BankingLinks.map((link, idx) => (
                  <li key={idx}>
                    <a href="#" className="group flex justify-between items-start text-[#A3AFB4] text-[16px] font-['Archivo',sans-serif] hover:text-[#E9F4F9] transition-colors w-full max-w-[160px]">
                      <span className="leading-[1.1] whitespace-pre-line">{link}</span>
                      {renderArrowIcon()}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Our Socials Column */}
            <div>
              <h4 className="text-[#E9F4F9] text-[16px] font-['Archivo',sans-serif] mb-6">Our Socials</h4>
              <ul className="flex flex-col gap-5">
                {footerSocialLinks.map((link, idx) => (
                  <li key={idx}>
                    <a href="#" className="group flex justify-between items-start text-[#A3AFB4] text-[16px] font-['Archivo',sans-serif] hover:text-[#E9F4F9] transition-colors w-full max-w-[160px]">
                      <span className="leading-[1.1] whitespace-pre-line">{link}</span>
                      {renderArrowIcon()}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-[1400px] mx-auto mt-24">
        <div className="w-full flex lg:justify-end">
          <div className="lg:w-[65%]">
            <p className="text-[#586E84] text-[11px] sm:text-[12px] font-['Archivo',sans-serif] leading-[1.6] max-w-[850px]">
              Copyright © 2022 by Linktia Infosystems Limited — [CB7 and N7 as Commercial Brand] — [Registered under the Companies Act 2006 in England and Wales | Number of Incorporation 13100992]
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
