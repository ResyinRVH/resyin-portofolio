"use client";

import React, { useState } from "react";
import { motion, type Variants } from "framer-motion";
import { ServiceCard, ServiceItem } from "@/components/ui/main/ServiceCard";

const serviceData: ServiceItem[] = [
  {
    id: "01.",
    title: "Scalable Component Architecture & Design Systems",
    tags: ["React","Nextjs", "TypeScript", "Tailwind CSS"],
    description:
      "Architecting modular, type safe UI component libraries that ensure visual consistency and maintainability across growing codebases. Focused on predictable state management, reusable design tokens, and strict TypeScript contracts to accelerate team development.",
  },
  {
    id: "02.",
    title: "Design to Code Engineering & Micro Interactions",
    tags: ["Figma", "Pixel Perfect UI", "Responsive Design", "WCAG Accessibility"],
    description:
      "Bridging product design and production code with obsessive attention to layout hierarchy, fluid mobile first responsiveness, and keyboard accessibility. Translating complex Figma prototypes into intuitive interfaces with smooth, purposeful interactions.",
  },
  {
    id: "03.",
    title: "API Integration & Real Time State Synchronization",
    tags: ["REST APIs", "Async Data Fetching", "Optimistic UI", "Error Boundaries"],
    description:
      "Connecting frontend applications cleanly with backend services (such as Python, Golang and Node.js APIs). Experienced in handling complex asynchronous workflows, optimistic UI updates, loading skeletons, and resilient error recovery for seamless user journeys.",
  },
  {
    id: "04.",
    title: "AI Powered Interfaces & Interactive Workflows",
    tags: ["LLM Integration", "Streaming UI", "Web Speech API", "Prompt Workflows"],
    description:
      "Building modern frontend interfaces for AI driven tools and media automation workflows. Skilled in handling streaming responses, real time audio/video processing dashboards, and intuitive controls that make AI features effortless for end users.",
  },
  {
    id: "05.",
    title: "Web Performance, Core Web Vitals & Technical SEO",
    tags: ["Lighthouse 95+", "SSR / SSG", "Bundle Optimization", "Semantic HTML"],
    description:
      "Optimizing rendering pipelines, asset delivery, and Server Side Rendering (SSR) to eliminate layout shifts and achieve sub second load times. Implementing semantic markup and structured metadata to maximize search visibility and cross device speed.",
  },
];

const listContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const itemDropVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -16,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

export const Services: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const toggleAccordion = (index: number) => {
    setActiveIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="service"
      className="relative scroll-mt-28 py-24 px-6 md:px-20 bg-[#0c0d0f] text-white overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-12 md:right-32 w-28 h-28 opacity-25 blur-[10px] rotate-12 transform-gpu"
      >
        <svg viewBox="0 0 24 24" className="w-full h-full fill-[#E5E800] drop-shadow-[0_0_20px_rgba(229,232,0,0.8)]">
          <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
        </svg>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-24 left-8 md:left-3 w-100 h-100 opacity-20 blur-[30px] -rotate-12 transform-gpu"
      >
        <svg viewBox="0 0 24 24" className="w-full h-full fill-[#E5E800] drop-shadow-[0_0_15px_rgba(114,207,36,0.7)]">
          <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
        </svg>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 transform-gpu"
        >
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs uppercase tracking-widest text-neutral-400 font-medium">
                My Service
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
              How I Bring{" "}
              <span className="bg-gradient-to-r from-[#72cf24] to-[#E5E800] bg-clip-text text-transparent">
                Ideas to Life
              </span>
            </h2>
          </div>
        </motion.div>

        <motion.div
          variants={listContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="flex flex-col gap-4 transform-gpu"
        >
          {serviceData.map((item, index) => (
            <motion.div
              key={item.id}
              variants={itemDropVariants}
              className="transform-gpu will-change-[transform,opacity]"
            >
              <ServiceCard
                item={item}
                isActive={activeIndex === index}
                onToggle={() => toggleAccordion(index)}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};