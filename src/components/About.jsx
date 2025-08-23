import React from "react";
import { useTheme } from "../context/ThemeContext";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const About = () => {
  const { theme } = useTheme();

  return (
    <section className="lg:mb-32">
      <div id="about" className="lg:hidden">
        <h1 className={`text-[56px] leading-[50px] font-bold mb-8 w-1/2`}>
          I'm Lilian Okeke.
        </h1>

        <div className={`space-y-6 text-sm font-normal`}>
          <p className="leading-7">
            With over four years of experience building websites and digital tools, I focus on creating smooth, easy-to-use online experiences that help people and businesses succeed. While my background is in web development, turning ideas and designs into working websites. I have also grown my skills in managing projects to ensure every product truly meets users’ needs.
          </p>
          <p className="leading-7">
            I’m the founder of <span style={{ color: theme.accent }}>Building Bloques Creative Studio</span>, where I lead teams that design and build custom digital solutions for brands and businesses. From shaping ideas to delivering the final product, I handle everything to make sure the end result is effective, visually appealing, and user-friendly.
          </p>
          <p className="leading-7">
            I’m currently open to opportunities as a <span style={{ color: theme.accent }}>Frontend Developer</span>, where I can help teams create great products that people love to use. I’m also interested in roles that combine product management and design, especially where I can help connect the dots between what users want, how a product looks, and how it’s built.
          </p>
        </div>

        <div className="flex items-center gap-3 mt-6">
          <div className="rounded-full h-16 w-16 flex items-center justify-center">
            <img
              src="/image/image.png"
              alt="Avatar"
              className="h-12 w-12 object-cover rounded-full"
            />
          </div>
          <div className="flex space-x-3">
            {/* Use react-dom */}
            <a
              href="https://legacy.reactjs.org/docs/react-dom.html"
              className="flex items-center gap-1 text-sm"
            >
              <FaGithub size={20} />
              GitHub
            </a>
            <a
              href="https://legacy.reactjs.org/docs/react-dom.html"
              className="flex items-center gap-1 text-sm"
            >
              <FaLinkedin size={20} />
              LinkedIn
            </a>
            <a
              href="https://legacy.reactjs.org/docs/react-dom.html"
              className="flex items-center gap-1 text-sm"
            >
              <FaLinkedin size={20} />
              Twitter
            </a>
          </div>
        </div>
      </div>

{/* Desktop */}
      <div
        className="min-h-screen hidden lg:flex flex-row"
      >
        <div className="" style={{ color: theme.primaryText }}>
          <h1 className={`text-[70px] font-bold leading-[70px] w-1/2`}>
          Hi, <br/>
            I'm Lilian Okeke.
          </h1>
          <div className={`text-base text-justify flex justify-end my-6`}>
            <p className="w-1/2">
            With over four years of experience <span style={{ color: theme.accent }}>building websites and digital tools</span>, I focus on creating smooth, easy-to-use online experiences that help people and businesses succeed. While my background is in <span style={{ color: theme.accent }}>web development</span>, turning ideas and designs into working websites. I have also grown my skills in <span style={{ color: theme.accent }}>managing projects</span> to ensure every product truly meets users’ needs.
            </p>
          </div>

          <div className={`text-base flex my-6`}>
            <p className="w-1/2 text-justify">
            I’m the founder of <a href="https://buildingbloques.com" style={{ color: theme.accent }}>Building Bloques Creative Studio</a>, where I lead teams that design and build custom digital solutions for brands and businesses. From shaping ideas to delivering the final product, I handle everything to make sure the end result is effective, visually appealing, and user-friendly.
            </p>
          </div>
          <div className={`text-base flex justify-end my-6 text-left`}>
            <p className="w-1/2">
            I’m currently open to opportunities as a <span style={{ color: theme.accent }}>Frontend Developer</span>, where I can help teams create great products that people love to use. I’m also interested in roles that combine product management and design, especially where I can help connect the dots between what users want, how a product looks, and how it’s built.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
