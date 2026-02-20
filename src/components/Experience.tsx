"use client";

import { useState, useEffect } from "react";
import { experiences } from "@/data/resume";
import { FiBriefcase, FiCalendar } from "react-icons/fi";
import { motion } from "framer-motion";

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function Experience() {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 768);
        check();
        window.addEventListener("resize", check);
        return () => window.removeEventListener("resize", check);
    }, []);

    return (
        <section id="experience" className="section-padding relative">
            <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-80px" }}
                className="max-w-4xl mx-auto"
            >
                {/* Header */}
                <motion.div variants={fadeUp} className="text-center mb-10 sm:mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                        Organizational <span className="gradient-text">Experience</span>
                    </h2>
                </motion.div>

                {/* Timeline */}
                <div className="relative">
                    {/* Center line */}
                    <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-blue-500/20 -translate-x-1/2" />

                    <div className="space-y-10">
                        {experiences.map((exp, i) => {
                            const isLeft = i % 2 === 0;
                            return (
                                <motion.div
                                    key={i}
                                    initial={{
                                        opacity: 0,
                                        x: isMobile ? -30 : isLeft ? -40 : 40,
                                    }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, margin: "-60px" }}
                                    transition={{ duration: 0.5, delay: 0.1 }}
                                    className={`relative flex items-start gap-6 md:gap-0 ${isLeft ? "md:flex-row" : "md:flex-row-reverse"
                                        }`}
                                >
                                    {/* Timeline dot */}
                                    <div className="absolute left-4 md:left-1/2 -translate-x-1/2 z-10">
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            whileInView={{ scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{
                                                type: "spring",
                                                stiffness: 300,
                                                damping: 20,
                                                delay: 0.2,
                                            }}
                                            className="w-3 h-3 rounded-full bg-blue-500 ring-4 ring-[var(--bg-primary)]"
                                        />
                                    </div>

                                    {/* Card */}
                                    <div
                                        className={`ml-10 md:ml-0 md:w-[calc(50%-2rem)] ${isLeft ? "md:pr-0 md:mr-auto" : "md:pl-0 md:ml-auto"
                                            }`}
                                    >
                                        <div className="glass rounded-2xl p-5 hover:border-blue-500/50 transition-all duration-300">
                                            <div className="flex items-center gap-2 mb-2">
                                                <FiBriefcase className="text-blue-500" size={16} />
                                                <h3 className="font-bold text-lg">{exp.title}</h3>
                                            </div>
                                            <p className="text-blue-500 font-medium text-sm">
                                                {exp.organization}
                                            </p>
                                            <div className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)] mt-1 mb-3">
                                                <FiCalendar size={12} />
                                                {exp.date}
                                            </div>
                                            <ul className="space-y-1.5">
                                                {exp.description.map((d, j) => (
                                                    <li
                                                        key={j}
                                                        className="text-[var(--text-secondary)] text-sm flex items-start gap-2"
                                                    >
                                                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500/60 mt-1.5 shrink-0" />
                                                        <span>{d}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
