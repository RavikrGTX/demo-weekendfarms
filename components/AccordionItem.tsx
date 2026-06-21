"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { ReactNode } from "react";

interface AccordionItemProps {
  title: string;
  isOpen: boolean;
  isHidden: boolean;
  onToggle: () => void;
  children: ReactNode;
}

export default function AccordionItem({
  title,
  isOpen,
  isHidden,
  onToggle,
  children,
}: AccordionItemProps) {
  if (isHidden) return null;

  return (
    <div className="bg-card rounded-xl sm:rounded-2xl shadow-sm">
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="min-h-12 w-full flex items-center justify-between gap-3 px-4 sm:px-6 py-4 sm:py-5 text-left"
      >
        <span className="font-extrabold text-forest text-sm sm:text-base tracking-wide">
          {title}
        </span>
        <motion.svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--color-gold)"
          strokeWidth={3}
          className="shrink-0"
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25 }}
        >
          <polyline points="6 9 12 15 18 9" />
        </motion.svg>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-4 sm:px-6 pb-4 sm:pb-5">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
