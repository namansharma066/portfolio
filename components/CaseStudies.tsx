"use client";

import { motion } from "framer-motion";

const caseStudies = [
    {
        id: 1,
        title: "Automation-Led Production Ramp of EV Charging Cabinet Line",
        context: "A fully automated EV charging cabinet production line had stabilized at ~300 units. Market demand required scaling to 800 units without expanding footprint, increasing labor, adding major equipment, or compromising FPY.",
        architecture: "TIM dispensing, curing, transformer press-fit, TOX clinch, laser welding, adhesive dispense, Keyence vision inspection, HiPot testing, EOL validation, FANUC robotics, and Siemens PLC.",
        initialState: [
            "Output plateau: ~300 units",
            "HiPot FPY: 52%",
            "EOL queue congestion & Robot path inefficiencies",
            "Vision false rejects at higher speeds & Cure dwell limiting takt"
        ],
        executionDetails: [
            {
                step: "PLC & Controls Optimization",
                details: "Identified blocking wait states in HiPot-TCP/IP handshake, reworked sequences, removed redundant loops, balanced interlocks. HiPot FPY improved 52% → 91%."
            },
            {
                step: "Robotics Path & Motion Optimization",
                details: "Reduced non-value-added robot travel, tuned acceleration, eliminated deadtime, improved synchronization. Reduced cycle time while sustaining >95% FPY."
            },
            {
                step: "TIM Dispense & Thermal Stabilization",
                details: "Executed DOE on mass-flow. Implemented RPM-based PM on chillers. Integrated automated TIM pail lifting. Stabilized thermal interface uniformity (+6% line availability)."
            },
            {
                step: "Mechanical Assembly Validation",
                details: "Implemented real-time force-displacement monitoring. Validated Cp/Cpk >1.33. Integrated reject gating logic in PLC. Reduced rework."
            }
        ],
        results: [
            "Output scaled: 300 → 800 units",
            "HiPot FPY improved: 52% → 91%",
            "Station FPY maintained: >95%",
            "Line availability increased by 6%"
        ]
    },
    {
        id: 2,
        title: "Ultrasonic Cu-Cu Welding Stabilization & Capability Engineering",
        context: "Thick copper ultrasonic welding was pushed near equipment limits. Low FPY (~71%), 78% availability, high spare consumption, and process variability. The system lacked structured process control.",
        architecture: "Thick density copper material, customized sonotrode geometry, Ultrasonic Welding Cell.",
        initialState: [
            "FPY at 71%",
            "Availability at 78%",
            "Multiple uncontrolled parameters",
            "Operating beyond nominal capability"
        ],
        executionDetails: [
            {
                step: "Process Characterization & Failure Mode Engineering",
                details: "Defined optimal welding window. Developed full Process & Equipment FMEA. Prioritized RPN >100 risks and deployed formal troubleshooting guides."
            },
            {
                step: "Two-Factor DOE Validation",
                details: "Fault Injection DOE (56 samples) validated capability. Shifted from reactive adjustments to data-driven limits (Height Differential Cpk ≈ 1.745)."
            },
            {
                step: "Sonotrode Hardness Study",
                details: "Conducted material hardness and wear analysis. Adjusted limits to reduce stress, extending usable life per side by 59.2%."
            },
            {
                step: "Control System Improvements",
                details: "Deployed SPC per station, built Confluence documentation, optimized PM scheduling, secured critical spare inventory."
            }
        ],
        results: [
            "FPY improved: 71% → 95%+",
            "Availability improved: 78% → 98%",
            "Sonotrode lifespan increased: +59.2% per side",
            "Established statistically validated production limits"
        ]
    },
    {
        id: 3,
        title: "DCDC MVHV Insulator Press Automation & Vision Integration",
        context: "DCDC MVHV insulators were not fully seating within enclosure (≤1mm gap tolerance), risking field escapes and arc flash. The manual inspection process was inconsistent and labor-intensive (1000+ contained units/year).",
        initialState: [
            "Original Cycle Time: 242 seconds",
            "Manual inspection variability",
            "No formal rework structure",
            "Field escape potential"
        ],
        executionDetails: [
            {
                step: "Vision-Based Gap Detection",
                details: "Integrated Keyence IX camera system. Calibrated 1mm detection threshold and programmed PLC gating logic for automated pass/fail."
            },
            {
                step: "Secondary Force Validation",
                details: "Integrated load cell for press force confirmation to create a dual-layer inspection architecture (vision + force). Eliminated manual reliance."
            },
            {
                step: "PLC & Controls Integration",
                details: "Designed Siemens PLC logic for inspection gating and automated reject pathways to eliminate manual inspection loops."
            },
            {
                step: "Cycle Time Engineering",
                details: "Reduced CT from 242s to 163s by automating inspection, removing manual loops, and optimizing press sequencing."
            }
        ],
        results: [
            "Reduced Cycle Time: 242s → 163s",
            "Eliminated one headcount across 3 shifts",
            "Annual savings: ~$240,000 (ROI: ~3.5 months)",
            "Reduced field escapes to zero"
        ]
    }
];

