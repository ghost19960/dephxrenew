
'use client';

import PageWrapper from "@/components/layout/page-wrapper";
import { GlassCard } from "@/components/ui/glass-card";
import { privacyPolicy } from "@/lib/data";
import { motion } from "framer-motion";

export default function PrivacyPolicyPage() {

  const policySections = privacyPolicy.split('\n\n');

  return (
    <PageWrapper>
      <motion.h1 
        className="text-4xl md:text-5xl font-bold tracking-tighter text-center mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        Privacy <span className="stroked-text">Policy</span>
      </motion.h1>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-64px" }}
        transition={{ duration: 0.5, ease: 'easeOut', delay: 0.2 }}
      >
        <GlassCard className="p-8 max-w-4xl mx-auto space-y-6">
          {policySections.map((section, index) => {
            const [firstLine, ...rest] = section.split('\n');
            const content = rest.join('\n');
            
            if (['Introduction', 'Information We Collect', 'Use of Your Information', 'Contact Us'].some(title => firstLine.includes(title))) {
              return (
                <div key={index}>
                  <h2 className="text-2xl font-semibold mb-4 text-primary">{firstLine}</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    {content}
                  </p>
                </div>
              );
            }
            
            return (
              <p key={index} className="text-foreground leading-relaxed">
                {section}
              </p>
            );
          })}
        </GlassCard>
      </motion.div>
    </PageWrapper>
  );
}
