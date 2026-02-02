"use client";

import { Eye, Target, Heart } from "lucide-react";

export default function AboutInstitution() {
    return (
        <section className="w-full bg-white py-16 px-6 lg:px-20">
            <div className="mx-auto max-w-[85rem] grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">

                {/* ================= LEFT CONTENT ================= */}
                <div>
                    {/* Small Badge */}
                    <span className="flex w-fit items-center px-4 py-1 text-sm font-medium rounded-full bg-orange-100 text-orange-600">
                        < div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#FE7B02' }} />
                        <span className="text-sm ml-2 font-normal tracking-wider text-[#0D3773]" >
                            About Our Institution
                        </span>

                    </span>

                    {/* Heading */}
                    <h2 className="mt-6 text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
                        Building Tomorrow&apos;s{" "}
                        <span className="text-[#0D3773]">Leaders Today</span>
                    </h2>

                    {/* Description */}
                    <p className="mt-5 text-gray-600 leading-relaxed max-w-xl">
                        The Guiders School & College is dedicated to providing holistic
                        education that nurtures intellectual growth, moral development, and
                        practical skills. We believe in fostering an environment where every
                        student can discover their potential and achieve excellence.
                    </p>

                    {/* Feature Cards */}
                    <div className="mt-10 space-y-5">

                        {/* Vision */}
                        <div className="flex gap-4 p-5 rounded-2xl bg-gray-50 hover:shadow-md transition">
                            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                                <Eye size={22} />
                            </div>
                            <div>
                                <h4 className="font-semibold text-gray-900">Our Vision</h4>
                                <p className="text-sm text-gray-600 mt-1">
                                    To be a leading educational institution that produces morally
                                    upright, academically excellent, and socially responsible
                                    citizens.
                                </p>
                            </div>
                        </div>

                        {/* Mission */}
                        <div className="flex gap-4 p-5 rounded-2xl bg-gray-50 hover:shadow-md transition">
                            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                                <Target size={22} />
                            </div>
                            <div>
                                <h4 className="font-semibold text-gray-900">Our Mission</h4>
                                <p className="text-sm text-gray-600 mt-1">
                                    To provide quality education with Islamic values, preparing
                                    students for higher education and professional success in a
                                    competitive world.
                                </p>
                            </div>
                        </div>

                        {/* Values */}
                        <div className="flex gap-4 p-5 rounded-2xl bg-gray-50 hover:shadow-md transition">
                            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-red-100 text-red-600">
                                <Heart size={22} />
                            </div>
                            <div>
                                <h4 className="font-semibold text-gray-900">Our Values</h4>
                                <p className="text-sm text-gray-600 mt-1">
                                    Excellence, integrity, discipline, respect, and continuous
                                    learning form the foundation of our educational philosophy.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>

                {/* ================= RIGHT STATS CARD ================= */}
                <div className="relative flex justify-center ">

                    {/* Main Card */}
                    <div className="w-full max-w-xl rounded-3xl bg-gradient-to-r from-blue-950 to-blue-800 p-10 text-white shadow-xl relative overflow-hidden">

                        {/* Decorative Background */}
                        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top,white,transparent)]"></div>

                        {/* Main Stat */}
                        <h3 className="text-6xl font-extrabold text-orange-400 relative z-10">
                            15+
                        </h3>

                        <p className="mt-3 text-xl font-semibold relative z-10">
                            Years of Excellence
                        </p>

                        <p className="mt-2 text-sm text-gray-200 max-w-sm relative z-10">
                            Serving the community with dedication, producing thousands of
                            successful students who are now contributing to society.
                        </p>



                        {/* Badge Top Right */}

                    </div>
                    <div className="absolute top-[-30] right-6 bg-orange-500 text-white px-4 py-3 rounded-2xl shadow-lg text-center">
                        <p className="text-lg font-bold">98%</p>
                        <p className="text-xs">Pass Rate</p>
                    </div>
                    {/* Badge Bottom Left */}
                    <div className="absolute bottom-[-30] left-6 bg-white text-gray-900 px-4 py-2 rounded-xl shadow-md text-sm font-semibold">
                        A+ <span className="block text-xs font-normal">Board Results</span>
                    </div>
                </div>

            </div>
        </section>
    );
}
