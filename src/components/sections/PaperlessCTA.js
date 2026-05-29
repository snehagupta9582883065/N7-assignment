import React from 'react'

export default function PaperlessCTA() {
  return (
    <section className="w-full py-24 px-6 sm:px-12 bg-transparent">
      <div className="max-w-[1240px] mx-auto flex flex-col lg:flex-row justify-between items-center gap-12">

        {/* Left Content */}
        <div className="flex flex-col max-w-[700px] text-center lg:text-left">
          <h2 className="text-[#E9F4F9] font-['Archivo',sans-serif] text-[30px] sm:text-[38px] lg:text-[53px] leading-[1.2] font-normal mb-6 tracking-tight">
            Take the full advantage of<br className="hidden lg:block" /> going paper-less now.
          </h2>
          <p className="text-[#A3AFB4] font-['Archivo',sans-serif] text-[15px] sm:text-[16px] leading-[130%] max-w-[600px] mx-auto lg:mx-0">
            CB7 helps your financial institution improve the client experience,<br className="hidden lg:block" />
            automate and optimize procedures, simplify banking operations
          </p>
        </div>

        {/* Right Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full lg:w-auto mt-4 lg:mt-0">
          <a
            className="inline-flex items-center justify-center w-full sm:w-auto px-[30px] lg:px-[59px] py-[15px] rounded-[10px] border border-[#E9F4F9] text-[#E9F4F9] font-normal text-[15px] tracking-[0%] font-['Chivo%20Mono',monospace] hover:border-white/40 hover:bg-white/5 transition-all duration-200 uppercase"
            href="#"
          >
            Contact Us
          </a>
          <a
            className="inline-flex items-center justify-center w-full sm:w-auto px-[30px] lg:px-[51px] py-[15px] rounded-[10px] bg-request-gradient text-white font-normal text-[15px] tracking-[0%] font-['Chivo%20Mono',monospace] hover:brightness-95 transition-colors duration-200 uppercase"
            href="#"
          >
            Request Demo
          </a>
        </div>

      </div>
    </section>
  )
}
