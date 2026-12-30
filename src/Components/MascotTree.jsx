import React from "react";

const MascotTree = ({ className = "h-28 w-28" }) => {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="GreenNest potted tree mascot"
      className={className}
    >
      {/* Calm conservatory arch backdrop */}
      <circle cx="90" cy="78" r="54" fill="#1D5239" fillOpacity="0.55" />

      {/* Layered botanical canopy */}
      <ellipse cx="64" cy="76" rx="25" ry="23" fill="#2B6D4C" />
      <ellipse cx="116" cy="76" rx="25" ry="23" fill="#2B6D4C" />
      <ellipse cx="90" cy="50" rx="29" ry="25" fill="#3B8762" />
      <ellipse cx="71" cy="65" rx="21" ry="19" fill="#63A381" />
      <ellipse cx="111" cy="67" rx="20" ry="18" fill="#529572" />
      <ellipse cx="90" cy="57" rx="23" ry="21" fill="#7CB997" />

      {/* Sunlit Eucalyptus foliage highlights */}
      <path
        d="M90 24C97 24 103 30 100 37C95 43 86 43 83 36C80 30 84 24 90 24Z"
        fill="#E2EDE6"
      />
      <path
        d="M56 58C62 52 70 53 72 60C74 65 68 71 61 70C55 69 52 62 56 58Z"
        fill="#CFE3D7"
      />
      <path
        d="M122 59C127 64 126 72 119 74C113 76 108 70 109 63C110 57 117 55 122 59Z"
        fill="#B8D5C4"
      />

      {/* Fine botanical vein lines */}
      <path
        d="M90 30V45M62 61L72 70M117 64L108 72"
        stroke="#123524"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.4"
      />

      {/* Woody stem & side branches */}
      <path d="M90 116V71" stroke="#D1AE88" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M90 92L75 80" stroke="#C19A72" strokeWidth="4.2" strokeLinecap="round" />
      <path d="M90 86L105 75" stroke="#D1AE88" strokeWidth="4.2" strokeLinecap="round" />
      <path
        d="M107 73C112 67 119 68 119 73C119 78 112 79 107 73Z"
        fill="#E2EDE6"
      />

      {/* Pot grounding shadow & soil */}
      <ellipse cx="90" cy="162" rx="33" ry="5" fill="#091D14" fillOpacity="0.55" />
      <ellipse cx="90" cy="117" rx="27" ry="5.5" fill="#0E2A1C" />

      {/* Handcrafted Kiln Terracotta Ceramic Planter */}
      <path
        d="M61 118H119L112.5 154C111.8 157.8 108.5 160.5 104.6 160.5H75.4C71.5 160.5 68.2 157.8 67.5 154L61 118Z"
        fill="#B85632"
      />
      <path
        d="M66.5 123L71.5 152.5C71.8 154.3 73.4 155.5 75.2 155.5H79.5L74.5 123H66.5Z"
        fill="#CC6C47"
        fillOpacity="0.4"
      />
      <rect x="56" y="111" width="68" height="10" rx="5" fill="#C7623C" />
      <path
        d="M60 114H120"
        stroke="#DF8C6C"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeOpacity="0.5"
      />

      {/* Minimalist calm terracotta pot mascot expression */}
      <circle cx="80" cy="136" r="2.2" fill="#16241C" />
      <circle cx="100" cy="136" r="2.2" fill="#16241C" />
      <path
        d="M86 142C87.6 144.2 92.4 144.2 94 142"
        stroke="#16241C"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
};

export default MascotTree;
