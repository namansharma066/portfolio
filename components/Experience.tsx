"use client";

import { motion } from "framer-motion";

const experiences = [
    {
        company: "Tesla INC.",
        role: "Manufacturing Engineer",
        period: "Mar 2024 - Present",
        description: "Supported ramp-up of $26M V4 charging Cabinet automated production line. Ownership of factory build readiness. Led improvement of V4 Charging cable’s Ultrasonic Welders resulting in >95% First Pass Yield.",
    },
    {
        company: "SINBON ELECTRONICS CO. LTD.",
        role: "Manufacturing Engineer",
        period: "Apr 2023 - Feb 2024",
        description: "Led EVT to PVT builds for EV Supercharger assemblies. Increased production capacity by 143% by integrating PLC logic, and deployed Keyence AOI systems for validation.",
    },
    {
        company: "Slesha Inc.",
        role: "Manufacturing Process Engineer",
        period: "Sep 2022 - Mar 2023",
        description: "Analyzed yield, downtime, and defect data to drive root-cause investigations. Applied SPC, Cp/Cpk analysis, and developed OEE dashboards.",
    },
    {
        company: "MSME, Tech. Development Center",
        role: "Manufacturing Engineer",
        period: "Jun 2019 - Jul 2020",
        description: "Supported product lifecycle through APQP/FMEA/ISO controls with basic hardware validation and ANSYS studies.",
    },
    {
        company: "Maruti Suzuki India Ltd.",
        role: "Manufacturing Engineer",
        period: "Jun 2018 - Apr 2019",
        description: "Supported PPAP, ECO documentation, and Kaizen/5S improvements to stabilize automotive manufacturing lines.",
    },
];

export default function Experience() {
    return (
        <section className="relative z-20 bg-[#0a0a0a] py-32 px-4 md:px-12 border-t border-white/5">
            <div className="max-w-4xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl md:text-7xl font-bold mb-20 tracking-tighter text-white text-center"
                >
                    Career Timeline
                </motion.h2>

                <div className="relative border-l border-white/20 ml-4 md:ml-0 md:pl-0 space-y-12">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="relative pl-8 md:pl-12"
                        >
                            <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]" />

                            <div className="text-sm text-gray-500 font-mono mb-2 uppercase tracking-widest">{exp.period}</div>
                            <h3 className="text-3xl font-bold text-white mb-1">{exp.company}</h3>
                            <h4 className="text-xl text-gray-400 mb-4">{exp.role}</h4>
                            <p className="text-gray-300 leading-relaxed max-w-2xl">
                                {exp.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
