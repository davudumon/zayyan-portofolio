"use client";

import { skills } from "@/data/resume";
import {
    FiCode,
    FiLayers,
    FiDatabase,
    FiTool,
    FiZap,
} from "react-icons/fi";
import { motion } from "framer-motion";

const categories = [
    {
        key: "programming" as const,
        label: "Programming",
        icon: FiCode,
    },
    {
        key: "frameworks" as const,
        label: "Frameworks & Libraries",
        icon: FiLayers,
    },
    {
        key: "databases" as const,
        label: "Databases",
        icon: FiDatabase,
    },
    {
        key: "tools" as const,
        label: "Dev Tools",
        icon: FiTool,
    },
    {
        key: "other" as const,
        label: "Other Skills",
        icon: FiZap,
    },
];

const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
};

const cardVariant = {
    hidden: { opacity: 0, y: 30, scale: 0.97 },
    show: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.45, ease: "easeOut" as const },
    },
};

const chipContainer = {
    hidden: {},
    show: { transition: { staggerChildren: 0.04 } },
};

const chipVariant = {
    hidden: { opacity: 0, scale: 0.8 },
    show: {
        opacity: 1,
        scale: 1,
        transition: { type: "spring" as const, stiffness: 400, damping: 25 },
    },
};

export default function Skills() {
    return (
        <section id="skills" className="section-padding relative">
            <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-80px" }}
                className="max-w-5xl mx-auto"
            >
                {/* Header */}
                <motion.div
                    variants={cardVariant}
                    className="text-center mb-14"
                >
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                        Technical <span className="gradient-text">Skills</span>
                    </h2>
                </motion.div>

                {/* Grid */}
                <motion.div
                    variants={container}
                    className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
                >
                    {categories.map((cat) => {
                        const Icon = cat.icon;
                        const items = skills[cat.key];
                        return (
                            <motion.div
                                key={cat.key}
                                variants={cardVariant}
                                className="glass rounded-2xl p-6 group hover:border-blue-500/50 transition-all duration-300"
                            >
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all">
                                        <Icon size={18} />
                                    </div>
                                    <h3 className="font-bold">{cat.label}</h3>
                                </div>

                                <motion.div
                                    variants={chipContainer}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true }}
                                    className="flex flex-wrap gap-2"
                                >
                                    {items.map((skill) => (
                                        <motion.span
                                            key={skill}
                                            variants={chipVariant}
                                            className="text-sm px-3 py-1 rounded-lg bg-blue-500/10 text-blue-400 font-medium hover:bg-blue-500/20 transition-colors cursor-default"
                                        >
                                            {skill}
                                        </motion.span>
                                    ))}
                                </motion.div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </motion.div>
        </section>
    );
}
