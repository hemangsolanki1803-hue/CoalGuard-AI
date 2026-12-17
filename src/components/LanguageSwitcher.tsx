import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';

export interface LanguageOption {
  id: string;
  label: string;
  shortLabel: string;
}

interface LanguageSwitcherProps {
  options: LanguageOption[];
  value?: string;
  onSelect?: (option: LanguageOption) => void;
}

export function LanguageSwitcher({ options, value, onSelect }: LanguageSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);
  const selected = options.find((o) => o.id === value) || options[0];
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) setIsOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleSelect = (option: LanguageOption) => {
    setIsOpen(false);
    if (onSelect) onSelect(option);
  };

  return (
    <div ref={containerRef} className="relative z-[60]">
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between h-9 px-3 min-w-[120px] rounded-lg border bg-gov-surface border-gov-border text-gov-text outline-none text-xs font-medium"
        style={{ transition: "border-color 0.2s ease", boxShadow: "0 2px 4px rgba(0,0,0,0.05)" }}
        whileHover={{ borderColor: "#f59e0b", opacity: 0.95 }}
        whileTap={{ scale: 0.99 }}
      >
        <span className="whitespace-nowrap overflow-hidden text-ellipsis text-sm" style={{ opacity: 0.92 }}>
          {selected.label}
        </span>
        <motion.div
          animate={isOpen ? { rotate: 180 } : { rotate: 0 }}
          transition={{ duration: 0.2 }}
          className="flex items-center justify-center ml-2 opacity-50 text-zinc-400"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.div>
      </motion.button>

      {isOpen && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setIsOpen(false)}
        />
      )}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 4, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute top-full right-0 w-full min-w-[120px] bg-gov-surface border border-gov-border rounded-lg shadow-[0_4px_12px_rgba(0,0,0,0.1),_0_0_0_1px_rgba(0,0,0,0.02)] p-1 flex flex-col gap-0.5 overflow-hidden z-50 backdrop-blur-sm"
          >
            {options.map((option) => {
              const isSelected = selected.id === option.id;
              return (
                <DropdownItem
                  key={option.id}
                  option={option}
                  isSelected={isSelected}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelect(option);
                  }}
                />
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DropdownItem({ option, isSelected, onClick }: { option: LanguageOption, isSelected: boolean, onClick: (e: any) => void }) {
  const [isHovered, setIsHovered] = useState(false);
  const accentColor = "#f59e0b"; // amber-500
  
  return (
    <motion.div
      onMouseDown={onClick}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      style={{
        padding: "8px 10px",
        cursor: "pointer",
        borderRadius: 6,
        backgroundColor: isSelected ? `${accentColor}15` : "transparent",
        color: isSelected ? accentColor : "#f4f4f5",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderLeft: `2px solid ${isHovered && !isSelected ? `${accentColor}60` : "transparent"}`,
        paddingLeft: "8px",
        transition: "border-color 0.2s ease, background-color 0.2s ease"
      }}
      whileHover={{ backgroundColor: isSelected ? `${accentColor}15` : `${accentColor}14` }}
    >
      <span style={{ fontWeight: isSelected ? 500 : 400, opacity: isHovered && !isSelected ? 1 : 0.92, transition: "opacity 0.2s ease" }} className="text-xs">
        {option.label}
      </span>
      {isSelected && (
        <motion.div initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={{ color: accentColor }}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M2.5 6L5 8.5L9.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.div>
      )}
    </motion.div>
  );
}
