import React from "react";
import { useTheme } from "../context/ThemeContext";
import { projects } from "../utils/data";
import { GoArrowUpRight } from "react-icons/go";
import SectionHeading from "./SectionHeading";

const Projects = ({ id }) => {
  const { theme } = useTheme();
  return (
    <section className="lg:mb-32">
      <div id={id}>
        <SectionHeading muted="Selected" main="work" />

        <div className="space-y-10 lg:space-y-12">
          {projects.map((project) => (
            <article key={project.name} className="lg:px-5">
              {project.image && (
                <img
                  src={project.image}
                  alt={`Screenshot of ${project.name}`}
                  loading="lazy"
                  className="w-full rounded-lg mb-4 object-cover aspect-[16/10]"
                  style={{ backgroundColor: theme.card }}
                />
              )}
              <h3 className="font-bold text-lg lg:text-xl">{project.name}</h3>
              <p className="text-xs opacity-50 uppercase tracking-widest mt-1">
                {project.label}
              </p>
              <p className="text-sm lg:text-base mt-3 leading-7 opacity-80">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 mt-3">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-semibold hover:gap-2 transition-all duration-300"
                    style={{ color: theme.accent }}
                  >
                    {link.label}
                    <GoArrowUpRight size={16} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
