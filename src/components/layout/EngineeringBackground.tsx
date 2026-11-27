import React from 'react';

export const EngineeringBackground: React.FC = () => {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050810]">
      <div className="tech-grid-bg absolute inset-0 opacity-35" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% -10%, rgba(0, 212, 255, 0.06), transparent 70%)',
        }}
      />
    </div>
  );
};
