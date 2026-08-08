
'use client';

import React, { Fragment } from "react";
import PageWrapper from "@/components/layout/page-wrapper";
import { Scale, ShieldCheck, FileText, GitBranch, Building } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

type IPSectionData = {
    icon: LucideIcon;
    title: string;
    description: string;
    points: string[];
    tag?: string;
};

const ipSections: IPSectionData[] = [
    {
        icon: ShieldCheck,
        title: "Patents & Proprietary Technologies",
        description: "Depth X actively develops and protects proprietary technologies through patent filings, international protection strategies, and structured documentation. Certain technologies are subject to confidential review, and technical details are not publicly disclosed.",
        points: [
            "Patent filings",
            "International protection strategies",
            "Structured documentation of research"
        ],
        tag: "Protection 01"
    },
    {
        icon: FileText,
        title: "Research Publications & Prior Art",
        description: "We contribute to scientific discourse through publications and preprints, coordinated with our IP strategy. This establishes scientific foundations without disclosing protected implementations.",
        points: [
            "Establish scientific foundations",
            "Contribute to academic knowledge",
            "Define research domains"
        ],
        tag: "Protection 02"
    },
    {
        icon: GitBranch,
        title: "Innovation Governance",
        description: "Depth X follows a structured governance model to manage innovation and intellectual property, ensuring that innovation remains defensible, scalable, and strategically positioned.",
        points: [
            "Internal documentation and traceability",
            "Controlled disclosure practices",
            "Alignment of research and protection timelines"
        ],
        tag: "Protection 03"
    },
    {
        icon: Building,
        title: "Licensing & Spin-Off Strategy",
        description: "Applied technologies may be licensed to partners or transferred into dedicated spin-off entities. This allows Depth X to remain research-centered while enabling real-world impact.",
        points: [
            "Licensed to industrial partners",
            "Transferred into dedicated spin-off entities",
            "Focused development and commercialization"
        ],
        tag: "Protection 04"
    },
    {
        icon: Scale,
        title: "Respect for Third-Party Rights",
        description: "Depth X is committed to responsible innovation. Our processes include continuous evaluation of prior art and freedom-to-operate considerations to respect existing intellectual property rights.",
        points: [
            "Responsible innovation",
            "Continuous evaluation of prior art",
            "Freedom-to-operate considerations"
        ],
        tag: "Protection 05"
    }
];

const heroVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1]
        }
    }
};

const sectionReveal = {
    hidden: { opacity: 0, y: 60 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: i * 0.05,
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1]
        }
    })
};

const titleVariants = {
    hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
            duration: 1.0,
            ease: [0.22, 1, 0.36, 1]
        }
    }
};

const descriptionVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.7,
            delay: 0.2,
            ease: [0.22, 1, 0.36, 1]
        }
    }
};

const bulletGroupVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12,
            delayChildren: 0.35
        }
    }
};

const bulletItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.55,
            ease: [0.22, 1, 0.36, 1]
        }
    }
};

const iconVariants = {
    hidden: { opacity: 0, scale: 0.7, rotate: -12 },
    visible: {
        opacity: 1,
        scale: 1,
        rotate: 0,
        transition: {
            duration: 0.8,
            delay: 0.1,
            ease: [0.34, 1.56, 0.64, 1]
        }
    }
};

const introParagraphVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            delay: 0.25,
            ease: [0.22, 1, 0.36, 1]
        }
    }
};

