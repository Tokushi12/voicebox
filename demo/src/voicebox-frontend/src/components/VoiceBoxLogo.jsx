import React from 'react';

const VoiceBoxLogo = ({ size = 40, className = '' }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Box body */}
      <rect 
        x="15" 
        y="35" 
        width="70" 
        height="55" 
        rx="4" 
        fill="currentColor" 
        opacity="0.9"
      />
      
      {/* Box lid/top */}
      <rect 
        x="10" 
        y="25" 
        width="80" 
        height="15" 
        rx="3" 
        fill="currentColor"
      />
      
      {/* Suggestion slot */}
      <rect 
        x="30" 
        y="28" 
        width="40" 
        height="4" 
        rx="2" 
        fill="white" 
        opacity="0.8"
      />
      
      {/* Paper going into slot */}
      <path 
        d="M 40 10 L 60 10 L 60 30 L 40 30 Z" 
        fill="white" 
        opacity="0.9"
      />
      
      {/* Lines on paper */}
      <line x1="43" y1="15" x2="57" y2="15" stroke="currentColor" strokeWidth="1.5" opacity="0.6"/>
      <line x1="43" y1="19" x2="57" y2="19" stroke="currentColor" strokeWidth="1.5" opacity="0.6"/>
      <line x1="43" y1="23" x2="52" y2="23" stroke="currentColor" strokeWidth="1.5" opacity="0.6"/>
    </svg>
  );
};

export default VoiceBoxLogo;
