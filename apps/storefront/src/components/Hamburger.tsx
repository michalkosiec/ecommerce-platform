"use client";
import { useState } from "react";

export default function Hamburger() {
  const [isOpen, setIsOpen] = useState(false);
  const lineStyle =
    "block w-8.5 h-0.75 bg-white rounded-2xl transition-transform duration-300 group-hover:bg-gray-300";

  return (
    <div
      className="group flex flex-col h-6 justify-between cursor-pointer origin-left"
      onClick={() => {
        setIsOpen((prev) => !prev);
      }}
    >
      <span
        className={`${lineStyle} ${isOpen ? "rotate-45 translate-y-2.5" : ""}`}
      ></span>
      <span className={`${lineStyle} ${isOpen ? "opacity-0" : ""}`}></span>
      <span
        className={`${lineStyle} ${isOpen ? "-rotate-45 -translate-y-2.5" : ""}`}
      ></span>
    </div>
  );
}
