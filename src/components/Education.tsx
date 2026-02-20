"use client";

import { education, certifications } from "@/data/resume";
import { FiAward, FiBookOpen } from "react-icons/fi";
import { motion } from "framer-motion";

const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const slideLeft = {
    hidden: { opacity: 0, x: -40 },
    show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const slideRight = {
    hidden: { opacity: 0, x: 40 },
    show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function Education() {
    return (
        <section id="education" className="section-padding relative">
            <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-80px" }}
                className="max-w-5xl mx-auto"
            >
                {/* Section header */}
                <motion.div variants={fadeUp} className="text-center mb-10 sm:mb-16">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                        Education & <span className="gradient-text">Awards</span>
                    </h2>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
                    {/* Education */}
                    <motion.div variants={slideLeft}>
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-500">
                                <FiBookOpen size={20} />
                            </div>
                            <h3 className="text-xl font-bold">Education</h3>
                        </div>
                        <div className="space-y-4">
                            {education.map((edu, i) => (
                                <motion.div
                                    key={edu.institution}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: i * 0.1 }}
                                    className="p-5 rounded-2xl glass hover:border-blue-500/50 transition-all duration-300"
                                >
                                    <h4 className="font-semibold text-lg">{edu.degree}</h4>
                                    <p className="text-blue-500 font-medium text-sm mt-1">
                                        {edu.institution}
                                    </p>
                                    <div className="flex items-center gap-3 mt-2 text-sm text-[var(--text-secondary)]">
                                        <span>{edu.year}</span>
                                        {edu.gpa && (
                                            <>
                                                <span>•</span>
                                                <span className="font-medium text-blue-500">
                                                    GPA: {edu.gpa}
                                                </span>
                                            </>
                                        )}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Certifications & Awards */}
                    <motion.div variants={slideRight}>
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-500">
                                <FiAward size={20} />
                            </div>
                            <h3 className="text-xl font-bold">Certifications & Awards</h3>
                        </div>
                        <div className="space-y-4">
                            {certifications.map((cert, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.4, delay: i * 0.1 }}
                                    className="p-5 rounded-2xl glass hover:border-blue-500/50 transition-all duration-300 flex items-start gap-3"
                                >
                                    <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                                    <p className="font-medium text-sm">{cert}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
}
