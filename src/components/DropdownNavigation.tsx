import React, { useEffect, useRef, useState, startTransition } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../lib/utils";

export interface DropdownItemData {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

interface DropdownNavigationProps {
  items: DropdownItemData[];
  placeholder?: string;
  initialSelectedIndex?: number;
  onSelect?: (index: number, item: DropdownItemData) => void;
  className?: string;
}

export function DropdownNavigation({
  items = [],
  placeholder = "Select...",
  initialSelectedIndex = -1,
  onSelect,
  className,
}: DropdownNavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(initialSelectedIndex);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSelectedIndex(initialSelectedIndex);
  }, [initialSelectedIndex]);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        startTransition(() => setIsOpen(false));
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const handleSelect = (index: number, item: DropdownItemData) => {
    startTransition(() => {
      setSelectedIndex(index);
      setIsOpen(false);
    });
    if (onSelect) {
      onSelect(index, item);
    }
  };

  const toggleDropdown = () => {
    startTransition(() => setIsOpen(!isOpen));
  };

  const selectedItem =
    selectedIndex >= 0 && selectedIndex < items.length ? items[selectedIndex] : null;

  const menuVariants = {
    closed: {
      opacity: 0,
      y: -4,
      scale: 0.98,
      transition: { duration: 0.15, ease: "easeInOut" as const },
      pointerEvents: "none" as any,
    },
    open: {
      opacity: 1,
      y: 4,
      scale: 1,
      transition: { duration: 0.2, ease: "easeOut" as const },
      pointerEvents: "auto" as any,
    },
  };

  const chevronVariants = {
    closed: { rotate: 0 },
    open: { rotate: 180 },
  };

  return (
    <div ref={containerRef} className={cn("relative", className)} style={{ zIndex: isOpen ? 50 : 1 }}>
      <motion.button
        onClick={toggleDropdown}
        className="w-full h-10 px-3 flex items-center justify-between bg-gov-bg border border-gov-border text-sm text-gov-text outline-none transition-colors hover:border-amber-500 rounded-md"
        whileTap={{ scale: 0.99 }}
      >
        <span className="truncate flex items-center gap-2 opacity-90">
          {selectedItem?.icon}
          {selectedItem ? selectedItem.label : placeholder}
        </span>
        <motion.div
          variants={chevronVariants}
          animate={isOpen ? "open" : "closed"}
          transition={{ duration: 0.2 }}
          className="ml-2 flex items-center justify-center opacity-50 shrink-0"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M2.5 4.5L6 8L9.5 4.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
            className="absolute top-full left-0 w-full mt-1 bg-gov-surface border border-gov-border rounded-md shadow-lg overflow-hidden p-1 flex flex-col gap-0.5 max-h-64 overflow-y-auto"
          >
            {items.map((item, index) => (
              <DropdownItem
                key={item.id || index}
                item={item}
                isSelected={index === selectedIndex}
                onClick={() => handleSelect(index, item)}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DropdownItem({
  item,
  isSelected,
  onClick,
}: {
  item: DropdownItemData;
  isSelected: boolean;
  onClick: () => void;
}) {
  return (
    <motion.div
      onClick={onClick}
      className={cn(
        "px-2.5 py-2 cursor-pointer text-sm flex items-center justify-between relative border-l-2 rounded-sm transition-all duration-200",
        isSelected
          ? "bg-amber-500/10 text-amber-500 border-amber-500 font-medium"
          : "bg-transparent text-gov-text hover:bg-amber-500/5 border-transparent hover:border-amber-500/40"
      )}
    >
      <span className="truncate flex items-center gap-2 opacity-90">
        {item.icon}
        {item.label}
      </span>
      {isSelected && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-amber-500 shrink-0 ml-2"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M2.5 6L5 8.5L9.5 3.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      )}
    </motion.div>
  );
}
