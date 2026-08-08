
'use client';

import React, { useState } from "react";
import PageWrapper from "@/components/layout/page-wrapper";
import { Timeline } from "@/components/about/timeline";
import { aboutSections, timeline, contactInfo } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { 
  Microscope, 
  Atom, 
  ShieldCheck, 
  Layers, 
  Cpu, 
  ArrowRight, 
  Sparkles, 
  Compass, 
  Building2, 
  Globe, 
  CheckCircle2, 
  Target, 
  Workflow, 
  ChevronRight,
  FileCheck2,
  Lightbulb,
  ExternalLink
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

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
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1]
    }
  })
};

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState<number>(0);

  // 4-stage pipeline steps
  const pipelineSteps = [
    {
      number: "01",
      title: "Scientific Exploration",
      tagline: "Conceptual & Theoretical Modeling",
      description: "Rigorous scientific inquiry addressing fundamental principles before engineering begins.",
      icon: Microscope,
      color: "from-blue-500/20 to-cyan-500/20 text-cyan-400 border-cyan-500/30"
    },
    {
      number: "02",
      title: "Experimental Systems",
      tagline: "Hypothesis-Driven Validation",
      description: "Hardware and software prototyping subjected to rigorous real-world scenario testing.",
      icon: Cpu,
      color: "from-indigo-500/20 to-purple-500/20 text-indigo-400 border-indigo-500/30"
    },
    {
      number: "03",
      title: "Intellectual Property",
      tagline: "Protected Innovation Pathways",
      description: "Formalizing breakthroughs through international patents and defensible scientific frameworks.",
      icon: ShieldCheck,
      color: "from-amber-500/20 to-orange-500/20 text-amber-400 border-amber-500/30"
    },
    {
      number: "04",
      title: "Applied Impact",
      tagline: "Spin-Offs & Commercial Deployments",
      description: "Transitioning validated research into dedicated commercial entities and industrial systems.",
      icon: Layers,
      color: "from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30"
    }
  ];

  // Interdisciplinary research axes
  const researchAxes = [
    {
      title: "Physical Systems",
      desc: "Bio-integrated materials, oceanographic autonomous drones, & high-efficiency photovoltaic structures.",
      icon: Atom,
      badge: "Materials & Systems"
    },
    {
      title: "Digital Intelligence",
      desc: "Real-time decision-making algorithms, multi-agent coordination, & complex environmental modeling.",
      icon: Cpu,
      badge: "Algorithmic Depth"
    },
    {
      title: "Human Interaction",
      desc: "Cognitive feedback frameworks, seamless interface design, & adaptive human-in-the-loop control.",
      icon: Compass,
      badge: "Human Centricity"
    }
  ];

  return (
    <PageWrapper>
      {/* Hero Header */}
      <motion.div 
        className="text-center mb-16 md:mb-24"
        initial="hidden"
        animate="visible"
        variants={heroVariants}
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-mono tracking-widest uppercase mb-6">
          <Building2 className="w-3.5 h-3.5" />
          <span>{contactInfo.companyName} • Reg. No. {contactInfo.companyNumber}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-[1] max-w-5xl mx-auto">
          Scientific Inquiry Precedes <span className="stroked-text">Product Development</span>
        </h1>

        <p className="mt-8 text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-light tracking-tight leading-relaxed">
          Depth X exists to explore, formalize, and validate the integration of physical environments, digital intelligence, and human behavior.
        </p>

        {/* Corporate Metrics Ribbon */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto mt-12 p-4 rounded-3xl bg-card/60 border border-border/60 backdrop-blur-md">
          <div className="p-4 text-center border-r border-border/40 last:border-r-0">
            <div className="text-2xl sm:text-3xl font-bold font-mono text-foreground">100%</div>
            <div className="text-xs font-mono text-muted-foreground mt-1">Independent Research</div>
          </div>
          <div className="p-4 text-center border-r border-border/40 last:border-r-0">
            <div className="text-2xl sm:text-3xl font-bold font-mono text-primary">4-Stage</div>
            <div className="text-xs font-mono text-muted-foreground mt-1">Research Pipeline</div>
          </div>
          <div className="p-4 text-center border-r border-border/40 last:border-r-0">
            <div className="text-2xl sm:text-3xl font-bold font-mono text-foreground">London, UK</div>
            <div className="text-xs font-mono text-muted-foreground mt-1">Global Headquarters</div>
          </div>
          <div className="p-4 text-center">
            <div className="text-2xl sm:text-3xl font-bold font-mono text-accent">Patent-Backed</div>
            <div className="text-xs font-mono text-muted-foreground mt-1">Protected Innovation</div>
          </div>
        </div>
      </motion.div>

      {/* Featured Ethos Quote Section */}
      <motion.div
        custom={0}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={sectionReveal}
        className="max-w-4xl mx-auto mb-20 md:mb-28 p-8 md:p-12 rounded-3xl bg-gradient-to-br from-primary/10 via-card to-card border border-primary/20 relative overflow-hidden text-center"
      >
        <div className="absolute top-0 right-0 p-8 text-primary/10 pointer-events-none">
          <Atom className="w-32 h-32 -mr-8 -mt-8" />
        </div>
        <span className="text-xs font-mono text-primary uppercase tracking-[0.3em] block mb-4">
          Core Philosophical Doctrine
        </span>
        <blockquote className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground leading-snug mb-6">
          &ldquo;Science comes first. Lasting innovation is not the result of surface-level solutions, but of sustained exploration beneath them.&rdquo;
        </blockquote>
        <p className="text-muted-foreground font-light text-base md:text-lg">
          We focus on depth — <span className="text-foreground font-medium underline decoration-primary decoration-2 underline-offset-4">because depth endures</span>.
        </p>
      </motion.div>

      {/* The 4-Stage Trajectory Pipeline */}
      <div className="mb-24 md:mb-32">
        <div className="text-center mb-12">
          <div className="text-xs font-mono text-primary/70 tracking-[0.25em] uppercase mb-2">
            Structured Execution Method
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter">
            From Research to <span className="stroked-text">Impact</span>
          </h2>
          <p className="mt-4 text-muted-foreground font-light text-lg max-w-2xl mx-auto">
            Every applied outcome in Depth X follows a disciplined 4-stage scientific progression to maintain total integrity and defensibility.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {pipelineSteps.map((step, idx) => {
            const IconComponent = step.icon;
            return (
              <motion.div
                key={step.number}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                variants={sectionReveal}
                whileHover={{ y: -6, transition: { duration: 0.3 } }}
                className="p-8 rounded-3xl bg-card border border-border/80 shadow-lg flex flex-col justify-between relative overflow-hidden group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-3xl font-bold font-mono text-foreground/60 group-hover:text-primary transition-colors">
                      {step.number}
                    </span>
                    <div className={`p-3 rounded-2xl bg-gradient-to-br ${step.color} border`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold tracking-tight text-foreground mb-2 group-hover:text-primary transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-xs font-mono text-primary/80 mb-4 uppercase tracking-wider">
                    {step.tagline}
                  </p>
                  <p className="text-sm text-muted-foreground font-light leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-border/40 flex items-center justify-between text-xs font-mono text-muted-foreground">
                  <span>Phase {idx + 1}</span>
                  <ChevronRight className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Core Institutional Sections Tabbed / Bento Showcase */}
      <div className="mb-24 md:mb-36">
        <div className="text-center mb-12">
          <div className="text-xs font-mono text-primary/70 tracking-[0.25em] uppercase mb-2">
            Institutional Pillars
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter">
            Our Scientific <span className="stroked-text">Foundations</span>
          </h2>
        </div>

        {/* Tab Navigation Controls */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 max-w-3xl mx-auto p-2 rounded-2xl bg-card border border-border/60">
          {aboutSections.slice(1).map((sec, idx) => (
            <button
              key={sec.title}
              onClick={() => setActiveTab(idx)}
              className={`px-4 py-2.5 rounded-xl text-xs font-mono transition-all ${
                activeTab === idx 
                  ? "bg-primary text-primary-foreground font-semibold shadow-md" 
                  : "text-foreground hover:text-foreground hover:bg-muted/50"
              }`}
            >
              {sec.title}
            </button>
          ))}
        </div>

        {/* Selected Section Display Card */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-4xl mx-auto p-8 md:p-12 rounded-3xl bg-card/90 border border-border/80 shadow-2xl relative overflow-hidden"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-mono mb-6 uppercase tracking-wider">
            <Target className="w-3.5 h-3.5" />
            <span>Pillar 0{activeTab + 1}</span>
          </div>

          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-6">
            {aboutSections[activeTab + 1]?.title}
          </h3>

          <div className="text-base sm:text-lg text-muted-foreground font-light leading-relaxed space-y-4">
            <p>
              {aboutSections[activeTab + 1]?.content}
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-border/40 flex items-center justify-between text-xs font-mono text-muted-foreground">
            <span>Verified Organizational Mandate</span>
            <span className="text-primary font-medium">{contactInfo.companyName}</span>
          </div>
        </motion.div>
      </div>

      {/* Interdisciplinary Research Axes Grid */}
      <div className="mb-24 md:mb-36">
        <div className="text-center mb-12">
          <div className="text-xs font-mono text-primary/70 tracking-[0.25em] uppercase mb-2">
            Multidisciplinary Focus
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter">
            Bridging <span className="stroked-text">Theory & Reality</span>
          </h2>
          <p className="mt-4 text-muted-foreground font-light text-lg max-w-2xl mx-auto">
            Modern technological challenges exist at the intersection of three fundamental vectors.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {researchAxes.map((axis, idx) => {
            const Icon = axis.icon;
            return (
              <motion.div
                key={axis.title}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                variants={sectionReveal}
                whileHover={{ y: -6, transition: { duration: 0.3 } }}
                className="p-8 rounded-3xl bg-card border border-border/80 shadow-xl relative overflow-hidden group flex flex-col justify-between"
              >
                <div>
                  <div className="p-3.5 rounded-2xl bg-primary/10 text-primary border border-primary/20 inline-block mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="block text-xs font-mono text-primary/80 mb-2 uppercase tracking-wider">
                    {axis.badge}
                  </span>
                  <h3 className="text-2xl font-bold tracking-tight text-foreground mb-3">
                    {axis.title}
                  </h3>
                  <p className="text-sm text-muted-foreground font-light leading-relaxed">
                    {axis.desc}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-border/40 flex items-center gap-2 text-xs font-mono text-muted-foreground">
                  <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                  <span>Validated Research Area</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Historic Timeline & Milestones */}
      <div className="mb-24 md:mb-36">
        <div className="text-center mb-16">
          <div className="text-xs font-mono text-primary/70 tracking-[0.25em] uppercase mb-2">
            Historical Progression
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tighter">
            Our <span className="stroked-text">Milestones</span>
          </h2>
          <p className="mt-4 text-muted-foreground font-light text-lg max-w-2xl mx-auto">
            Key breakthroughs, patent filings, and milestones defining Depth X&apos;s trajectory.
          </p>
        </div>

        <Timeline events={timeline} />
      </div>

      {/* Institutional Call-to-Action */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={heroVariants}
        className="p-10 md:p-16 rounded-3xl bg-gradient-to-r from-primary/15 via-card to-accent/15 border border-primary/30 text-center max-w-5xl mx-auto shadow-2xl relative overflow-hidden"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-mono mb-6 uppercase tracking-wider">
          <Lightbulb className="w-3.5 h-3.5" />
          <span>Research Partnerships & IP Licensing</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-6 max-w-3xl mx-auto">
          Interested in Research Collaboration or IP Licensing?
        </h2>

        <p className="text-muted-foreground font-light text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
          Depth X actively engages with academic institutions, industrial research labs, and venture partners committed to scientific depth.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button asChild className="px-8 py-6 rounded-2xl bg-primary text-primary-foreground font-semibold text-base shadow-lg shadow-primary/25 hover:bg-primary/90">
            <Link href="/contact" className="inline-flex items-center gap-2">
              <span>Initiate Institutional Contact</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>

          <Button asChild variant="outline" className="px-8 py-6 rounded-2xl border-border/80 text-foreground font-medium text-base hover:bg-muted/50">
            <Link href="/privacy" className="inline-flex items-center gap-2">
              <span>Corporate & Privacy Policies</span>
              <ExternalLink className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </motion.div>
    </PageWrapper>
  );
}

