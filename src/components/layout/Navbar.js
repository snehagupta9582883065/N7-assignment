'use client'
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="w-full flex justify-center pt-8 px-4 relative z-50">
      <div className="w-full max-w-[900px] relative">
        <nav className="w-full glass-nav bg-[#2F2F2FB2] rounded-[12px] px-[10px] py-[9px] flex items-center justify-between shadow-[0_12px_40px_rgba(0,0,0,0.25)] relative z-20">
          {/* Logo */}
          <div className="flex items-center pl-2">
            <span className="text-[24px] font-medium text-[#E9F4F9] select-none font-['Archivo',sans-serif]">
              N7
            </span>
          </div>

          {/* Center menu links (Chivo Mono Medium) */}
          <div className="hidden md:flex items-center gap-8 font-['Chivo_Mono',monospace]">
            <a href="#" className="group flex items-center gap-1.5 text-[12px] font-medium tracking-[0%] text-[#E9F4F9] hover:text-white transition duration-200 uppercase">
              Solutions
              <svg className="w-3.5 h-3.5 text-[#E9F4F9] group-hover:text-white transition duration-200" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </a>
            <a href="#" className="group flex items-center gap-1.5 text-[12px] font-medium tracking-[0%] text-[#E9F4F9] hover:text-white transition duration-200 uppercase">
              Resources
              <svg className="w-3.5 h-3.5 text-[#E9F4F9] group-hover:text-white transition duration-200" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </a>
            <a href="#" className="text-[12px] font-medium tracking-[0%] text-[#E9F4F9] hover:text-white transition duration-200 uppercase">
              About Us
            </a>
          </div>

          {/* Action Button & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <a href="#" className="hidden sm:inline-block px-[37px] py-[5px] font-['Chivo_Mono',monospace] border border-[#E9F4F9] hover:border-white/40 rounded-[6px] text-[12px] font-normal tracking-wider text-white uppercase hover:bg-white/5 transition duration-300">
              Request Demo
            </a>
            
            {/* Mobile Toggle */}
            <button 
              className="sm:hidden inline-block px-5 py-[5px] font-['Chivo_Mono',monospace] border border-[#E9F4F9] hover:border-white/40 rounded-[6px] text-[12px] font-normal tracking-wider text-white uppercase hover:bg-white/5 transition duration-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="absolute top-[calc(100%+8px)] left-0 w-full glass-nav bg-[#2F2F2FB2] backdrop-blur-xl rounded-[12px] p-4 flex flex-col shadow-[0_20px_40px_rgba(0,0,0,0.3)] z-10 border border-white/10 sm:hidden origin-top"
            >
              <a href="#" className="text-[14px] font-medium font-['Chivo_Mono',monospace] text-[#E9F4F9] hover:text-white uppercase p-3 border-b border-white/5 transition-colors">Solutions</a>
              <a href="#" className="text-[14px] font-medium font-['Chivo_Mono',monospace] text-[#E9F4F9] hover:text-white uppercase p-3 border-b border-white/5 transition-colors">Resources</a>
              <a href="#" className="text-[14px] font-medium font-['Chivo_Mono',monospace] text-[#E9F4F9] hover:text-white uppercase p-3 border-b border-white/5 transition-colors">About Us</a>
              <a href="#" className="mt-4 text-center py-3.5 bg-[#00B4FD]/20 border border-[#00B4FD]/40 rounded-[8px] text-[13px] font-bold tracking-widest font-['Chivo_Mono',monospace] text-[#E9F4F9] uppercase hover:bg-[#00B4FD]/30 transition-colors">
                Request Demo
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
