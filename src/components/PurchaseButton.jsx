import React from "react";
import { site } from "../utils/data";

export default function PurchaseButton() {
  return (
    <a
      href={site.calLink}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-20 right-4 lg:left-4 lg:right-auto bg-gray-50 h-8 w-28 rounded-lg text-sm text-gray-900 font-semibold flex items-center justify-center"
    >
      Book a call
    </a>
  );
}
