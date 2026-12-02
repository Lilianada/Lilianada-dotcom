import React from "react";
import { useTheme } from "../context/ThemeContext";
import { MdKeyboardArrowRight } from "react-icons/md";
import { socials } from "../utils/data";
import SectionHeading from "./SectionHeading";

const Contact = ({ id }) => {
  const { theme } = useTheme();
  return (
    <section className="lg:mb-32">
      <div id={id}>
        <SectionHeading main="Contact" />
        <ul className="space-y-5 text-sm">
          {socials.map((s) => (
            <li key={s.label} className="flex items-center gap-2">
              <span className="shrink-0">{s.label}</span>
              <span className="flex-grow">
                <span
                  className="block h-[1px] w-full opacity-30"
                  style={{ backgroundColor: theme.primaryText }}
                />
              </span>
              <a
                href={s.href}
                {...(s.href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noreferrer" })}
                className="flex items-center gap-1.5 shrink-0"
                style={{ color: theme.accent }}
              >
                {s.handle}
                <MdKeyboardArrowRight aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Contact;
