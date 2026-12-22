import React from 'react';
import { useStore } from '../context/StoreContext';

export default function DynamicBackgroundInterface() {
  const { activeThemeId: themeId } = useStore();

  if (themeId === 'emerald') {
    return (
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 18% 12%, #063B2C 0%, #0C100E 52%, #070908 100%)'
          }}
        />
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundSize: '48px 48px',
            backgroundImage:
              'linear-gradient(to right, rgba(212, 175, 55, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(16, 185, 129, 0.04) 1px, transparent 1px)'
          }}
        />
        <div className="absolute -top-36 -left-24 w-[36rem] h-[36rem] rounded-full bg-gradient-to-br from-[#10B981]/16 via-[#059669]/10 to-transparent blur-[120px]" />
        <div className="absolute top-1/3 -right-32 w-[32rem] h-[32rem] rounded-full bg-gradient-to-bl from-[#D4AF37]/12 via-[#EAB308]/8 to-transparent blur-[120px]" />
      </div>
    );
  }

  if (themeId === 'sunset') {
    return (
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(160deg, #FDF8F2 0%, #FAF0E4 48%, #F4E9F8 100%)'
          }}
        />
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundSize: '44px 44px',
            backgroundImage:
              'linear-gradient(to right, rgba(109, 40, 217, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(249, 115, 22, 0.04) 1px, transparent 1px)'
          }}
        />
        <div className="absolute -top-40 -left-24 w-[36rem] h-[36rem] rounded-full bg-gradient-to-br from-[#F97316]/16 via-[#FB923C]/10 to-transparent blur-[110px]" />
        <div className="absolute top-1/4 -right-32 w-[32rem] h-[32rem] rounded-full bg-gradient-to-bl from-[#7C3AED]/14 via-[#A855F7]/8 to-transparent blur-[120px]" />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundSize: '44px 44px',
          backgroundImage:
            'linear-gradient(to right, rgba(15, 23, 42, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.04) 1px, transparent 1px)'
        }}
      />
      <div className="absolute -top-36 right-1/4 w-[32rem] h-[32rem] rounded-full bg-gradient-to-br from-[#FF4D00]/10 via-amber-400/8 to-transparent blur-[110px]" />
    </div>
  );
}
