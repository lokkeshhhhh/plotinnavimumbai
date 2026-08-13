'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { Container } from '@/components/layout/Container';
import { Section } from '@/components/layout/Section';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { WhatsAppButton } from '@/components/whatsapp/WhatsAppButton';
import { waMessages } from '@/lib/whatsapp';
import { getAllNodes } from '@/lib/properties';
import { ArrowRight, ShieldCheck } from 'lucide-react';

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const nodes = getAllNodes();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <Section tone="paper" grid className="pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden relative">
      <Container>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="max-w-3xl"
        >
          {/* Eyebrow */}
          <motion.div variants={itemVariants} className="mb-6">
            <Eyebrow>NAVI MUMBAI · PLOTS & LAND</Eyebrow>
          </motion.div>

          {/* H1 Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-display text-[clamp(2.25rem,6vw,4.25rem)] font-medium text-ink tracking-tight leading-[1.05] mb-6 text-balance"
          >
            We&apos;ll tell you when a plot isn&apos;t right for you.
          </motion.h1>

          {/* Lead Paragraph */}
          <motion.p
            variants={itemVariants}
            className="font-sans text-[clamp(1.0625rem,1.6vw,1.25rem)] text-ink/85 leading-[1.6] max-w-[54ch] mb-8"
          >
            Even when it costs us the sale. That&apos;s the whole idea here — straight guidance on land across Ulwe, Kharghar, Panvel, Taloja and Dronagiri, so you can decide at your own pace.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-6"
          >
            <WhatsAppButton
              message={waMessages.general()}
              variant="primary"
              source="home_hero"
              label="Talk to us on WhatsApp"
              className="h-12 px-7 text-base font-medium shadow-sm"
            />
            <Link
              href="#how-we-guide"
              className="inline-flex items-center justify-center font-sans font-medium text-[0.9375rem] text-ink border border-line bg-white hover:bg-panel h-12 px-6 rounded-[var(--radius)] transition-colors gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sprout"
            >
              <span>See how we work</span>
              <ArrowRight className="w-4 h-4 text-muted" />
            </Link>
          </motion.div>

          {/* Verification Mono Statement */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-2 pt-2 border-t border-line/60 max-w-xl text-muted"
          >
            <ShieldCheck className="w-4 h-4 text-sprout shrink-0" />
            <span className="font-mono text-xs uppercase tracking-wider">
              WE CHECK THE PAPERWORK BEFORE WE SHOW YOU ANYTHING
            </span>
          </motion.div>

          {/* Node Direct Links */}
          <motion.div variants={itemVariants} className="mt-12 pt-6 border-t border-line/60">
            <p className="font-mono text-[0.6875rem] uppercase tracking-widest text-muted mb-3">
              Explore Available Nodes
            </p>
            <div className="flex flex-wrap gap-2">
              {nodes.map((node) => (
                <Link
                  key={node.slug}
                  href={`/properties/${node.slug}`}
                  className="font-mono text-xs text-ink/80 bg-white border border-line px-3 py-1.5 rounded-[var(--radius-sm)] hover:border-canopy hover:text-canopy transition-colors"
                >
                  {node.name}
                </Link>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </Section>
  );
}
