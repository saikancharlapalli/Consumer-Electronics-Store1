export const INTERFACE_THEMES = {
  emerald: {
    id: 'emerald',
    name: 'Emerald Dark',
    shortName: 'Emerald',
    isDark: true,
    rootBg: 'bg-[#0C100E] text-[#F7F5EE]',
    navSurface:
      'bg-[#131916]/95 border-b-2 border-[#D4AF37]/25 shadow-[0_10px_30px_rgba(0,0,0,0.65)] backdrop-blur-xl',
    topStripe: 'bg-gradient-to-r from-[#059669] via-[#D4AF37] to-[#10B981]',
    navActivePill:
      'bg-[#D4AF37]/12 text-[#FDE047] border border-[#D4AF37]/40 font-semibold',
    navAccentBar: 'bg-[#EAB308]',
    navIconBtn:
      'bg-[#1A231E]/90 border border-[#D4AF37]/25 text-[#F7F5EE] hover:border-[#D4AF37]/60',
    cardSurface:
      'bg-gradient-to-b from-[#161D19]/92 to-[#101512]/96 backdrop-blur-md border border-[#10B981]/20 shadow-[0_8px_28px_rgba(0,0,0,0.45)] hover:border-[#D4AF37]/65 hover:shadow-[0_20px_44px_-14px_rgba(16,185,129,0.22)]',
    panelSurface:
      'bg-[#141B17]/96 backdrop-blur-xl border border-[#D4AF37]/30 shadow-[0_24px_60px_rgba(0,0,0,0.65)]',
    drawerSurface: 'bg-[#0E1311] border-l border-[#D4AF37]/20 text-[#F7F5EE]',
    subSurface: 'bg-[#1A231E]/90 border border-[#10B981]/18',
    inputSurface:
      'bg-[#0C100E] border border-[#D4AF37]/25 text-[#F7F5EE] placeholder-[#8CA196] focus:border-[#10B981]',
    textPrimary: 'text-[#F7F5EE]',
    textSecondary: 'text-[#C8D5CE]',
    textMuted: 'text-[#8CA196]',
    accentText: 'text-[#EAB308]',
    accentSecondaryText: 'text-[#34D399]',
    accentBg: 'bg-[#059669] text-white hover:bg-[#10B981]',
    accentSoft: 'bg-[#D4AF37]/12 text-[#FDE047] border border-[#D4AF37]/35',
    ctaGradient:
      'bg-gradient-to-r from-[#059669] via-[#10B981] to-[#D4AF37] text-[#07110C]',
    tickerBg:
      'bg-gradient-to-r from-[#064E3B] via-[#065F46] to-[#064E3B] text-[#FEF9C3] border-y border-[#D4AF37]/35',
    heroGradientText:
      'bg-gradient-to-r from-[#34D399] via-[#FDE047] to-[#D4AF37] bg-clip-text text-transparent',
    royalCardSurface:
      'bg-gradient-to-br from-[#064E3B] via-[#0F2E24] to-[#131916] text-[#F7F5EE] border border-[#D4AF37]/45 shadow-[0_20px_44px_-12px_rgba(5,150,105,0.35)]'
  },
  sunset: {
    id: 'sunset',
    name: 'Warm Cream',
    shortName: 'Sunset',
    isDark: false,
    rootBg: 'bg-[#FDF8F2] text-[#1E1035]',
    navSurface:
      'bg-[#FFFDF9]/95 border-b-2 border-[#F97316]/25 shadow-[0_8px_30px_rgba(76,29,149,0.08)] backdrop-blur-xl',
    topStripe: 'bg-gradient-to-r from-[#F97316] via-[#EC4899] to-[#7C3AED]',
    navActivePill:
      'bg-[#F97316]/12 text-[#EA580C] border border-[#F97316]/40 font-semibold',
    navAccentBar: 'bg-[#F97316]',
    navIconBtn:
      'bg-[#F5ECE1]/90 border border-[#E6D7C8] text-[#1E1035] hover:border-[#F97316]/60',
    cardSurface:
      'bg-[#FFFDF9]/90 backdrop-blur-md border border-[#E9DFD3] shadow-[0_6px_26px_rgba(76,29,149,0.06)] hover:border-[#F97316]/60 hover:shadow-[0_20px_44px_-14px_rgba(249,115,22,0.22)]',
    panelSurface:
      'bg-[#FFFDF9]/95 backdrop-blur-xl border border-[#7C3AED]/20 shadow-[0_24px_60px_rgba(59,24,95,0.16)]',
    drawerSurface: 'bg-[#FDF8F2] border-l border-[#E9DFD3] text-[#1E1035]',
    subSurface: 'bg-[#F5ECE1]/90 border border-[#E6D7C8]',
    inputSurface:
      'bg-[#FFFDF9] border border-[#D8C7B8] text-[#1E1035] placeholder-[#7B6B94] focus:border-[#F97316]',
    textPrimary: 'text-[#1E1035]',
    textSecondary: 'text-[#5B4B73]',
    textMuted: 'text-[#7B6B94]',
    accentText: 'text-[#EA580C]',
    accentSecondaryText: 'text-[#7C3AED]',
    accentBg: 'bg-[#F97316] text-white hover:bg-[#EA580C]',
    accentSoft: 'bg-[#7C3AED]/10 text-[#6D28D9] border border-[#7C3AED]/25',
    ctaGradient:
      'bg-gradient-to-r from-[#F97316] via-[#EC4899] to-[#7C3AED] text-white',
    tickerBg:
      'bg-gradient-to-r from-[#2E1065] via-[#4C1D95] to-[#2E1065] text-[#FFFBF5] border-y border-[#F97316]/30',
    heroGradientText:
      'bg-gradient-to-r from-[#F97316] via-[#D946EF] to-[#6D28D9] bg-clip-text text-transparent',
    royalCardSurface:
      'bg-gradient-to-br from-[#3B185F] via-[#4C1D95] to-[#2E1065] text-[#FFFBF5] border border-[#F97316]/35 shadow-[0_20px_44px_-12px_rgba(76,29,149,0.35)]'
  },
  alabaster: {
    id: 'alabaster',
    name: 'Light Studio',
    shortName: 'Alabaster',
    isDark: false,
    rootBg: 'bg-[#F4F4F0] text-slate-900',
    navSurface:
      'bg-white/95 border-b-2 border-[#FF4D00]/20 shadow-[0_8px_30px_rgba(15,23,42,0.08)] backdrop-blur-xl',
    topStripe: 'bg-gradient-to-r from-[#FF4D00] via-[#ff6a00] to-[#2563EB]',
    navActivePill:
      'bg-[#FF4D00]/10 text-[#FF4D00] border border-[#FF4D00]/35 font-semibold',
    navAccentBar: 'bg-[#FF4D00]',
    navIconBtn:
      'bg-[#ECECE6] border border-slate-900/10 text-slate-900 hover:border-[#FF4D00]/50',
    cardSurface:
      'bg-white/90 backdrop-blur-md border border-slate-900/10 shadow-[0_4px_24px_rgba(15,23,42,0.04)] hover:border-[#FF4D00]/50 hover:shadow-[0_20px_40px_-15px_rgba(255,77,0,0.14)]',
    panelSurface:
      'bg-white/95 backdrop-blur-xl border border-slate-900/10 shadow-xl',
    drawerSurface: 'bg-[#FAFAF7] border-l border-slate-900/10 text-slate-900',
    subSurface: 'bg-[#ECECE6] border border-slate-900/10',
    inputSurface:
      'bg-[#F4F4F0] border border-slate-900/15 text-slate-900 placeholder-slate-500 focus:border-[#FF4D00]',
    textPrimary: 'text-slate-900',
    textSecondary: 'text-slate-600',
    textMuted: 'text-slate-500',
    accentText: 'text-[#FF4D00]',
    accentSecondaryText: 'text-blue-600',
    accentBg: 'bg-[#FF4D00] text-white hover:bg-[#e04400]',
    accentSoft: 'bg-[#FF4D00]/10 text-[#FF4D00] border border-[#FF4D00]/25',
    ctaGradient:
      'bg-gradient-to-r from-[#FF4D00] via-[#ff6a00] to-[#2563EB] text-white',
    tickerBg: 'bg-slate-900 text-[#F4F4F0] border-y border-slate-800',
    heroGradientText:
      'bg-gradient-to-r from-slate-950 via-[#FF4D00] to-blue-600 bg-clip-text text-transparent',
    royalCardSurface:
      'bg-white/90 backdrop-blur-md border border-slate-900/10 text-slate-900'
  }
};

export const getBadgeClass = (type, isDark = false) => {
  if (!isDark) {
    switch (type) {
      case 'cyan':
        return 'bg-[#4C1D95] text-[#FFFBF5]';
      case 'pink':
        return 'bg-[#F97316] text-white';
      case 'purple':
        return 'bg-[#7C3AED] text-white';
      case 'emerald':
        return 'bg-emerald-600 text-white';
      default:
        return 'bg-[#4C1D95]/10 text-[#4C1D95] border border-[#4C1D95]/20';
    }
  }
  switch (type) {
    case 'cyan':
      return 'bg-[#10B981] text-[#05110B]';
    case 'pink':
      return 'bg-[#D4AF37] text-[#0C100E]';
    case 'purple':
      return 'bg-[#059669] text-white';
    case 'emerald':
      return 'bg-[#FDE047] text-[#0C100E]';
    default:
      return 'bg-[#D4AF37]/15 text-[#FDE047] border border-[#D4AF37]/40';
  }
};
