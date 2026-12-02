import React from "react";
import { useTheme } from "../context/ThemeContext";

export default function Footer() {
  const { theme } = useTheme();
  return (
    <footer className="mt-16 mb-4">
      <p className="text-sm opacity-70 mb-6 leading-6">
        Elsewhere: I write and tinker at{" "}
        <a
          href="https://lilyslab.xyz"
          target="_blank"
          rel="noreferrer"
          className="underline"
          style={{ color: theme.accent }}
        >
          Lily's Lab
        </a>{" "}
        and run {" "}
        <a
          href="https://littlescribbs.co"
          target="_blank"
          rel="noreferrer"
          className="underline"
          style={{ color: theme.accent }}
        >
          Little Scribbs,
        </a>{" "}
         a stationery brand and creative studio.
      </p>

      <span
        className="block h-[1px] w-full opacity-30"
        style={{ backgroundColor: theme.primaryText }}
      />
      <p className="mt-2 text-sm opacity-50">
        © {new Date().getFullYear()} Lilian Okeke
      </p>
    </footer>
  );
}
