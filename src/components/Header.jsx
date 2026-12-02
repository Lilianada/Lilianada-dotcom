import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navSections, desSections } from "../utils/data";
import ThemeToggleButton from "./ThemeToggleButton";
import { useTheme } from "../context/ThemeContext";
import PurchaseButton from "./PurchaseButton";

const Header = () => {
  const { theme } = useTheme();

  const [isHeaderVisible, setIsHeaderVisible] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [activeDesSection, setActiveDesSection] = useState("desktop-about");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          if (navSections.some((s) => s.id === id)) {
            setActiveSection(id);
            setIsHeaderVisible(id !== "about");
          }
          if (desSections.some((s) => s.id === id)) {
            setActiveDesSection(id);
          }
        });
      },
      { root: null, rootMargin: "-50% 0px", threshold: 0 }
    );

    [...navSections, ...desSections].forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // Real links (keyboard + screen readers), with smooth scrolling on top.
  const handleNavClick = (e, id) => {
    const element = document.getElementById(id);
    if (!element) return;
    e.preventDefault();
    element.scrollIntoView({ behavior: "smooth" });
    window.history.replaceState(null, "", `#${id}`);
  };

  const activeLabel =
    navSections.find((s) => s.id === activeSection)?.label ?? "";

  return (
    <header>
      <div className="lg:hidden flex justify-between items-center mb-16">
        <AnimatePresence mode="wait">
          {isHeaderVisible && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md p-4"
              style={{ backgroundColor: `${theme.background}33` }}
            >
              <motion.p
                className="text-xl font-semibold text-center"
                style={{ color: theme.primaryText }}
                key={activeSection}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                aria-hidden="true"
              >
                {activeLabel}
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
        <a
          href="#about"
          className="text-[28px] font-medium leading-[44px] tracking-[-0.09em]"
          aria-label="Lilian Okeke, back to top"
        >
          LO
        </a>
      </div>

      {/* Desktop */}
      <div className="hidden lg:flex flex-col gap-32">
        <a
          href="#desktop-about"
          onClick={(e) => handleNavClick(e, "desktop-about")}
          className="text-[36px] font-medium leading-[44px] tracking-[-0.09em]"
          style={{ color: theme.primaryText }}
          aria-label="Lilian Okeke, back to top"
        >
          LO
        </a>
        <nav aria-label="Sections">
          <ul className="space-y-4">
            {desSections.map((section, index) => {
              const active = activeDesSection === section.id;
              return (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    onClick={(e) => handleNavClick(e, section.id)}
                    aria-current={active ? "true" : undefined}
                    className={`flex items-center group transition-opacity ${
                      active ? "opacity-100" : "opacity-50 hover:opacity-80 focus-visible:opacity-100"
                    }`}
                    style={{ color: theme.primaryText }}
                  >
                    <span className="text-sm" aria-hidden="true">0{index + 1}</span>
                    <span className="mx-2 pb-2 inline-block" aria-hidden="true">
                      <span
                        className={`inline-block h-[1.5px] bg-current transition-all duration-300 ${
                          active ? "w-14" : "w-8"
                        }`}
                      />
                    </span>
                    <span className="font-medium">{section.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <PurchaseButton />
        <ThemeToggleButton />
      </div>
    </header>
  );
};

export default Header;
