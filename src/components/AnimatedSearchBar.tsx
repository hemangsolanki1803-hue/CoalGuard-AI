import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";
import { cn } from "../lib/utils";

interface AnimatedSearchBarProps {
  placeholder?: string;
  onSearch?: (value: string) => void;
  className?: string;
}

export function AnimatedSearchBar({
  placeholder = "Search mines, forms, IDs...",
  onSearch,
  className,
}: AnimatedSearchBarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const isHoveredRef = useRef(false);

  const handleMouseEnter = () => {
    isHoveredRef.current = true;
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    isHoveredRef.current = false;
    // Auto-close on mouse leave if input is not actively focused or if query is empty
    if (document.activeElement !== inputRef.current && !query.trim()) {
      setIsOpen(false);
    }
  };

  const handleBlur = () => {
    // When focus is lost, if cursor is no longer hovering or query is empty, close it
    if (!isHoveredRef.current && !query.trim()) {
      setIsOpen(false);
    }
  };

  const clearSearch = (e: React.MouseEvent) => {
    e.stopPropagation();
    setQuery("");
    if (onSearch) onSearch("");
    if (!isHoveredRef.current) {
      setIsOpen(false);
    } else {
      inputRef.current?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch && query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <motion.div
      className={cn("relative flex items-center justify-end h-10", className)}
      initial={false}
      animate={{ width: isOpen ? 260 : 40 }}
      transition={{ type: "spring", stiffness: 350, damping: 28 }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <form
        onSubmit={handleSubmit}
        className={cn(
          "flex items-center w-full h-10 rounded-full border transition-all duration-200 overflow-hidden",
          isOpen
            ? "bg-gov-surface border-gov-border shadow-sm ring-1 ring-amber-500/20"
            : "bg-transparent border-transparent hover:bg-gov-surface/60 hover:border-gov-border/50 cursor-pointer"
        )}
      >
        <button
          type="button"
          onClick={() => {
            setIsOpen(true);
            inputRef.current?.focus();
          }}
          className={cn(
            "flex items-center justify-center w-10 h-10 rounded-full shrink-0 transition-colors",
            isOpen ? "text-amber-500" : "text-gov-text-muted hover:text-gov-text"
          )}
        >
          <Search className="w-4 h-4" />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.input
              ref={inputRef}
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "100%" }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.18 }}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                if (onSearch) onSearch(e.target.value);
              }}
              onBlur={handleBlur}
              placeholder={placeholder}
              className="w-full h-full bg-transparent border-none outline-none text-xs text-gov-text pr-2 placeholder:text-gov-text-muted"
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {isOpen && query && (
            <motion.button
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              type="button"
              onClick={clearSearch}
              className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 mr-1.5 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </motion.button>
          )}
        </AnimatePresence>
      </form>
    </motion.div>
  );
}
