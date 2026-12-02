import React from "react";
import { useTheme } from "../context/ThemeContext";
import { GoArrowUpRight } from "react-icons/go";
import { site } from "../utils/data";
import SectionHeading from "./SectionHeading";

const services = [
  {
    title: "A website that earns its keep.",
    text: "It says what you do in a few seconds and makes it easy for the right people to contact you, book or buy.",
  },
  {
    title: "A web app or dashboard.",
    text: "Booking flows, client portals, admin tools: the parts of your business your customers and team use every day.",
  },
  {
    title: "A finish line.",
    text: "A React or Next.js app that's half-built, slow or hard to use, and needs someone to get it over the line.",
  },
];

const Link = ({ href, children, external, download, color }) => (
  <a
    href={href}
    {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    {...(download ? { download } : {})}
    className="inline-flex items-center gap-1 font-semibold hover:gap-2 transition-all duration-300"
    style={{ color }}
  >
    {children}
    <GoArrowUpRight size={16} aria-hidden="true" />
  </a>
);

const Collab = ({ id }) => {
  const { theme } = useTheme();

  return (
    <section className="lg:mb-32">
      <div id={id}>
        <SectionHeading muted="Work" main="with me" />

        <div className="space-y-10 text-sm lg:text-base leading-7">
          <div className="p-6 lg:p-8 rounded-xl" style={{ backgroundColor: `${theme.accent}10` }}>
            <h3 className="text-lg lg:text-xl font-semibold mb-3" style={{ color: theme.accent }}>
              Hiring?
            </h3>
            <p className="opacity-90">
              I'm looking for a frontend engineering role on a small, friendly
              team, {site.location}. I'm a good fit if you need someone who can
              turn designs into solid, easy-to-use React or Next.js interfaces
              and work comfortably with product and design.
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 mt-4">
              <Link color={theme.accent} href={site.cvLink} download="Lilian-Okeke-CV.pdf">Download my CV</Link>
              <Link color={theme.accent} href={`mailto:${site.email}`}>Email me</Link>
            </div>
          </div>

          <div className="p-6 lg:p-8 rounded-xl" style={{ backgroundColor: `${theme.accent}10` }}>
            <h3 className="text-lg lg:text-xl font-semibold mb-3" style={{ color: theme.accent }}>
              Have something to build?
            </h3>
            <p className="opacity-90">
              Through my studio,{" "}
              <a href={site.studioLink} target="_blank" rel="noreferrer" className="underline">
                Building Bloques
              </a>
              , I work with a few founders and small businesses at a time. I've
              built for teams in finance, health, fashion and fitness, and the
              work usually falls into one of these:
            </p>
            <ul className="mt-3 ml-5 space-y-2 list-disc opacity-90">
              {services.map((s) => (
                <li key={s.title}>
                  <strong>{s.title}</strong> {s.text}
                </li>
              ))}
            </ul>
            <p className="mt-4 opacity-90">
              Send me a few lines about what you're working on. Within two
              working days, I'll reply with questions, a rough timeline and a
              ballpark price.
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 mt-4">
              <Link color={theme.accent} href={`mailto:${site.email}`}>Email me</Link>
              <Link color={theme.accent} href={site.calLink} external>Book a call</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Collab;
