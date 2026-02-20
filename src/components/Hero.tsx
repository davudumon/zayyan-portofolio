"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { personalInfo } from "@/data/resume";
import { FiGithub, FiLinkedin, FiMail, FiMapPin, FiPlay, FiPause, FiDownload } from "react-icons/fi";
import { motion } from "framer-motion";

export default function Hero() {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);

    const toggleMusic = () => {
        if (!audioRef.current) {
            audioRef.current = new Audio("/alonica.mp3");
            audioRef.current.loop = true;
            audioRef.current.currentTime = 20;
            audioRef.current.addEventListener("ended", () => setIsPlaying(false));
        }
        if (isPlaying) {
            audioRef.current.pause();
            setIsPlaying(false);
        } else {
            audioRef.current.play();
            setIsPlaying(true);
        }
    };

    return (
        <section
            id="about"
            className="min-h-screen flex items-center relative overflow-hidden"
        >
            {/* Background decoration */}
            <div className="absolute inset-0 -z-10 overflow-hidden">
                {/* Glowing orbs */}
                <div className="absolute top-20 left-5 sm:left-10 w-48 sm:w-72 h-48 sm:h-72 bg-blue-500/10 rounded-full blur-3xl animate-float" />
                <div className="absolute bottom-20 right-5 sm:right-10 w-64 sm:w-96 h-64 sm:h-96 bg-blue-600/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[450px] lg:w-[600px] h-[300px] sm:h-[450px] lg:h-[600px] bg-blue-400/5 rounded-full blur-3xl" />

                {/* Grid pattern */}
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: "linear-gradient(var(--accent) 1px, transparent 1px), linear-gradient(90deg, var(--accent) 1px, transparent 1px)",
                        backgroundSize: "60px 60px",
                    }}
                />

                {/* Diagonal gradient line */}
                <div className="absolute -top-40 -right-40 w-[600px] h-[600px] opacity-20">
                    <div className="w-full h-full rotate-12 bg-gradient-to-br from-blue-500/20 via-transparent to-transparent rounded-full blur-2xl" />
                </div>

                {/* Floating dots */}
                <div className="absolute top-[15%] right-[20%] w-2 h-2 rounded-full bg-blue-500/30 animate-float" />
                <div className="absolute top-[60%] left-[15%] w-1.5 h-1.5 rounded-full bg-blue-400/25 animate-float" style={{ animationDelay: "2s" }} />
                <div className="absolute bottom-[25%] right-[35%] w-1 h-1 rounded-full bg-blue-300/30 animate-float" style={{ animationDelay: "3s" }} />
                <div className="absolute top-[40%] left-[40%] w-1.5 h-1.5 rounded-full bg-blue-500/20 animate-float" style={{ animationDelay: "1s" }} />
                <div className="absolute top-[80%] right-[10%] w-2 h-2 rounded-full bg-blue-400/20 animate-float" style={{ animationDelay: "2.5s" }} />

                {/* Corner accent */}
                <div className="absolute bottom-0 left-0 w-48 sm:w-72 h-48 sm:h-72 bg-gradient-to-tr from-blue-500/3 to-transparent" />
                <div className="absolute top-0 right-0 w-48 sm:w-72 h-48 sm:h-72 bg-gradient-to-bl from-blue-500/4 to-transparent" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24 pb-8 sm:pb-12 w-full">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                    {/* Left content */}
                    <div className="space-y-6">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
                        >
                            Hi, I&apos;m{" "}
                            <span className="gradient-text">{personalInfo.name}</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            className="text-lg sm:text-xl md:text-2xl font-medium text-blue-500"
                        >
                            {personalInfo.title}
                        </motion.p>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="text-base sm:text-lg text-[var(--text-secondary)] max-w-xl leading-relaxed"
                        >
                            {personalInfo.summary}
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.5 }}
                            className="flex flex-wrap gap-3"
                        >
                            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-[var(--text-secondary)]">
                                <FiMapPin className="text-blue-500" />
                                {personalInfo.location}
                            </span>
                            <a
                                href={`mailto:${personalInfo.email}`}
                                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-[var(--text-secondary)] hover:text-blue-500 transition-colors"
                            >
                                <FiMail className="text-blue-500" />
                                {personalInfo.email}
                            </a>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.6 }}
                            className="flex flex-wrap items-center gap-3 pt-2"
                        >
                            <a
                                href="/cv.pdf"
                                download
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-500 text-white text-sm font-medium hover:bg-blue-600 transition-all duration-300 hover:scale-105 shadow-lg shadow-blue-500/25"
                            >
                                <FiDownload size={16} />
                                Download CV
                            </a>
                            <a
                                href={personalInfo.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 rounded-xl border border-[var(--glass-border)] text-[var(--text-secondary)] hover:text-blue-500 hover:bg-blue-500/10 hover:border-blue-500/40 transition-all duration-300 hover:scale-105"
                            >
                                <FiGithub size={22} />
                            </a>
                            <a
                                href={personalInfo.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 rounded-xl border border-[var(--glass-border)] text-[var(--text-secondary)] hover:text-blue-500 hover:bg-blue-500/10 hover:border-blue-500/40 transition-all duration-300 hover:scale-105"
                            >
                                <FiLinkedin size={22} />
                            </a>
                            <a
                                href={`mailto:${personalInfo.email}`}
                                className="p-3 rounded-xl border border-[var(--glass-border)] text-[var(--text-secondary)] hover:text-blue-500 hover:bg-blue-500/10 hover:border-blue-500/40 transition-all duration-300 hover:scale-105"
                            >
                                <FiMail size={22} />
                            </a>
                        </motion.div>
                    </div>

                    {/* Right - profile image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                        className="hidden lg:flex justify-center items-center"
                    >
                        <div className="relative">
                            {/* Outer ring */}
                            <div className="w-80 h-80 rounded-full border-2 border-blue-500/20 flex items-center justify-center">
                                {/* Spinning dashed ring */}
                                <div className={`absolute inset-0 rounded-full border-2 border-dashed border-blue-500/20 ${isPlaying ? "animate-[spin_4s_linear_infinite]" : "animate-[spin_25s_linear_infinite]"
                                    }`} />
                                {/* Profile image - clickable */}
                                <button
                                    onClick={toggleMusic}
                                    className="relative w-64 h-64 rounded-full overflow-hidden ring-4 ring-blue-500/30 shadow-2xl shadow-blue-500/20 cursor-pointer group focus:outline-none"
                                    aria-label={isPlaying ? "Pause music" : "Play music"}
                                >
                                    <Image
                                        src="/orangganteng.jpg"
                                        alt={personalInfo.name}
                                        width={256}
                                        height={256}
                                        className={`w-full h-full object-cover transition-all duration-500 ${isPlaying ? "animate-[spin_8s_linear_infinite]" : "group-hover:scale-105 group-hover:brightness-90"
                                            }`}
                                        priority
                                    />
                                    {/* Play/Pause overlay - visible on hover */}
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <div className="p-3 rounded-full bg-blue-500/80 backdrop-blur-sm text-white shadow-lg">
                                            {isPlaying ? (
                                                <FiPause size={20} />
                                            ) : (
                                                <FiPlay size={20} className="ml-0.5" />
                                            )}
                                        </div>
                                    </div>
                                </button>
                            </div>
                            {/* Glow behind image */}
                            <div className="absolute inset-0 rounded-full bg-blue-500/10 blur-2xl -z-10" />

                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: 0.8 }}
                                className="absolute -top-2 right-8 px-3 py-1.5 glass rounded-lg text-sm font-medium text-blue-500 animate-float"
                            >
                                Backend
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: 1.0 }}
                                className="absolute bottom-4 -left-4 px-3 py-1.5 glass rounded-lg text-sm font-medium text-blue-500 animate-float"
                                style={{ animationDelay: "1s" }}
                            >
                                Data Science
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: 1.2 }}
                                className="absolute top-1/2 -right-8 px-3 py-1.5 glass rounded-lg text-sm font-medium text-blue-500 animate-float"
                                style={{ animationDelay: "2s" }}
                            >
                                Full Stack
                            </motion.div>
                        </div>
                    </motion.div>
                </div>

            </div>
        </section>
    );
}
