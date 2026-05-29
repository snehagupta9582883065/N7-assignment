import { motion } from 'framer-motion'

export default function Hero() {
    return (
        <section className="max-w-[1240px] mx-auto px-4 sm:px-8 pt-12 lg:pt-0 pb-10 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-1 items-center">

                {/* Left Column (Content) */}
                <div className="lg:col-span-7 flex flex-col justify-center items-center lg:items-start text-center lg:text-left">
                    <h1 className="text-[36px] sm:text-[42px] lg:text-[67px] font-['Archivo',sans-serif] font-medium leading-[110%] lg:leading-[120%] tracking-[-1%] text-[#E9F4F9]">
                        The new foundation
                        <br className="hidden sm:block" />
                        {' '}of modern banking
                    </h1>

                    <p className="mt-6 text-[16px] text-[#E9F4F9] leading-[130%] font-normal max-w-[480px] mx-auto lg:mx-0">
                        We drive innovation and growth, provide seamless customer experience and operational excellence
                    </p>

                    {/* Action buttons */}
                    <div className="mt-9 flex flex-col sm:flex-row gap-4 items-center justify-center lg:justify-start w-full sm:w-auto">
                        <a
                            className="inline-flex justify-center w-full sm:w-auto items-center px-[30px] lg:px-[51px] py-[15px] rounded-[10px] bg-request-gradient text-white font-normal text-[15px] tracking-[0%] font-['Chivo%20Mono',monospace] hover:brightness-95 transition-colors duration-200 uppercase"
                            href="#"
                        >
                            Request Demo
                        </a>

                        <a
                            className="inline-flex justify-center w-full sm:w-auto items-center px-[30px] lg:px-[59px] py-[15px] rounded-[10px] border border-[#E9F4F9] text-[#E9F4F9] font-normal text-[15px] tracking-[0%] font-['Chivo%20Mono',monospace] hover:border-white/40 hover:bg-white/5 transition-all duration-200 uppercase"
                            href="#"
                        >
                            Contact Us
                        </a>
                    </div>
                </div>

                {/* Right column — photo + overlapping glass cards */}
                <div className="lg:col-span-5 relative mt-12 lg:mt-0 flex justify-center lg:justify-start">
                    <div className="hero-visual relative w-full max-w-[520px] sm:max-w-[540px] min-h-[440px] sm:min-h-[500px] mx-auto lg:mx-0 translate-x-0 lg:-translate-x-10 xl:-translate-x-14">

                        {/* Glow Gradient Behind Photo */}
                        <div
                            className="absolute left-[34%] top-[52%] -translate-x-[30%] -translate-y-1/2 z-0 pointer-events-none w-[350px] h-[350px] sm:w-[650px] sm:h-[650px]"
                            style={{
                                background: 'radial-gradient(circle, rgba(0, 180, 253, 0.4) 0%, rgba(0, 58, 206, 0.2) 35%, rgba(0,0,0,0) 55%)',
                            }}
                        ></div>

                        {/* Central photo */}
                        <div
                            className="absolute left-[50%] sm:left-[34%] top-[50%] sm:top-[52%] -translate-x-[50%] sm:-translate-x-[30%] -translate-y-1/2 w-[280px] sm:w-[400px] h-[310px] sm:h-[298px] rounded-[31px] overflow-hidden z-[1] shadow-[0_24px_48px_rgba(0,0,0,0.45)]"
                        >
                            <img
                                src="/images/banner.jpg"
                                alt="Woman banking on phone"
                                className="w-full h-full object-cover object-center"
                            />
                        </div>

                        {/* Balance card — top right */}
                        <div className="absolute z-[20] top-[0px] right-0 sm:top-[158px] sm:right-1 lg:right-[-70px] scale-[0.6] sm:scale-100 origin-top-right">
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.12, duration: 0.5 }}
                                className="glass-panel rounded-[12px] w-[236px] p-[3px]"
                            >
                                <div className='bg-[#FFFFFFB2] rounded-[11px] py-3 px-1.5'>
                                    <div className="flex items-center justify-between gap-2">
                                        <div className="flex items-center gap-2 min-w-0">
                                            <img
                                                src="/images/toni.jpg"
                                                alt="Toni Kross"
                                                className="w-7 h-7 rounded-[8px] object-cover flex-shrink-0"
                                            />
                                            <div className="min-w-0">
                                                <div className="text-[9px] font-bold text-[#0D0D0C] mb-1 leading-[100%]">Toni Kross</div>
                                                <div className="text-[7px] text-[#6A6662] font-normal">Good Morning</div>
                                            </div>
                                        </div>
                                        <div className="w-5 h-5 rounded-[4px] bg-[#FFFAFA33] flex items-center justify-center flex-shrink-0">
                                            <svg className="w-[14px] h-[14px] text-[#0D0D0C]" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
                                            </svg>
                                        </div>
                                    </div>

                                    <div className="mt-3">
                                        <div className="text-[7.5px] font-normal mb-1 text-[#6A6662]">Total balance</div>
                                        <div className="mt-0.5 text-[15px] font-bold text-[#081E69] font-['Gilroy-Bold',sans-serif] leading-none">
                                            <span>$42,295.00 </span>
                                            <span>USD</span>
                                        </div>
                                    </div>

                                    <div className="my-3 border-t border-[#e5e7eb]" />

                                    <div className="flex items-start justify-between gap-1">
                                        {[
                                            {
                                                label: 'Fund Transfer',
                                                icon: (
                                                    <img src="/images/t1.svg" alt="Fund Transfer" className="w-[13px] h-[13px]" />
                                                ),
                                            },
                                            {
                                                label: 'Add Money',
                                                icon: (
                                                    <img src="/images/t2.svg" alt="Add Money" className="w-[13px] h-[13px]" />
                                                ),
                                            },
                                            {
                                                label: 'More',
                                                icon: (
                                                    <img src="/images/t3.svg" alt="More" className="w-[13px] h-[13px]" />
                                                ),
                                            },
                                        ].map(({ icon, label }) => (
                                            <button key={label} type="button" className="flex flex-col items-center gap-1 flex-1">
                                                <div className="w-[32px] h-[32px] rounded-[9px] bg-[#FFFAFA33] flex items-center justify-center">
                                                    {icon}
                                                </div>
                                                <span className="text-[7.5px] font-bold text-[#0D0D0C] text-center leading-tight">{label}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        </div>

                        {/* Recent activity card — bottom left */}
                        <div className="absolute z-[20] bottom-[30px] left-[5px] sm:bottom-[120px] sm:left-1 lg:left-[-75px] scale-[0.6] sm:scale-100 origin-bottom-left">
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.22, duration: 0.5 }}
                                className="glass-panel rounded-[11px] w-[256px] p-[3px]"
                            >
                                <div className='bg-[#FFFFFFB2] rounded-[11px] py-2 px-1.5'>
                                    <div className="text-[12.5px] font-bold text-[#0F0F0F] mb-2.5">Recent activity</div>

                                    <div className="flex flex-wrap items-center gap-1">
                                        {['This Day', 'This Week', 'This Month', '6 Month'].map((tab) => (
                                            <span
                                                key={tab}
                                                className={`text-[7.5px] font-normal px-2 py-[3px] rounded-full ${tab === 'This Week'
                                                    ? 'bg-[#081E69] text-white font-bold'
                                                    : 'bg-[#F8F8F8] text-[#374151] border border-[#e5e7eb]'
                                                    }`}
                                            >
                                                {tab}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="mt-3 pt-2 flex items-center gap-2.5">
                                        <div className="w-8 h-8 rounded-[10px] bg-[#9280FD] flex items-center justify-center flex-shrink-0">
                                            <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                                            </svg>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="text-[10.1px] font-bold text-[#0B0B0B] leading-tight">
                                                To Jin <span className="font-semibold text-[#5A5D5F]"> ∙ Work</span>
                                            </div>
                                            <div className="text-[12px] text-[#414244] mt-1 font-['Gilroy-Bold',sans-serif]">12 Jun 2022</div>
                                        </div>
                                        <div className="text-[10px] font-extrabold text-[#0B0B0B] font-['Gilroy-Bold',sans-serif] flex-shrink-0">-$59</div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>

                </div>
            </div>

            {/* Trusted By Logos Row */}
            <div className="mt-10 mb-6 flex flex-col lg:flex-col lg:items-start justify-center lg:justify-start">
                <span className="text-[14px] sm:text-[16px] font-medium font-['Archivo',sans-serif] tracking-widest text-[#A3AFB4] mb-4 lg:mb-0 lg:mr-6 shrink-0 text-center lg:text-left">
                    Trusted By:
                </span>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 sm:gap-x-8 gap-y-4 opacity-50 hover:opacity-75 transition-opacity duration-300 mt-4">
                    {/* SHELLS */}
                    <div className="flex items-center gap-1.5 text-[#586E84]">
                        <img src="/images/trusted/shell.svg" alt="SHELLS" className="w-5 h-5" />
                        <span className="text-[14px] font-bold tracking-widest uppercase">SHELLS</span>
                    </div>

                    {/* SmartFinder */}
                    <div className="flex items-center gap-1.5 text-[#586E84]">
                        <img src="/images/trusted/SmartFinder.svg" alt="SmartFinder" className="w-5 h-5" />
                        <span className="text-[14px] font-extrabold tracking-tight">SmartFinder</span>
                    </div>

                    {/* Zoomerr */}
                    <div className="flex items-center gap-1 text-[#586E84]">
                        <img src="/images/trusted/Zoomerr.svg" alt="Zoomerr" className="w-5 h-5" />
                        <span className="text-[14px] font-extrabold tracking-tighter italic">Zoomerr</span>
                    </div>

                    {/* ArtVenue */}
                    <div className="flex items-center gap-1.5 text-[#586E84]">
                        <img src="/images/trusted/ArtVenue.svg" alt="ArtVenue" className="w-5 h-5" />
                        <span className="text-[14px] font-bold tracking-tight">ArtVenue</span>
                    </div>

                    {/* kontrastr */}
                    <div className="flex items-center gap-1.5 text-[#586E84]">
                        <img src="/images/trusted/kontrastr.svg" alt="kontrastr" className="w-5 h-5" />
                        <span className="text-[14px] font-semibold tracking-wider">kontrastr</span>
                    </div>

                    {/* WAVESMARATHON */}
                    <div className="flex items-center gap-1.5 text-[#586E84]">
                        <img src="/images/trusted/WAVESMARATHON.svg" alt="Wavesmarathon" className="w-5 h-5" />
                        <span className="text-[14px] font-black tracking-widest uppercase">Wavesmarathon</span>
                    </div>
                </div>
            </div>
        </section>
    )
}
