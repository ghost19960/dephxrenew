
'use client';

import PageWrapper from "@/components/layout/page-wrapper";
import { GlassCard } from "@/components/ui/glass-card";
import { ArrowRight, Bot, CheckCircle, ChevronDown, ChevronRight, GitMerge, HeartHandshake, Microscope, Target } from "lucide-react";
import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { RepeatingTypewriter } from "@/components/home/repeating-typewriter";

const sectionVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.1,
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1]
        }
    }
};

export default function Home() {
    const { scrollY } = useScroll();
    const arrowOpacity = useTransform(scrollY, [0, 100], [1, 0]);

  return (
    <PageWrapper>
        <div className="relative flex flex-col items-center justify-center min-h-[calc(100vh-16rem)] text-center mb-24">
            <div className="max-w-4xl px-4">
                <h1 className="text-4xl md:text-7xl font-bold tracking-tighter mb-6 leading-tight flex items-center justify-center h-[2.5em] md:h-[1.2em]">
                    <RepeatingTypewriter text="Research That Becomes Reality" repeatDelay={6000} />
                </h1>
                <p className="mt-8 text-xl md:text-2xl text-foreground max-w-3xl mx-auto">
                    Bridging science and real-world systems through deep innovation.
                </p>
                <p className="mt-6 text-base md:text-lg text-foreground/80 max-w-3xl mx-auto">
                    From theoretical research to verified, deployable technologies.
                </p>
            </div>
             <motion.div
                style={{ opacity: arrowOpacity }}
                className="absolute bottom-8 inset-x-0 flex justify-center"
                animate={{ y: [0, 10, 0] }}
                transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatType: "loop",
                    ease: "easeInOut",
                }}
            >
                <ChevronDown className="w-8 h-8 text-foreground" />
            </motion.div>
        </div>

        <motion.div 
            className="grid md:grid-cols-5 gap-8 mb-16 items-stretch"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-64px" }}
            variants={sectionVariants}
        >
            <motion.div variants={itemVariants} className="md:col-span-2">
                <GlassCard className="p-6 md:p-8 h-full">
                    <h2 className="text-2xl font-bold mb-4 text-primary flex items-center gap-3"><Microscope /> What We Do</h2>
                    <p className="text-foreground mb-6">
                        At Depth X, we do not build products first — we build scientific foundations, then translate them into applied systems and protected intellectual property.
                    </p>
                    <motion.div 
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-64px" }}
                        variants={sectionVariants}
                        className="space-y-3"
                    >
                        <motion.div variants={itemVariants} className="flex items-start">
                            <CheckCircle className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" />
                            <span className="text-foreground">Designing new scientific frameworks for emerging techno-economic environments</span>
                        </motion.div>
                        <motion.div variants={itemVariants} className="flex items-start">
                            <CheckCircle className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" />
                            <span className="text-foreground">Developing experimental systems that operate in real-world conditions</span>
                        </motion.div>
                        <motion.div variants={itemVariants} className="flex items-start">
                            <CheckCircle className="w-5 h-5 text-primary mr-3 mt-1 flex-shrink-0" />
                            <span className="text-foreground">Bridging the gap between theoretical research and industrial application</span>
                        </motion.div>
                    </motion.div>
                </GlassCard>
            </motion.div>
            <motion.div variants={itemVariants} className="md:col-span-3">
                <GlassCard className="p-6 md:p-8 h-full">
                     <h2 className="text-2xl font-bold mb-4 text-primary flex items-center gap-3"><Target /> Core Research Focus</h2>
                     <motion.div 
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-64px" }}
                        variants={sectionVariants}
                        className="space-y-6"
                    >
                        <motion.div variants={itemVariants} className="flex items-start gap-4">
                            <div className="p-2 bg-primary/10 rounded-lg mt-1">
                                <GitMerge className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg">Hybrid Physical–Digital Systems</h3>
                                <p className="text-sm text-foreground">We study and develop systems that integrate physical presence, human behavior, and digital decision-making in real time, enabling new forms of interaction between environments, technology, and commerce.</p>
                            </div>
                        </motion.div>
                        <motion.div variants={itemVariants} className="flex items-start gap-4">
                            <div className="p-2 bg-primary/10 rounded-lg mt-1">
                                <Bot className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg">Autonomous & Intelligent Platforms</h3>
                                <p className="text-sm text-foreground">Our research explores autonomous and semi-autonomous systems, including aerial and distributed platforms, designed to operate within complex urban and public environments.</p>
                            </div>
                        </motion.div>
                        <motion.div variants={itemVariants} className="flex items-start gap-4">
                            <div className="p-2 bg-primary/10 rounded-lg mt-1">
                                <HeartHandshake className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg">Cyber-Physical Interaction & Decision Systems</h3>
                                <p className="text-sm text-foreground">We investigate how intelligent systems perceive, interpret, and respond to human behavior and environmental signals in real-world contexts.</p>
                            </div>
                        </motion.div>
                     </motion.div>
                </GlassCard>
            </motion.div>
        </motion.div>

        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-64px" }}
            variants={sectionVariants}
        >
            <GlassCard className="p-6 md:p-8 mb-16">
                <motion.h2 variants={itemVariants} className="text-2xl font-bold mb-6 text-center text-primary">From Research to Protected Innovation</motion.h2>
                <motion.div 
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-64px" }}
                    variants={sectionVariants}
                    className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0"
                >
                    <motion.div variants={itemVariants} className="text-center">
                        <p className="font-semibold">Scientific Research</p>
                    </motion.div>
                    <motion.div variants={itemVariants}>
                        <ChevronRight className="w-8 h-8 text-primary/50 mx-4 hidden md:block" />
                    </motion.div>
                    <motion.div variants={itemVariants} className="text-center">
                        <p className="font-semibold">Experimental Validation</p>
                    </motion.div>
                    <motion.div variants={itemVariants}>
                        <ChevronRight className="w-8 h-8 text-primary/50 mx-4 hidden md:block" />
                    </motion.div>
                    <motion.div variants={itemVariants} className="text-center">
                        <p className="font-semibold">Intellectual Property</p>
                    </motion.div>
                    <motion.div variants={itemVariants}>
                        <ChevronRight className="w-8 h-8 text-primary/50 mx-4 hidden md:block" />
                    </motion.div>
                    <motion.div variants={itemVariants} className="text-center">
                        <p className="font-semibold">Spin-off Applications</p>
                    </motion.div>
                </motion.div>
            </GlassCard>
        </motion.div>

        <motion.div
             className="grid md:grid-cols-2 gap-8 mb-16"
             initial="hidden"
             whileInView="visible"
             viewport={{ once: true, margin: "-64px" }}
             variants={sectionVariants}
        >
             <motion.div variants={itemVariants}>
                <GlassCard className="p-6 md:p-8 h-full">
                    <h2 className="text-2xl font-bold mb-4 text-primary">Collaboration & Validation</h2>
                    <p className="text-foreground mb-6">We collaborate selectively with partners who share our commitment to scientific rigor, ethical research, and measurable validation.</p>
                    <motion.div 
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-64px" }}
                        variants={sectionVariants}
                        className="grid grid-cols-2 gap-4"
                    >
                        <motion.div variants={itemVariants} className="flex items-center">
                            <ArrowRight className="w-4 h-4 text-primary mr-2" />
                            <span className="text-foreground">Academic institutions</span>
                        </motion.div>
                        <motion.div variants={itemVariants} className="flex items-center">
                            <ArrowRight className="w-4 h-4 text-primary mr-2" />
                            <span className="text-foreground">Research laboratories</span>
                        </motion.div>
                        <motion.div variants={itemVariants} className="flex items-center">
                            <ArrowRight className="w-4 h-4 text-primary mr-2" />
                            <span className="text-foreground">Innovation agencies</span>
                        </motion.div>
                        <motion.div variants={itemVariants} className="flex items-center">
                            <ArrowRight className="w-4 h-4 text-primary mr-2" />
                            <span className="text-foreground">Strategic industrial partners</span>
                        </motion.div>
                    </motion.div>
                </GlassCard>
             </motion.div>
             <motion.div variants={itemVariants}>
                <GlassCard className="p-6 md:p-8 flex flex-col justify-center h-full">
                    <h2 className="text-2xl font-bold mb-4 text-primary">Our Philosophy</h2>
                    <blockquote className="text-lg text-foreground border-l-4 border-primary pl-4">
                        We believe that meaningful innovation emerges from depth — depth of research, depth of understanding, and depth of validation. Depth X exists to explore that depth.
                    </blockquote>
                </GlassCard>
             </motion.div>
        </motion.div>

        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-64px" }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
        >
            <GlassCard className="p-6 text-center">
                <p className="text-lg font-semibold text-primary">
                    Depth X is a research-driven company operating across science, engineering, and applied innovation.
                </p>
            </GlassCard>
        </motion.div>

    </PageWrapper>
  );
}
