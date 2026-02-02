'use client';

import { ArrowRight, BookOpen, Users, Award, GraduationCap } from 'lucide-react';
import { useState } from 'react';

export default function HeroSection() {
    const [isHovered, setIsHovered] = useState(false);

    const stats = [
        { number: '1000+', label: 'Students', },
        { number: '50+', label: 'Teachers', },
        { number: '15+', label: 'Years', },
    ];

    return (
        <section className="relative w-full   overflow-hidden"
            style={{
                background: 'linear-gradient(135deg, #0D3773 0%, #072755 50%, #174482 100%)',
            }}>


            <div className="relative max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 py-16 md:pb-32">
                <div className="absolute left-0 top-[-20] w-24 h-24 rounded-full  border border-white/30" />
                <div className=" grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    <div className="text-white space-y-8 order-2 lg:order-1">
                        {/* Subtitle */}
                        <div className="flex items-center gap-2 bg-[#F2AD0D]/20 px-4 py-2 rounded-full w-fit">
                            <GraduationCap className='text-[#FE7B02]' />
                            <span className="text-sm font-normal tracking-wider" style={{ color: '#FE7B02' }}>
                                Excellence in Education
                            </span>
                        </div>

                        {/* Heading */}
                        <div className="">
                            <h1 className="text-5xl md:text-6xl tracking-[-1.5px] font-bold text-white">
                                The Guiders
                            </h1>
                            <h2 className="text-3xl md:text-6xl font-bold tracking-[-1.5px] text-[#FE7B02]" >
                                School & College
                            </h2>
                        </div>

                        {/* Tagline */}
                        <p className="text-lg italic text-gray-200/60 font-light">
                            "Learning to Learn"
                        </p>

                        {/* Description */}
                        <p className="text-base md:text-lg text-gray-100 leading-relaxed max-w-lg">
                            Empowering young minds with quality education, moral values, and practical skills to build a brighter future. We foster an environment where every student discovers their potential and achieves excellence.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <button
                                onMouseEnter={() => setIsHovered(true)}
                                onMouseLeave={() => setIsHovered(false)}
                                className="px-8 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all duration-300 transform hover:scale-105"
                                style={{
                                    backgroundColor: '#FE7B02',
                                    color: 'white'
                                }}
                            >
                                Admission Open
                                <ArrowRight size={18} className={`transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`} />
                            </button>

                            <button className="px-8 py-3 rounded-lg font-semibold border-2 border-white text-white hover:bg-white hover:text-blue-900 transition-all duration-300">
                                Contact Us
                            </button>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-4 pt-8 border-t border-gray-300/20">
                            {stats.map((stat, index) => {
                                return (
                                    <div key={index} className=" group cursor-pointer">

                                        <p className="text-3xl font-bold text-[#FE7B02] ">{stat.number}</p>
                                        <p className="text-sm text-gray-400">{stat.label}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Right Illustration */}
                    <div className="relative h-96 md:h-full order-1 lg:order-2 flex items-center justify-center">
                        <div className="relative w-80 h-80 flex items-center justify-center">
                            {/* Large circle background */}
                            <div className="absolute inset-0 rounded-full opacity-20" style={{ backgroundColor: '#FE7B02' }} />

                            {/* Gradient circle */}
                            <div className="absolute inset-8 rounded-full" style={{
                                background: 'linear-gradient(135deg, rgba(254, 123, 2, 0.3) 0%, rgba(254, 123, 2, 0.1) 100%)',
                                border: '2px solid rgba(254, 123, 2, 0.2)'
                            }} />

                            {/* Icon container */}
                            <div className="relative z-10 flex items-center justify-center w-40 h-40 rounded-full" style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}>
                                <div className="flex items-center justify-center w-28 h-28 rounded-full" style={{ backgroundColor: '#FE7B02' }}>
                                    <GraduationCap size={64} className="text-white" />
                                </div>
                            </div>

                            {/* Floating badge */}
                            <div className="absolute top-4 right-2 w-12 h-12 rounded-xl  flex items-center justify-center" style={{ backgroundColor: '#FE7B02' }}>
                                <BookOpen size={28} className="text-black" />
                            </div>
                            <div className="absolute bottom-4 left-2 w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#fff' }}>
                                <Users size={28} className="text-black" />
                            </div>
                        </div>
                        <div className="absolute right-0 bottom-0 w-46 h-46 rounded-full  border border-white/30" />
                    </div>
                </div>
            </div>
            <svg
                className="absolute bottom-0 left-0 w-full"
                viewBox="0 0 1440 100"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="none"
            >
                <path
                    fill="white"
                    d="M0,40 C240,80 480,0 720,20 960,40 1200,80 1440,40 L1440,100 L0,100 Z"
                />
            </svg>
        </section>
    );
}
