import React from "react";
import { experiences, site } from "../utils/data";
import { useTheme } from "../context/ThemeContext";
import { GoArrowUpRight } from "react-icons/go";
import SectionHeading from "./SectionHeading";

const Experience = ({ id }) => {
  const { theme } = useTheme();
  return (
    <section className="lg:mb-32 relative">
      <div id={id}>
        <SectionHeading main="Experience" align="right" />

        {/* mobile */}
        <div className="lg:hidden relative pl-4">
          {experiences.map((exp) => (
            <div key={exp.company} className="relative pl-4 mb-6">
              <div className="absolute left-[-20px] top-0 bottom-0 flex flex-col items-center gap-2 mt-2">
                <div className="w-2 h-2 bg-current rounded-full"></div>
                <div className="w-[1px] h-full bg-current opacity-30"></div>
              </div>
              <h3 className="font-semibold text-lg leading-6">{exp.company}</h3>
              <p className="text-xs mt-1 opacity-50">{exp.period}</p>
              <p className="mt-3 text-xs tracking-widest uppercase">{exp.role}</p>
              <p className="text-sm mt-1 leading-6 opacity-80">{exp.description}</p>
            </div>
          ))}
        </div>

        {/* desktop */}
        <div className="hidden lg:block">
          {experiences.map((exp) => (
            <div key={exp.company} className="flex mb-6 p-4">
              <p className="text-xs leading-4 w-1/4 mt-[6px] pr-4" style={{ color: theme.accent }}>
                {exp.period}
              </p>
              <div className="w-3/4">
                <h3 className="font-semibold text-[20px] leading-6">{exp.company}</h3>
                <p className="text-sm opacity-50 tracking-widest uppercase mb-2">{exp.role}</p>
                <p className="opacity-80">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>

        <a
          href={site.cvLink}
          download="Lilian-Okeke-CV.pdf"
          className="inline-flex items-center gap-2 mt-6 lg:ml-4 font-semibold hover:gap-3 transition-all duration-300"
          style={{ color: theme.accent }}
        >
          Download CV (PDF)
          <GoArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
};

export default Experience;
