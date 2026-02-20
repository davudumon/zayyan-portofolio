"use client";

import { useState } from "react";
import { projects, Project } from "@/data/resume";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import { SiGooglecolab, SiKaggle } from "react-icons/si";
import { motion, AnimatePresence } from "framer-motion";

const filters = ["All", "Website", "Machine Learning"] as const;
type Filter = (typeof filters)[number];

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.35, delay: index * 0.06 }}
            className="glass rounded-2xl overflow-hidden group hover:border-blue-500/50 transition-all duration-300"
        >
            {/* Category ribbon */}
            <div className="h-1 w-full bg-gradient-to-r from-blue-500 to-blue-400 opacity-60 group-hover:opacity-100 transition-opacity" />

            <div className="p-5 sm:p-6">
                {/* Top row */}
                <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-lg leading-tight truncate">
                            {project.title}
                        </h3>
                        <p className="text-blue-500 text-sm font-medium mt-0.5">
                            {project.role}
                        </p>
                    </div>
                    <span className="shrink-0 text-xs font-medium px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-500">
                        {project.category === "web" ? "Web" : "ML"}
                    </span>
                </div>

                {/* Date */}
                <p className="text-xs text-[var(--text-secondary)] mb-3">
                    {project.date}
                </p>

                {/* Descriptions */}
                <ul className="space-y-1.5 mb-4">
                    {project.description.slice(0, 3).map((d, i) => (
                        <li
                            key={i}
                            className="text-[var(--text-secondary)] text-sm flex items-start gap-2"
                        >
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500/60 mt-1.5 shrink-0" />
                            <span className="line-clamp-2">{d}</span>
                        </li>
                    ))}
                </ul>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.techStack.map((tech) => (
                        <span
                            key={tech}
                            className="text-xs px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-400 font-medium"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Links */}
                <div className="flex flex-wrap gap-2 pt-1">
                    {project.github && (
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-[#24292e] text-white hover:bg-[#2f363d] hover:scale-105 transition-all duration-200 shadow-sm"
                        >
                            <FiGithub size={16} />
                            GitHub
                        </a>
                    )}
                    {project.colab && (
                        <a
                            href={project.colab}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-[#F9AB00] text-[#1a1a1a] hover:bg-[#f0a000] hover:scale-105 transition-all duration-200 shadow-sm"
                        >
                            <SiGooglecolab size={16} />
                            Colab
                        </a>
                    )}
                    {project.kaggle && (
                        <a
                            href={project.kaggle}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-[#20BEFF] text-white hover:bg-[#1aa8e6] hover:scale-105 transition-all duration-200 shadow-sm"
                        >
                            <SiKaggle size={16} />
                            Kaggle
                        </a>
                    )}
                </div>
            </div>
        </motion.div>
    );
}

export default function Projects() {
    const [filter, setFilter] = useState<Filter>("All");

    const filtered = projects.filter((p) => {
        if (filter === "All") return true;
        if (filter === "Website") return p.category === "web";
        return p.category === "ml";
    });

    return (
        <section id="projects" className="section-padding relative">
            <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-80px" }}
                className="max-w-6xl mx-auto"
            >
                {/* Header */}
                <motion.div variants={fadeUp} className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                        Featured <span className="gradient-text">Projects</span>
                    </h2>
                </motion.div>

                {/* Filters */}
                <motion.div
                    variants={fadeUp}
                    className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-10"
                >
                    {filters.map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-4 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${filter === f
                                    ? "bg-blue-500 text-white shadow-lg shadow-blue-500/25"
                                    : "glass hover:border-blue-500/50"
                                }`}
                        >
                            {f === "Machine Learning" ? "Machine Learning" : f}
                        </button>
                    ))}
                </motion.div>

                {/* Cards */}
                <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                    <AnimatePresence mode="popLayout">
                        {filtered.map((project, i) => (
                            <ProjectCard key={project.title} project={project} index={i} />
                        ))}
                    </AnimatePresence>
                </motion.div>
            </motion.div>
        </section>
    );
}
