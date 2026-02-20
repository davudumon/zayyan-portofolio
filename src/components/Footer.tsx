"use client";

import { personalInfo } from "@/data/resume";
import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from "react-icons/fi";
import { motion } from "framer-motion";

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
};

const navLinks = [
    { label: "About", href: "#about" },
    { label: "Education", href: "#education" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
];

const socials = [
    { icon: FiGithub, href: personalInfo.github, label: "GitHub" },
    { icon: FiLinkedin, href: personalInfo.linkedin, label: "LinkedIn" },
    {
        icon: FiMail,
        href: `mailto:${personalInfo.email}`,
        label: "Email",
    },
];

export default function Footer() {
    return (
        <footer className="relative mt-20">
            {/* Gradient top border */}
            <div className="h-px w-full bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

            <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-40px" }}
                className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12"
            >
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10">
                    {/* Brand column */}
                    <motion.div variants={fadeUp}>
                        <h3 className="font-bold text-xl mb-2">{personalInfo.name}</h3>
                        <p className="text-[var(--text-secondary)] text-sm leading-relaxed max-w-xs">
                            {personalInfo.title} — passionate about building robust backend
                            systems and exploring data-driven solutions.
                        </p>
                    </motion.div>

                    {/* Quick links */}
                    <motion.div variants={fadeUp}>
                        <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-[var(--text-secondary)]">
                            Quick Links
                        </h4>
                        <ul className="space-y-2">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        className="text-sm text-[var(--text-secondary)] hover:text-blue-500 transition-colors"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Connect */}
                    <motion.div variants={fadeUp}>
                        <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-[var(--text-secondary)]">
                            Connect
                        </h4>
                        <div className="flex gap-3 mb-4">
                            {socials.map((s) => {
                                const Icon = s.icon;
                                return (
                                    <a
                                        key={s.label}
                                        href={s.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-2.5 rounded-xl glass hover:border-blue-500/50 text-[var(--text-secondary)] hover:text-blue-500 transition-all"
                                        aria-label={s.label}
                                    >
                                        <Icon size={17} />
                                    </a>
                                );
                            })}
                        </div>
                        <p className="text-xs text-[var(--text-secondary)]">
                            {personalInfo.email}
                        </p>
                    </motion.div>
                </div>

                {/* Bottom bar */}
                <motion.div
                    variants={fadeUp}
                    className="mt-10 pt-6 border-t border-[var(--glass-border)] flex flex-col sm:flex-row items-center justify-between gap-4"
                >
                    <p className="text-xs text-[var(--text-secondary)]">
                        © {new Date().getFullYear()} {personalInfo.name}. All rights
                        reserved.
                    </p>
                    <button
                        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                        className="p-2 rounded-xl glass hover:border-blue-500/50 text-[var(--text-secondary)] hover:text-blue-500 transition-all"
                        aria-label="Back to top"
                    >
                        <FiArrowUp size={16} />
                    </button>
                </motion.div>
            </motion.div>
        </footer>
    );
}
