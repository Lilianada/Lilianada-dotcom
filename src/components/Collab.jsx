import React from "react";
import { useTheme } from "../context/ThemeContext";
import { GoArrowUpRight } from "react-icons/go";
import { BsCalendarCheck } from "react-icons/bs";

const Collab = () => {
  const { theme } = useTheme();
  
  return (
    <section className="lg:mb-32">
      <div id="collab" className="lg:min-h-screen">
        <div className="lg:hidden grid items-center col-span-2 grid-cols-[auto_1fr] gap-4 mb-12">
          <h2 className="text-[20px] leading-[36px] font-semibold text-left">
            <span className="opacity-70">Work </span>
            <span style={{ color: theme.primaryText }}>With Me</span>
          </h2>
          <span className="inline-block h-[1.5px] bg-current opacity-50 transition-all duration-300 w-full" />
        </div>

        <h2 className="hidden lg:block text-[70px] font-[900] leading-[70px] mb-12 w-3/4">
          <span className="opacity-70">Work </span>
          <span style={{ color: theme.primaryText }}>With Me</span>
        </h2>

        <p className="text-base opacity-80 mb-12 lg:w-3/4">
          Looking to build your next project or strengthen your team? Collaborate with Lilian to bring your ideas to life with expert skills and dedication.
        </p>

        <div className="space-y-4 lg:space-y-8">
          <div className="group relative p-6 lg:p-8 rounded-xl transition-all duration-300 hover:shadow-lg"
               style={{ backgroundColor: `${theme.accent}10` }}>
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-lg lg:text-xl font-semibold transition-colors duration-300" style={{ color: theme.accent }}>
                Part-Time Full-Scale Application Development
              </h3>
              <BsCalendarCheck className="opacity-70" size={24} />
            </div>
            <div className="space-y-4 opacity-80">
              <div className="flex items-center gap-2 text-base lg:text-lg">
                <span className="font-semibold">20 hours/week</span>
                <span className="px-2 py-1 rounded text-sm" style={{ backgroundColor: `${theme.accent}20` }}>Part-Time</span>
              </div>
              <div className="text-lg lg:text-xl font-bold" style={{ color: theme.accent }}>
                Starting at $3,000/month
              </div>
              <div className="space-y-2">
                <p className="font-medium">Services include:</p>
                <ul className="ml-6 space-y-2 list-disc marker:text-accent">
                  <li>UI Design</li>
                  <li>Development</li>
                  <li>API Integration</li>
                </ul>
              </div>
            </div>
            <a href="#contact" className="absolute bottom-6 right-6 bg-transparent border p-2 rounded-full h-10 w-10 flex items-center justify-center transition-all duration-500 hover:scale-110 opacity-0 group-hover:opacity-100"
               style={{ borderColor: theme.accent, color: theme.accent }}>
              <GoArrowUpRight size={20} />
            </a>
          </div>

          <div className="group relative p-6 lg:p-8 rounded-xl transition-all duration-300 hover:shadow-lg"
               style={{ backgroundColor: `${theme.accent}10` }}>
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-lg lg:text-xl font-semibold transition-colors duration-300" style={{ color: theme.accent }}>
                Full-Time JavaScript Developer
              </h3>
              <BsCalendarCheck className="opacity-70" size={24} />
            </div>
            <div className="space-y-4 opacity-80">
              <div className="flex items-center gap-2 text-base lg:text-lg">
                <span className="font-semibold">40 hours/week</span>
                <span className="px-2 py-1 rounded text-sm" style={{ backgroundColor: `${theme.accent}20` }}>Full-Time</span>
              </div>
              <div className="text-lg lg:text-xl font-bold" style={{ color: theme.accent }}>
                Starting at $6,000/month
              </div>
              <div className="space-y-2">
                <p className="font-medium">Proficient with:</p>
                <ul className="ml-6 space-y-2 list-disc marker:text-accent">
                  <li>React.js</li>
                  <li>Next.js</li>
                  <li>Node.js</li>
                  <li>Express.js</li>
                </ul>
              </div>
            </div>
            <a href="#contact" className="absolute bottom-6 right-6 bg-transparent border p-2 rounded-full h-10 w-10 flex items-center justify-center transition-all duration-500 hover:scale-110 opacity-0 group-hover:opacity-100"
               style={{ borderColor: theme.accent, color: theme.accent }}>
              <GoArrowUpRight size={20} />
            </a>
          </div>

          <div className="group relative p-6 lg:p-8 rounded-xl transition-all duration-300 hover:shadow-lg"
               style={{ backgroundColor: `${theme.accent}10` }}>
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-lg lg:text-xl font-semibold transition-colors duration-300" style={{ color: theme.accent }}>
                Full-Time Technical Product Manager
              </h3>
              <BsCalendarCheck className="opacity-70" size={24} />
            </div>
            <div className="space-y-4 opacity-80">
              <div className="flex items-center gap-2 text-base lg:text-lg">
                <span className="font-semibold">40 hours/week</span>
                <span className="px-2 py-1 rounded text-sm" style={{ backgroundColor: `${theme.accent}20` }}>Full-Time</span>
              </div>
              <div className=" lg:text-xl font-bold" style={{ color: theme.accent }}>
                Starting at $8,000/month
              </div>
              <div className="space-y-2">
                <p className="font-medium">Skilled with:</p>
                <ul className="ml-6 space-y-2 list-disc marker:text-accent">
                  <li>ClickUp</li>
                  <li>Asana</li>
                  <li>Jira</li>
                  <li>Google Workspace</li>
                </ul>
              </div>
            </div>
            <a href="#contact" className="absolute bottom-6 right-6 bg-transparent border p-2 rounded-full h-10 w-10 flex items-center justify-center transition-all duration-500 hover:scale-110 opacity-0 group-hover:opacity-100"
               style={{ borderColor: theme.accent, color: theme.accent }}>
              <GoArrowUpRight size={20} />
            </a>
          </div>
        </div>

        <div className="mt-16 lg:mt-24 text-center">
          <p className="text-lg lg:text-xl mb-4 font-medium">
            Let's work together to achieve your goals.
          </p>
          <p className="text-base lg:text-lg font-semibold flex items-center justify-center gap-2 hover:gap-3 transition-all duration-300" style={{ color: theme.accent }}>
            Reach out to discuss your project or team needs
            <GoArrowUpRight size={20} />
          </p>
        </div>
      </div>
    </section>
  );
};

export default Collab;