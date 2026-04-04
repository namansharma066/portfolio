"use client";

import Spline from "@splinetool/react-spline";
import { motion } from "framer-motion";

export default function Hero3D() {
    return (
        <div className="relative w-full h-screen z-0 bg-[#0a0a0a] overflow-hidden">
            {/* The 3D model embedded using Spline */}
            <div className="absolute inset-0 z-0">
                <Spline 
                    scene="https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode" 
                    className="w-full h-full object-cover opacity-80"
                />
            </div>
            
            {/* Overlay Text */}
            <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-center px-8 md:px-20 items-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                >
                    <h2 className="text-5xl md:text-8xl font-bold tracking-tighter text-white drop-shadow-2xl">
                        Naman Sharma.
                    </h2>
                    <p className="text-xl md:text-3xl text-gray-300 mt-4 font-light tracking-wide max-w-2xl mx-auto drop-shadow-lg">
                        Manufacturing System Engineer
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm font-mono tracking-widest text-gray-400 uppercase">
                        <span>Process Optimization</span>
                        <span>•</span>
                        <span>Robotics</span>
                        <span>•</span>
                        <span>Automation</span>
                    </div>
                    <div className="mt-12 pointer-events-auto flex justify-center gap-4 flex-wrap">
                        <a 
                            href="/resume.pdf"
                            download="Naman_Sharma_Resume.pdf"
                            className="inline-block px-8 py-3 rounded-full border border-white/20 bg-white/5 text-white font-medium hover:bg-white/10 hover:border-white/40 transition backdrop-blur-md shadow-[0_0_15px_rgba(255,255,255,0.05)]"
                        >
                            Download Resume
                        </a>
                        <a 
                            href="/portfolio.pdf"
                            download="Naman_Sharma_Portfolio.pdf"
                            className="inline-block px-8 py-3 rounded-full border border-white/20 bg-white/5 text-white font-medium hover:bg-white/10 hover:border-white/40 transition backdrop-blur-md shadow-[0_0_15px_rgba(255,255,255,0.05)]"
                        >
                            Download Portfolio
                        </a>
                    </div>
                </motion.div>
            </div>

            {/* Gradient overlay to blend it smoothly into the content below */}
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none z-20" />
        </div>
    );
}
