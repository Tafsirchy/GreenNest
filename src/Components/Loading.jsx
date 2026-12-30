import React from "react";
import { Leaf } from "lucide-react";

const Loading = ({ label = "Loading..." }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-gn-forest" role="status">
      <div className="relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-gn-border border-t-gn-spruce animate-spin">
        <Leaf className="h-5 w-5 text-gn-spruce" strokeWidth={1.75} />
      </div>
      <p className="text-sm font-medium text-gn-ink-muted">{label}</p>
    </div>
  );
};

export default Loading;
