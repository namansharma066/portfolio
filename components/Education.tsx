"use client";

import { motion } from "framer-motion";

const education = [
    {
        degree: "MS in Engineering Management",
        institution: "University Of Dayton",
        location: "Dayton, OH"
    },
    {
        degree: "Btech in Mechanical Engineering",
        institution: "The Northcap University",
        location: "Gurugram, HR"
    }
];

const skills = [
    "Fanuc Robots", "Allen-Bradley", "Siemens PLCs", "Python", "MES (FactoryTalk)", "FX Systems",
    "OEE", "FMEA", "Cp/CpK", "DOE", "Takt Time", "Root Cause Analysis", "PFMEA", "GR&R",
    "HALCON", "Keyence", "AutoCAD", "SolidWorks", "ANSYS", "MATLAB", "AOI"
];

const certifications = [
    "Six Sigma Green Belt Certification",
    "Member of the Conference (MCA) - The Optical Society (OSA)",
    "The Coil Certification, International Project Management",
    "Six Sigma Yellow Belt Certification",
    "Six Sigma and operational Excellence",
    "Foundation of Engineering Management System"
];

export default function Education() {
    return (
        <section className="relative z-20 bg-[#121212] py-32 px-4 md:px-12">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl md:text-8xl font-bold mb-20 tracking-tighter text-white"
                >
                    Education & Skills
                </motion.h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
                    <div>
                        <h3 className="text-3xl font-bold text-white mb-8 border-b border-white/10 pb-4">Academic Background</h3>
                        <div className="space-y-10">
                            {education.map((edu, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                >
                                    <h4 className="text-3xl font-bold text-white mb-2">{edu.degree}</h4>
                                    <p className="text-2xl text-gray-400 mb-2">{edu.institution}</p>
                                    <p className="text-sm text-gray-500 font-mono uppercase tracking-widest">{edu.location}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                    <div>
                        <h3 className="text-3xl font-bold text-white mb-8 border-b border-white/10 pb-4">Certifications</h3>
                        <ul className="space-y-4">
                            {certifications.map((cert, index) => (
                                <motion.li
                                    key={index}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    className="flex items-start text-gray-300 text-lg leading-relaxed"
                                >
                                    <span className="text-white mr-4 mt-1 opacity-50">✦</span>
                                    {cert}
                                </motion.li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-20">
                    <h3 className="text-3xl font-bold text-white mb-8 border-b border-white/10 pb-4">Technical Proficiencies</h3>
                    <div className="flex flex-wrap gap-3">
                        {skills.map((skill, index) => (
                            <motion.span
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.3, delay: index * 0.05 }}
                                viewport={{ once: true }}
                                className="px-5 py-2.5 bg-white/5 border border-white/10 rounded-full text-gray-300 text-base md:text-lg backdrop-blur-sm hover:bg-white/10 transition-colors"
                            >
                                {skill}
                            </motion.span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
