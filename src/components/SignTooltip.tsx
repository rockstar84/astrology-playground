"use client";

import React, { useState } from 'react';

interface SignTooltipProps {
  signName: string;
  children: React.ReactNode;
}

export function SignTooltip({ signName, children }: SignTooltipProps) {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="relative flex items-center"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      {children}
      {showTooltip && (
        <div className="absolute z-10 px-3 py-2 text-sm font-medium text-white bg-gray-700 rounded-lg shadow-sm -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
          {signName}
          <div className="absolute h-2 w-2 bg-gray-700 rotate-45 -bottom-1 left-1/2 -translate-x-1/2"></div>
        </div>
      )}
    </div>
  );
}
