import React from 'react';
import { BookOpen, Building, GraduationCap, Award, School } from 'lucide-react';

interface ProgramCard {
    icon: React.ReactNode;
    title: string;
    subtitle: string;
    description: string;
    bgColor: string;
    iconColor: string;
}

const AcademicPrograms: React.FC = () => {
    const programs: ProgramCard[] = [
        {
            icon: <BookOpen className="w-7 h-7" />,
            title: 'Primary School',
            subtitle: 'Nursery - Grade 5',
            description: 'Building strong foundations with focus on literacy, numeracy, and character development.',
            bgColor: 'bg-white',
            iconColor: 'bg-orange-500',
        },
        {
            icon: <School className="w-7 h-7" />,
            title: 'Middle School',
            subtitle: 'Grade 6 - Grade 8',
            description: 'Developing critical thinking and subject-specific knowledge for academic growth.',
            bgColor: 'bg-white',
            iconColor: 'bg-blue-900',
        },
        {
            icon: <GraduationCap className="w-7 h-7" />,
            title: 'High School',
            subtitle: 'Grade 9 - Grade 10',
            description: 'Preparing students for board examinations with comprehensive subject mastery.',
            bgColor: 'bg-white',
            iconColor: 'bg-red-500',
        },
        {
            icon: <Award className="w-7 h-7" />,
            title: 'College Section',
            subtitle: 'FSc / ICS / FA',
            description: 'Intermediate programs in Science, Commerce, and Arts with expert faculty guidance.',
            bgColor: 'bg-white',
            iconColor: 'bg-blue-800',
        },
    ];
    const programs1 = [
        {
            short: "AD",
            title: "Associate Degree",
            duration: "2-Year Program",
            border: "border-white/20",
            bgColor: "bg-white/10",
        },
        {
            short: "BD",
            title: "Bachelor Degree",
            duration: "4-Year Program",
            border: "border-orange-400/30",
            bgColor: "bg-[#F2AD0D]/20",
        },
    ];

    return (
        <section className="w-full bg-gradient-to-b from-gray-200 to-white py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-[85rem] mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 bg-[#0D3773]/10 text-[#0D3773] px-4 py-2 rounded-full mb-6">
                        <GraduationCap className="w-5 h-5" />
                        <span className="text-sm font-medium">Academic Excellence</span>
                    </div>

                    <h1 className="mt-6 text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
                        Our Academic Programs
                    </h1>

                    <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto mt-2">
                        From Primary School to University Level Education — comprehensive learning pathways for every student.
                    </p>
                </div>

                {/* Programs Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {programs.map((program, index) => (
                        <div
                            key={index}
                            className={`${program.bgColor} rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer`}
                        >
                            {/* Icon */}
                            <div className={`${program.iconColor} w-14 h-14 rounded-xl flex items-center justify-center text-white mb-6`}>
                                {program.icon}
                            </div>

                            {/* Content */}
                            <h3 className="text-xl font-bold text-gray-900 mb-2">
                                {program.title}
                            </h3>

                            <p className="text-orange-500 font-semibold text-sm mb-4">
                                {program.subtitle}
                            </p>

                            <p className="text-gray-600 text-sm leading-relaxed">
                                {program.description}
                            </p>
                        </div>
                    ))}
                </div>

                <div
                    className=" my-12  rounded-[40px] px-8 py-14 lg:px-14 lg:py-10
                     bg-gradient-to-r from-[#062B63] via-[#04306D] to-[#031E45]
                    shadow-xl"
                >
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                        {/* ================= LEFT CONTENT ================= */}
                        <div>
                            {/* Icon + Heading */}
                            <div className="flex items-center gap-5">

                                {/* Icon Box */}
                                <div className="w-14 h-14 rounded-2xl bg-orange-500 flex items-center justify-center">
                                    <Building  className="text-white w-7 h-7" />
                                </div>

                                {/* Title */}
                                <h2 className="text-3xl lg:text-4xl font-extrabold text-white">
                                    University Programs
                                </h2>
                            </div>

                            {/* Description */}
                            <p className="mt-6 text-lg text-gray-200 leading-relaxed max-w-xl">
                                Affiliated with renowned universities, we offer degree programs to
                                help students achieve their higher education goals.
                            </p>
                        </div>

                        {/* ================= RIGHT PROGRAM CARDS ================= */}
                        <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-end">

                            {programs1.map((program, index) => (
                                <div
                                    key={index}
                                    className={`w-full sm:w-[280px] rounded-3xl ${program.border} ${program.bgColor}
                                  backdrop-blur-md px-8 py-10 text-center shadow-lg`}
                                >
                                    {/* Circle Icon */}
                                    <div className="mx-auto w-20 h-20 rounded-full bg-orange-500 flex items-center justify-center">
                                        <span className="text-2xl font-bold text-[#062B63]">
                                            {program.short}
                                        </span>
                                    </div>

                                    {/* Title */}
                                    <h3 className="mt-7 text-xl font-bold text-white">
                                        {program.title}
                                    </h3>

                                    {/* Subtitle */}
                                    <p className="mt-2 text-gray-200 text-base">
                                        {program.duration}
                                    </p>
                                </div>
                            ))}

                        </div>
                    </div>
                </div>
            </div>

        </section>
    );
};

export default AcademicPrograms;