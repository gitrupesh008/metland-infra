import React from 'react';

export const MetlandLogo = ({ className = "w-10 h-10" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="50" fill="#ffffff" />
    
    {/* Buildings */}
    {/* Center Building */}
    <path d="M 42 45 V 20 L 50 11 L 58 20 V 45" fill="#ECA000" />
    <rect x={46} y={22} width={2} height={10} fill="white" />
    <rect x={52} y={22} width={2} height={10} fill="white" />
    
    {/* Left Building */}
    <path d="M 32 45 V 27 L 40 21 V 45" fill="#F4B324" />
    {/* Right Building */}
    <path d="M 68 45 V 27 L 60 21 V 45" fill="#F4B324" />
    
    {/* Left M structure */}
    <path d="M 23 83 V 35 L 65 77" fill="none" stroke="#0B377A" strokeWidth="9" strokeLinejoin="miter" />
    
    {/* Right M structure with overlap gap */}
    <path d="M 77 83 V 35 L 35 77" fill="none" stroke="white" strokeWidth="13" strokeLinejoin="miter" />
    <path d="M 77 83 V 35 L 35 77" fill="none" stroke="#0B377A" strokeWidth="9" strokeLinejoin="miter" />
    
    {/* Base Flares */}
    <path d="M 18 83 L 28 83" fill="none" stroke="#0B377A" strokeWidth="3" strokeLinecap="round" />
    <path d="M 72 83 L 82 83" fill="none" stroke="#0B377A" strokeWidth="3" strokeLinecap="round" />

    {/* Center Gold Arch */}
    <path d="M 39 85 L 50 67 L 61 85 Z" fill="#ECA000" />
  </svg>
);
