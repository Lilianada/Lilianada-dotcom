import React from "react";
import { useTheme } from "../context/ThemeContext";
import { GoArrowUpRight } from "react-icons/go";
import { BsCalendarCheck } from "react-icons/bs";
import { collabOptions } from "../utils/data";

const Collab = () => {
  const { theme } = useTheme();
  
  return (
    <section className="lg:mb-32">
      <div id="collab" className="lg:min-h-screen">
        <div className="lg:hidden grid items-center col-span-2 grid-cols-[auto_1fr] gap-4 mb-12">
          <h2 className="text-[20px] leading-[36px] font-semibold text-left">
            <span className="opacity-70">Collab </span>
            <span style={{ color: theme.primaryText }}>With Me</span>
          </h2>
          <span className="inline-block h-[1.5px] bg-current opacity-50 transition-all duration-300 w-full" />
        </div>

        <h2 className="hidden lg:block text-[70px] font-[900] leading-[70px] mb-12 w-3/4">
          <span className="opacity-70">Work </span>
          <span style={{ color: theme.primaryText }}>With Me</span>
        </h2>

        <p className="text-base opacity-80 mb-12 lg:w-3/4">
          Looking to build your next project or strengthen your team? Collaborate with me to bring your ideas to life with expert skills and dedication.
        </p>

        <div className="space-y-4 lg:space-y-8">
          {collabOptions.map((option, index) => (
            <div key={index}
                 className="group relative p-6 lg:p-8 rounded-xl transition-all duration-300 hover:shadow-lg overflow-hidden"
                 style={{ backgroundColor: `${theme.accent}10` }}>
              <div className="relative z-10">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
                  <h3 className="text-lg lg:text-xl font-semibold transition-colors duration-300" style={{ color: theme.accent }}>
                    {option.title}
                  </h3>
                  <div className="flex items-center gap-2 text-base">
                    <span className="font-semibold">{option.hours}</span>
                    <span className="px-2 py-1 rounded text-sm" style={{ backgroundColor: `${theme.accent}20` }}>
                      {option.type}
                    </span>
                  </div>
                </div>
                
                <div className="space-y-4 mt-4 opacity-80">
                  <p className="font-medium">{option.category}:</p>
                  <ul className="ml-6 space-y-2 list-disc marker:text-accent">
                    {option.skills.map((skill, skillIndex) => (
                      <li key={skillIndex}>{skill}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-4 bg-opacity-90 px-4 py-2 rounded-md w-fit" style={{ backgroundColor: `${theme.accent}15` }}>
                <span className="text-lg font-semibold whitespace-nowrap">
                  Starting from {option.price}
                </span>
              </div>

              <div className="absolute bottom-6 right-6 flex gap-3">
                <a href={`mailto:Lilianokeke.ca@gmail.com?subject=Interested in ${option.title}&body=Hi Lilian,%0D%0A%0D%0AI'm interested in the ${option.title} package (${option.price}).%0D%0A%0D%0ALet's discuss how we can work together.`}
                   className="bg-transparent border p-2 rounded-full h-10 w-10 flex items-center justify-center transition-all duration-500 hover:scale-110 lg:opacity-0 lg:group-hover:opacity-100"
                   style={{ borderColor: theme.accent, color: theme.accent }}>
                  <GoArrowUpRight size={20} />
                </a>
                <a href="https://cal.com/lilian-okeke-s3usyz/45min"
                   target="_blank"
                   rel="noreferrer"
                   className="bg-transparent border p-2 rounded-full h-10 w-10 flex items-center justify-center transition-all duration-500 hover:scale-110 lg:opacity-0 lg:group-hover:opacity-100"
                   style={{ borderColor: theme.accent, color: theme.accent }}>
                  <BsCalendarCheck size={18} />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 lg:mt-12">
          <p className="text-base opacity-80 lg:w-3/4">
            Have no idea what you want yet, schedule a call with me at your convenience or write me an email. I reply within an hour.
          </p>
          <div className="flex gap-4 mt-2">
            <a href="mailto:Lilianokeke.ca@gmail.com"
               className="text-base lg:text-lg font-semibold flex items-center gap-2 hover:gap-3 transition-all duration-300"
               style={{ color: theme.accent }}>
              Email me
              <GoArrowUpRight size={20} />
            </a>
            <span style={{ color: theme.accent }}>or</span>
            <a href="https://cal.com/lilian-okeke-s3usyz/45min"
               target="_blank"
               rel="noreferrer"
               className="text-base lg:text-lg font-semibold flex items-center gap-2 hover:gap-3 transition-all duration-300"
               style={{ color: theme.accent }}>
              Book a call
              <BsCalendarCheck size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Collab;