function UnifiedIPSection({
    section,
    index,
}: {
    section: IPSectionData;
    index: number;
}) {
    const isEven = index % 2 === 1;
    const isPrimaryTheme = index % 2 === 0;

    return (
        <motion.section
            className="py-20 md:py-32"
            custom={index}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-120px", amount: 0.2 }}
            variants={sectionReveal}
        >
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16 md:mb-20">
                    <motion.div
                        variants={iconVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px", amount: 0.3 }}
                        whileHover={{
                            scale: 1.12,
                            rotate: 5,
                            transition: { duration: 0.35, ease: [0.34, 1.56, 0.64, 1] }
                        }}
                        className="inline-block mb-8 group"
                    >
                        <div className="relative">
                            <div className={`absolute inset-0 ${isPrimaryTheme ? "bg-primary/30" : "bg-accent/30"} blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 scale-150`} />
                            <div className={`relative p-5 ${isPrimaryTheme ? "bg-primary/10 border-primary/20" : "bg-accent/10 border-accent/20"} rounded-3xl border`}>
                                <section.icon className={`w-12 h-12 md:w-16 md:h-16 ${isPrimaryTheme ? "text-primary" : "text-accent"} transition-transform duration-300`} />
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        variants={titleVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px", amount: 0.3 }}
                    >
                        <div className={`text-sm font-mono ${isPrimaryTheme ? "text-primary/70" : "text-accent/70"} tracking-[0.25em] mb-4 uppercase`}>
                            {section.tag || `Protection ${String(index + 1).padStart(2, "0")}`}
                        </div>
                        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-[1.02]">
                            {section.title}
                        </h2>
                    </motion.div>
                </div>

                <div className="grid md:grid-cols-5 gap-10 md:gap-16 items-start">
                    <motion.div
                        variants={descriptionVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-80px", amount: 0.3 }}
                        className={`md:col-span-3 ${isEven ? "md:col-start-3" : ""}`}
                    >
                        <p className="text-lg md:text-xl leading-relaxed text-muted-foreground font-light">
                            {section.description}
                        </p>
                    </motion.div>

                    <motion.div
                        variants={bulletGroupVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-80px", amount: 0.3 }}
                        className={`md:col-span-2 ${isEven ? "md:row-start-1 md:col-start-1" : ""} ${
                            isEven ? "md:border-r md:border-border/40 md:pr-10" : "md:border-l md:border-border/40 md:pl-10"
                        }`}
                    >
                        <ul className="space-y-5">
                            {section.points.map((point, pointIndex) => (
                                <motion.li
                                    key={pointIndex}
                                    variants={bulletItemVariants}
                                    whileHover={{
                                        x: isEven ? -6 : 6,
                                        transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] }
                                    }}
                                    className="group flex items-start gap-4 cursor-default"
                                >
                                    <span className={`mt-1.5 ${isPrimaryTheme ? "text-primary" : "text-accent"} flex-shrink-0 transition-all duration-300 group-hover:scale-125`}>
                                        <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
                                            <polygon points="0,0 10,5 0,10" />
                                        </svg>
                                    </span>
                                    <span className="text-base md:text-lg leading-relaxed text-foreground transition-colors duration-300 group-hover:text-foreground font-normal">
                                        {point}
                                    </span>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </div>
        </motion.section>
    );
}

export default function IntellectualPropertyPage() {
  return (
    <PageWrapper>
        <motion.div
            className="text-center mb-20 md:mb-32"
            initial="hidden"
            animate="visible"
            variants={heroVariants}
        >
            <div className="text-xs md:text-sm font-mono text-primary/70 tracking-[0.3em] mb-6 uppercase">
                Asset Protection Strategy
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-[1]">
                Intellectual <span className="stroked-text">Property</span>
            </h1>
            <p className="mt-8 text-xl md:text-2xl lg:text-3xl text-muted-foreground max-w-4xl mx-auto font-light tracking-tight">
                Protecting Research-Driven Innovation
            </p>
        </motion.div>

        <motion.section
            className="mb-24 md:mb-40 max-w-4xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={introParagraphVariants}
        >
            <div className="relative">
                <div className="absolute -left-8 md:-left-16 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent hidden md:block" />
                <p className="text-xl md:text-2xl leading-[1.8] text-muted-foreground md:pl-4 font-light">
                    Depth X considers intellectual property protection an integral part of the research process. Our approach ensures that scientific exploration, experimental development, and applied innovation are aligned with a long-term intellectual property strategy.
                </p>
            </div>
        </motion.section>

        <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border/60 to-transparent hidden lg:block" style={{ transform: "translateX(-0.5px)" }} />
        </div>

        {ipSections.map((section, index) => (
            <React.Fragment key={section.title}>
                <UnifiedIPSection
                    section={section}
                    index={index}
                />
                {index < ipSections.length - 1 && (
                    <div className="h-px bg-gradient-to-r from-transparent via-border/60 to-transparent my-8 md:my-16" />
                )}
            </React.Fragment>
        ))}

        <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent my-12 md:my-20" />

        <motion.section
            className="pt-24 md:pt-40 pb-8 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={heroVariants}
        >
            <div className="max-w-3xl mx-auto">
                <div className="text-sm font-mono text-primary/60 tracking-[0.25em] mb-6 uppercase">
                    Core Foundation
                </div>
                <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight mb-6">
                    Intellectual property at Depth X is not an afterthought — it is a foundation.
                </h3>
            </div>
        </motion.section>
    </PageWrapper>
  );
}

