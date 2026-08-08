
'use client';

import React, { useState } from "react";
import PageWrapper from "@/components/layout/page-wrapper";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Building2, 
  FileCheck2, 
  Copy, 
  Check, 
  ArrowUpRight
} from "lucide-react";
import { contactInfo } from "@/lib/data";
import { motion } from "framer-motion";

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
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1]
    }
  })
};

export default function ContactPage() {
  const contact = contactInfo;
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyToClipboard = (text: string, type: 'address' | 'email') => {
    navigator.clipboard.writeText(text);
    if (type === 'address') {
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2000);
    } else {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  return (
    <PageWrapper>
      {/* Hero Header */}
      <motion.div 
        className="text-center mb-20 md:mb-28"
        initial="hidden"
        animate="visible"
        variants={heroVariants}
      >
        <div className="text-xs md:text-sm font-mono text-primary/70 tracking-[0.3em] mb-6 uppercase">
          Corporate & Institutional Contact
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter leading-[1]">
          Get in <span className="stroked-text">Touch</span>
        </h1>
        <p className="mt-8 text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto font-light tracking-tight leading-relaxed">
          Pioneering research-driven deep technology. Reach out for scientific collaboration, institutional partnerships, IP inquiries, or direct contact.
        </p>
      </motion.div>

      {/* Corporate Registration & Direct Contact Grid */}
      <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-20 md:mb-32">
        {/* Company Registration Card */}
        <motion.div
          custom={0}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={sectionReveal}
          whileHover={{ y: -6, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } }}
          className="relative group p-8 rounded-3xl bg-primary/5 border border-primary/20 flex flex-col justify-between overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 text-primary/10 group-hover:text-primary/20 transition-colors">
            <Building2 className="w-28 h-28 -mr-6 -mt-6" />
          </div>
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-mono mb-6 uppercase tracking-wider">
              <FileCheck2 className="w-3.5 h-3.5" />
              Registered Entity
            </div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-2 text-foreground">
              {contact.companyName}
            </h2>
            <p className="text-sm font-mono text-primary/80 mb-6">
              Company No. <span className="font-semibold text-foreground">{contact.companyNumber}</span>
            </p>
            <div className="space-y-3 text-sm text-muted-foreground font-light leading-relaxed border-t border-border/40 pt-4">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                <span>Incorporated in England & Wales</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                <span>Independent Research Organization</span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-border/40 flex items-center justify-between text-xs font-mono text-muted-foreground">
            <span>Jurisdiction</span>
            <span className="text-foreground font-medium">United Kingdom</span>
          </div>
        </motion.div>

        {/* Registered Office Address Card */}
        <motion.div
          custom={1}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={sectionReveal}
          whileHover={{ y: -6, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } }}
          className="relative group p-8 rounded-3xl bg-accent/5 border border-accent/20 flex flex-col justify-between overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 text-accent/10 group-hover:text-accent/20 transition-colors">
            <MapPin className="w-28 h-28 -mr-6 -mt-6" />
          </div>
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 text-accent border border-accent/20 text-xs font-mono mb-6 uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5" />
              Registered Office
            </div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-4 text-foreground">
              London Headquarters
            </h2>
            <address className="not-italic text-muted-foreground font-light text-base md:text-lg leading-relaxed mb-6 space-y-1">
              <p className="font-normal text-muted-foreground">{contact.registeredAddress.street}</p>
              <p>{contact.registeredAddress.district}, {contact.registeredAddress.city}</p>
              <p>{contact.registeredAddress.country}, {contact.registeredAddress.postcode}</p>
            </address>
          </div>

          <div className="pt-4 border-t border-border/40 flex items-center justify-between">
            <button
              onClick={() => copyToClipboard(contact.registeredAddress.full, 'address')}
              className="inline-flex items-center gap-2 text-xs font-mono text-accent hover:text-accent/80 transition-colors group/btn"
            >
              {copiedAddress ? (
                <>
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span className="text-emerald-500">Address Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                  <span>Copy Full Address</span>
                </>
              )}
            </button>
            <span className="text-xs font-mono text-muted-foreground">London, UK</span>
          </div>
        </motion.div>

        {/* Direct Electronic Contact Card */}
        <motion.div
          custom={2}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={sectionReveal}
          whileHover={{ y: -6, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } }}
          className="relative group p-8 rounded-3xl bg-primary/5 border border-primary/20 flex flex-col justify-between overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 text-primary/10 group-hover:text-primary/20 transition-colors">
            <Mail className="w-28 h-28 -mr-6 -mt-6" />
          </div>
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-mono mb-6 uppercase tracking-wider">
              <Mail className="w-3.5 h-3.5" />
              Direct Communication
            </div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-2 text-foreground">
              Official Contact
            </h2>
            <p className="text-sm text-muted-foreground font-light mb-6">
              Primary channel for scientific, legal, and operational inquiries.
            </p>

            <div className="space-y-4 mb-6">
              <a 
                href={`mailto:${contact.email}`}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-background/50 border border-border/50 hover:border-primary/40 transition-colors group/mail"
              >
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary" />
                  <span className="font-mono text-sm sm:text-base text-foreground group-hover/mail:text-primary transition-colors">
                    {contact.email}
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-foreground group-hover/mail:text-primary transition-transform group-hover/mail:translate-x-0.5 group-hover/mail:-translate-y-0.5" />
              </a>

              <a 
                href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-background/50 border border-border/50 hover:border-primary/40 transition-colors group/phone"
              >
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary" />
                  <span className="font-mono text-sm text-muted-foreground group-hover/phone:text-primary transition-colors">
                    {contact.phone}
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-foreground group-hover/phone:text-primary transition-transform group-hover/phone:translate-x-0.5 group-hover/phone:-translate-y-0.5" />
              </a>
            </div>
          </div>

          <div className="pt-4 border-t border-border/40 flex items-center justify-between">
            <button
              onClick={() => copyToClipboard(contact.email, 'email')}
              className="inline-flex items-center gap-2 text-xs font-mono text-primary hover:text-primary/80 transition-colors group/btn"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span className="text-emerald-500">Email Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                  <span>Copy Official Email</span>
                </>
              )}
            </button>
            <span className="text-xs font-mono text-muted-foreground">SLA: ~24h</span>
          </div>
        </motion.div>
      </div>

      {/* Footer Closing Ethos */}
      <motion.section
        className="pt-12 pb-8 text-center border-t border-border/40"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={heroVariants}
      >
        <div className="max-w-2xl mx-auto">
          <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-2">
            {contact.companyName} • Reg. No. {contact.companyNumber}
          </p>
          <p className="text-sm text-muted-foreground/80 font-light">
            {contact.registeredAddress.full}
          </p>
        </div>
      </motion.section>
    </PageWrapper>
  );
}

