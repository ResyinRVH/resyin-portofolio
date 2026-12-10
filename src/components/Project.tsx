"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ProjectItem } from "@/components/ui/main/ProjectCard";
import { Card, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Image from "next/image";

const categories = [
  "All",
  "Saas",
  "E-Commerce",
  "Landing Page",
  "Web3",
  "Dashboard",
] as const;
type CategoryType = (typeof categories)[number];

const projectData: ProjectItem[] = [
  {
    id: "1",
    title: "Web3 NFT & Token Showcase",
    category: "Web3",
    badge: ["Next.js", "TypeScript", "Tailwind CSS", "Solidity", "RainbowKit"],
    image: "/Web3.webp",
    liveUrl: "https://github.com/ResyinRVH/crypto-merchant-pos",
  },
  {
    id: "2",
    title: "Aura Roast & Brew Coffee",
    category: "Landing Page",
    badge: ["Next.js", "TypeScript", "Tailwind CSS"],
    image: "/aura-roast.webp",
    liveUrl: "https://aura-roast-coffee.vercel.app/",
  },
  {
    id: "3",
    title: "UI/UX Sales Analytics Dashboard",
    category: "Dashboard",
    badge: ["Figma"],
    image: "/Dashboard.webp",
    liveUrl:
      "https://www.figma.com/design/YjItKsbemkPpfx2GcxsfU4/Sales-Analytics-Dashboard?t=KgJA5iyxzeRLci6S-1",
  },
  {
    id: "4",
    title: "UI/UX E-Commerce Gaming Store",
    category: "E-Commerce",
    badge: ["Figma"],
    image: "/E-commerce.webp",
    liveUrl:
      "https://www.figma.com/design/WfqCdZrJtHR4FPC8f8XSi4/Website-Game?node-id=0-1&t=Bp6v0qEHkTpYx2Nn-1",
  },
  {
    id: "5",
    title: "Creator Studio Auto Clip for Creator",
    category: "Saas",
    badge: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "AI Integration",
      "Python",
    ],
    image: "/Creator.webp",
    liveUrl: "https://github.com/ResyinRVH/auto-clip",
  },
  {
    id: "6",
    title: "UI/UX Transvoix Voice Translation",
    category: "Saas",
    badge: ["Figma"],
    image: "/Transvox.webp",
    liveUrl:
      "https://www.figma.com/design/O90fDLpPegXkevFDLLH2Ut/RVHDESIGN?node-id=65-2&t=VJE6qbx1xthNQQHe-1",
  },
];

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.25, ease: [0.25, 0.1, 0.25, 1] },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.18, ease: "easeIn" },
  },
};

const COLUMNS_PER_ROW = 3;

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryType>("All");
  const [rowsPerPage, setRowsPerPage] = useState<number>(2);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const filteredProjects =
    activeCategory === "All"
      ? projectData
      : projectData.filter((item) => item.category === activeCategory);

  const itemsPerPage = rowsPerPage * COLUMNS_PER_ROW;
  const totalPages = Math.max(
    1,
    Math.ceil(filteredProjects.length / itemsPerPage),
  );

  const paginatedProjects = filteredProjects.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const handleCategoryChange = (cat: CategoryType) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  const handleRowsChange = (value: string | null) => {
    if (!value) return;
    setRowsPerPage(Number(value));
    setCurrentPage(1);
  };

  return (
    <section
      id="project"
      className="relative scroll-mt-28 py-20 sm:py-24 px-6 md:px-20 bg-[#0c0d0f] text-white overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/20 -right-40 w-[300px] h-[300px] rounded-full bg-[#72cf24] blur-[130px] transform-gpu"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1/20 -left-40 w-[300px] h-[300px] rounded-full bg-[#E5E800] blur-[140px] transform-gpu"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col items-center text-center mb-12 transform-gpu"
        >
          <span className="text-xs uppercase tracking-widest text-[#72cf24] font-semibold mb-3">
            Project
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight max-w-2xl leading-tight">
            Projects that reflect my{" "}
            <span className="bg-gradient-to-r from-[#72cf24] to-[#E5E800] bg-clip-text text-transparent">
              expertise
            </span>
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mt-8 p-1.5 rounded-full bg-[#18191c]/80 backdrop-blur-md">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <Button
                  variant="ghost"
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200 ${
                    isActive
                      ? "text-black"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeFilterPill"
                      transition={{
                        duration: 0.25,
                        ease: [0.25, 0.1, 0.25, 1],
                      }}
                      className="absolute inset-0 bg-white rounded-full shadow-md z-0"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </Button>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          layout
          transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {paginatedProjects.map((project) => (
              <motion.div
                key={project.id}
                layout="position"
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="transform-gpu will-change-[transform,opacity]"
              >
                <Card className="flex flex-col h-full overflow-hidden">
                  <Image
                    src={project.image}
                    alt="Project Image"
                    fetchPriority="high"
                    loading="eager"
                    decoding="async"
                    className="relative z-20 aspect-video w-full object-cover"
                  />
                  <CardHeader>
                    <CardTitle>{project.title}</CardTitle>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {project.badge?.map((item) => (
                        <Badge
                          key={item}
                          variant="secondary"
                          className="text-xs bg-white/10 text-white px-2 py-1"
                        >
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </CardHeader>
                  <CardFooter className="mt-auto border-t border-white/20">
                    <Button
                      onClick={() =>
                        window.open(project.liveUrl || "#", "_blank")
                      }
                      className="w-full bg-[#E5E800] hover:bg-[#85e236]"
                    >
                      View Details
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8">
          <Field orientation="horizontal" className="w-fit">
            <FieldLabel htmlFor="select-rows-per-page">
              Rows per page
            </FieldLabel>
            <Select
              value={String(rowsPerPage)}
              onValueChange={handleRowsChange}
            >
              <SelectTrigger className="w-20" id="select-rows-per-page">
                <SelectValue />
              </SelectTrigger>
              <SelectContent align="start">
                <SelectGroup>
                  <SelectItem value="1">1</SelectItem>
                  <SelectItem value="2">2</SelectItem>
                  <SelectItem value="3">3</SelectItem>
                  <SelectItem value="4">4</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
          <div className="flex items-center gap-4">
            <span className="text-xs text-neutral-400">
              Page {currentPage} of {totalPages}
            </span>
            <Pagination className="mx-0 w-auto">
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    href="#project"
                    onClick={(e) => {
                      e.preventDefault();
                      setCurrentPage((prev) => Math.max(1, prev - 1));
                    }}
                    aria-disabled={currentPage === 1}
                    className={
                      currentPage === 1 ? "pointer-events-none opacity-40" : ""
                    }
                  />
                </PaginationItem>
                <PaginationItem>
                  <PaginationNext
                    href="#project"
                    onClick={(e) => {
                      e.preventDefault();
                      setCurrentPage((prev) => Math.min(totalPages, prev + 1));
                    }}
                    aria-disabled={currentPage === totalPages}
                    className={
                      currentPage === totalPages
                        ? "pointer-events-none opacity-40"
                        : ""
                    }
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        </div>
      </div>
    </section>
  );
};
