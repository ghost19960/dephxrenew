
'use client';

import React, { Fragment } from "react";
import PageWrapper from "@/components/layout/page-wrapper";
import { Handshake, Users, Building, Landmark, Scaling, ListChecks } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

type CollaborationSectionData = {
    icon: LucideIcon;
    title: string;
    description: string;
    points: string[];
    tag?: string;
};

const collaborationSections: CollaborationSectionData[] = [
    {
        icon: Users,
        title: "Academic & Research Partnerships",
        description: "Depth X collaborates with universities, academic research groups, independent research laboratories, and public and private research institutions.",
        points: [
            "Joint research initiatives",
            "Experimental validation",
            "Conceptual framework development"
        ],
        tag: "Partnership 01"
    },
    {
        icon: Building,
        title: "Industry & Technology Partners",
        description: "We work selectively with industrial and technology partners interested in validating emerging systems, exploring applied research pathways, and translating research outcomes into real-world impact.",
        points: [
            "Maintain Depth X's independence",
            "Enable controlled application of research",
            "Focus on high-impact translation"
        ],
        tag: "Partnership 02"
    },
    {
        icon: Landmark,
        title: "Innovation Agencies & Funding Bodies",
        description: "Depth X actively engages with national and international innovation agencies, research funding bodies, and strategic public-sector initiatives.",
        points: [
            "Deep technology innovation",
            "Experimental and high-risk, high-reward research",
            "Long-term R&D alignment"
        ],
        tag: "Partnership 03"
    },
    {
        icon: Scaling,
        title: "Collaboration Principles",
        description: "All partnerships at Depth X are guided by core principles. We prioritize collaborations that respect the exploratory nature of research and the importance of validated outcomes.",
        points: [
            "Research integrity",
            "Mutual value creation",
            "Clear governance and accountability",
            "Long-term scientific and societal impact"
        ],
        tag: "Partnership 04"
    },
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

function UnifiedCollaborationSection({
    section,
    index,
}: {
    section: CollaborationSectionData;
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
                            {section.tag || `Partnership ${String(index + 1).padStart(2, "0")}`}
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

export default function CollaborationPage() {
  return (
    <PageWrapper>
        <motion.div
            className="text-center mb-20 md:mb-32"
            initial="hidden"
            animate="visible"
            variants={heroVariants}
        >
            <div className="text-xs md:text-sm font-mono text-primary/70 tracking-[0.3em] mb-6 uppercase">
                Global Engagement
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-[1]">
                Collaboration & <span className="stroked-text">Partnerships</span>
            </h1>
            <p className="mt-8 text-xl md:text-2xl lg:text-3xl text-muted-foreground max-w-4xl mx-auto font-light tracking-tight">
                Selective Collaboration for High-Impact Research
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
                <p className="text-xl md:text-2xl leading-[1.8] text-muted-foreground md:pl-4 font-light mb-8">
                    Depth X engages in selective and purpose-driven collaborations that align with its research-first philosophy and long-term scientific objectives. Our collaborations are structured around key strategic pillars:
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:pl-4 pt-4 border-t border-border/40">
                    {[
                        "Scientific Rigor",
                        "Clear Research Scope",
                        "Responsible Knowledge Exchange",
                        "IP Protection"
                    ].map((pillar) => (
                        <div key={pillar} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                            <span className="text-sm font-mono text-muted-foreground tracking-wide">{pillar}</span>
                        </div>
                    ))}
                </div>
            </div>
        </motion.section>

        <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border/60 to-transparent hidden lg:block" style={{ transform: "translateX(-0.5px)" }} />
        </div>

        {collaborationSections.map((section, index) => (
            <React.Fragment key={section.title}>
                <UnifiedCollaborationSection
                    section={section}
                    index={index}
                />
                {index < collaborationSections.length - 1 && (
                    <div className="h-px bg-gradient-to-r from-transparent via-border/60 to-transparent my-8 md:my-16" />
                )}
            </React.Fragment>
        ))}

        <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent my-12 md:my-20" />

        <motion.section
            className="py-20 md:py-28 max-w-5xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={sectionReveal}
        >
            <div className="p-8 md:p-12 bg-primary/5 rounded-3xl border border-primary/20 relative overflow-hidden group">
                <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none group-hover:bg-primary/20 transition-all duration-700" />
                <div className="grid md:grid-cols-12 gap-8 items-center relative z-10">
                    <div className="md:col-span-3 flex justify-center">
                        <div className="p-6 bg-primary/10 rounded-2xl border border-primary/30 text-primary">
                            <ListChecks className="w-12 h-12 md:w-16 md:h-16" />
                        </div>
                    </div>
                    <div className="md:col-span-9">
                        <div className="text-xs font-mono text-primary/70 tracking-[0.25em] mb-2 uppercase">
                            Structured Approach
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                            Engagement Process
                        </h2>
                        <p className="text-lg text-muted-foreground font-light leading-relaxed mb-4">
                            Organizations and institutions interested in collaboration are invited to initiate contact with a clear description of their research interest, proposed scope of engagement, and expected outcomes. Each proposal is reviewed carefully to ensure alignment with Depth X&apos;s mission and research strategy.
                        </p>
                        <p className="text-sm font-mono text-primary/80">
                            Direct inquiries can be initiated via our Contact page.
                        </p>
                    </div>
                </div>
            </div>
        </motion.section>

        <motion.section
            className="pt-20 md:pt-32 pb-8 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={heroVariants}
        >
            <div className="max-w-3xl mx-auto">
                <div className="text-sm font-mono text-primary/60 tracking-[0.25em] mb-6 uppercase">
                    Guiding Ethos
                </div>
                <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight mb-6">
                    Depth X collaborates to advance knowledge, not to dilute it.
                </h3>
            </div>
        </motion.section>
    </PageWrapper>
  );
}

