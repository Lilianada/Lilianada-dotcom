import React from "react";

// Mobile: small heading with a rule beside it. Desktop: large heading.
// `muted` is the first, faded part of the heading; `main` is the rest.
const SectionHeading = ({ muted, main, align = "left" }) => {
  const right = align === "right";

  return (
    <>
      <div
        className={`lg:hidden grid items-center gap-4 mb-12 ${
          right ? "grid-cols-[1fr_auto]" : "grid-cols-[auto_1fr]"
        }`}
      >
        {right && <span className="inline-block h-[1.5px] bg-current opacity-50 w-full" />}
        <h2 className={`text-[20px] leading-[36px] font-semibold ${right ? "text-right" : "text-left"}`}>
          {muted && <span className="opacity-70">{muted} </span>}
          <span>{main}</span>
        </h2>
        {!right && <span className="inline-block h-[1.5px] bg-current opacity-50 w-full" />}
      </div>

      <h2
        className={`hidden lg:block mb-12 text-[70px] font-[900] leading-[70px] w-3/4 ${
          right ? "text-right ml-auto" : "text-left"
        }`}
      >
        {muted && <span className="opacity-70">{muted} </span>}
        <span>{main}</span>
      </h2>
    </>
  );
};

export default SectionHeading;