export default function CaseStudies() {
    return (
        <section className="relative z-20 bg-[#0a0a0a] py-32 px-4 md:px-12 border-t border-white/5">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl md:text-8xl font-bold mb-20 tracking-tighter text-white"
                >
                    Engineering Cases
                </motion.h2>

                <div className="space-y-32">
                    {caseStudies.map((caseStudy, idx) => (
                        <motion.div
                            key={caseStudy.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.1 }}
                            viewport={{ once: true, margin: "-100px" }}
                            className="group relative"
                        >
                            {/* Accent Line */}
                            <div className="absolute -left-4 md:-left-12 top-0 bottom-0 w-1 bg-gradient-to-b from-white/20 via-white/5 to-transparent rounded-full" />
                            
                            <h3 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                                {caseStudy.title}
                            </h3>
                            
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                                {/* Left Column: Context & State */}
                                <div className="lg:col-span-5 space-y-8">
                                    <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-sm">
                                        <h4 className="text-xl font-bold text-white mb-3 flex items-center">
                                            <span className="w-2 h-2 rounded-full bg-blue-500 mr-3"></span>
                                            Problem Statement
                                        </h4>
                                        <p className="text-gray-300 leading-relaxed text-lg">
                                            {caseStudy.context}
                                        </p>
                                    </div>
                                    
                                    <div>
                                        <h4 className="text-xl font-bold text-white mb-4 border-b border-white/10 pb-2">Initial State</h4>
                                        <ul className="space-y-2">
                                            {caseStudy.initialState.map((state, i) => (
                                                <li key={i} className="text-gray-400 flex items-start">
                                                    <span className="text-gray-600 mr-3">→</span>
                                                    {state}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                {/* Right Column: Execution & Results */}
                                <div className="lg:col-span-7 space-y-12">
                                    <div>
                                        <h4 className="text-2xl font-bold text-white mb-6 border-b border-white/10 pb-2">Technical Execution</h4>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            {caseStudy.executionDetails.map((execution, i) => (
                                                <div key={i} className="bg-white/5 border border-white/5 p-6 rounded-xl hover:bg-white/10 transition-colors">
                                                    <h5 className="text-lg font-bold text-white mb-2">{execution.step}</h5>
                                                    <p className="text-gray-400 text-sm leading-relaxed">{execution.details}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="bg-[#121212] border border-green-500/20 p-8 rounded-2xl">
                                        <h4 className="text-2xl font-bold text-white mb-4 flex items-center">
                                            <span className="text-green-500 mr-3">⚡</span>
                                            Final Impact & Results
                                        </h4>
                                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {caseStudy.results.map((result, i) => (
                                                <li key={i} className="text-green-400/90 flex items-start font-medium">
                                                    <span className="mr-2">✓</span> {result}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
