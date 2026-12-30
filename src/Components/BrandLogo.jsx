import React from "react";

const BrandLogo = ({ tone = "light", size = "md", className = "" }) => {
  const isDarkSurface = tone === "dark";
  const textSize = size === "lg" ? "text-[1.85rem]" : "text-[1.6rem]";

  return (
    <span
      className={`inline-flex items-baseline font-display leading-none tracking-[-0.03em] select-none ${textSize} ${className}`}
    >
      <span className={isDarkSurface ? "font-semibold text-white" : "font-semibold text-gn-forest"}>
        Green
      </span>
      <span
        className={`italic font-medium ${
          isDarkSurface ? "text-gn-eucalyptus" : "text-gn-spruce"
        }`}
      >
        Nest
      </span>
      <span
        aria-hidden="true"
        className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-gn-terracotta"
      />
    </span>
  );
};

export default BrandLogo;
