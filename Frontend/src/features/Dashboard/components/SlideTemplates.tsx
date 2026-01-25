import React from "react";
import {
  Circle,
  Square,
  Triangle,
  Star,
  Zap,
  Layout,
  Sparkles,
  Presentation,
  Settings,
  Wand2,
  ChevronRight,
  Target,
  Hexagon,
  Diamond,
  LineChart,
  Brain,
  Rocket,
  Palette,
  Infinity,
} from "lucide-react";

// ==================== TEMPLATES DE SLIDES APRIMORADOS ====================

export const SlideTemplates = {
  modern: {
    name: "Moderno",
    titleSize: "text-4xl md:text-5xl",
    contentSize: "text-lg md:text-xl",
    spacing: "space-y-6",
    padding: "p-8 md:p-12",
    bulletIcon: <Zap className="w-5 h-5" />,
    renderBackground: (bgColor: string, primaryColor: string) => ({
      background: `radial-gradient(circle at 20% 80%, ${primaryColor}15 0%, transparent 50%),
                   linear-gradient(135deg, ${bgColor} 0%, ${primaryColor}08 30%, ${bgColor} 100%)`,
    }),
    renderDecorations: (primaryColor: string) => (
      <>
        {/* Elementos geométricos flutuantes */}
        <div className="absolute top-10 left-10 w-24 h-24 opacity-10">
          <Hexagon className="w-full h-full" strokeWidth={0.5} />
        </div>
        <div className="absolute bottom-16 right-16 w-16 h-16 opacity-5">
          <Diamond className="w-full h-full" strokeWidth={0.5} />
        </div>
        
        {/* Pontos de luz */}
        <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 rounded-full animate-pulse"
          style={{ backgroundColor: primaryColor, boxShadow: `0 0 15px ${primaryColor}` }}
        />
        <div className="absolute bottom-1/4 left-1/3 w-1 h-1 rounded-full animate-pulse delay-1000"
          style={{ backgroundColor: primaryColor, boxShadow: `0 0 10px ${primaryColor}` }}
        />
        
        {/* Gradiente superior */}
        <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-white/10 to-transparent" />
        
        {/* Linhas dinâmicas */}
        <div className="absolute top-0 right-0 w-1/2 h-full overflow-hidden">
          <div className="absolute top-0 right-0 w-px h-full"
            style={{ 
              background: `linear-gradient(to bottom, transparent, ${primaryColor}30, transparent)`,
              transform: 'translateX(50%)'
            }}
          />
        </div>
      </>
    ),
    fontWeight: "font-bold",
    letterSpacing: "-0.02em",
    lineHeight: "leading-snug",
    titleEffect: "drop-shadow-md",
    contentEffect: "drop-shadow-sm",
    accentElements: (
      <div className="flex items-center space-x-2 mt-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="w-1.5 h-1.5 rounded-full bg-current opacity-50 animate-bounce"
            style={{ animationDelay: `${i * 200}ms` }}
          />
        ))}
      </div>
    ),
  },

  minimal: {
    name: "Minimalista",
    titleSize: "text-3xl md:text-4xl",
    contentSize: "text-base md:text-lg",
    spacing: "space-y-8",
    padding: "p-12 md:p-16",
    bulletIcon: <Circle className="w-3 h-3" />,
    renderBackground: (bgColor: string) => ({ 
      backgroundColor: bgColor,
      backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(0,0,0,0.02) 2px, rgba(0,0,0,0.02) 4px)`
    }),
    renderDecorations: (primaryColor: string) => (
      <>
        {/* Linha sutil na base */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-current/20 to-transparent" />
        
        {/* Número de slide discreto */}
        <div className="absolute top-6 right-6 text-xl font-light opacity-10 select-none">
          01
        </div>
        
        {/* Pontos de grade */}
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 16 }).map((_, i) => (
            <div key={i} className="absolute w-px h-full opacity-5"
              style={{ 
                left: `${(i + 1) * 6.25}%`,
                background: `linear-gradient(to bottom, transparent, ${primaryColor}, transparent)`
              }}
            />
          ))}
        </div>
      </>
    ),
    fontWeight: "font-light",
    letterSpacing: "0.05em",
    lineHeight: "leading-relaxed",
    titleBorder: true,
    titleBorderStyle: "border-b pb-4 border-current/10",
    textTransform: "uppercase" as const,
    accentElements: (
      <div className="mt-6 flex space-x-1">
        <div className="w-12 h-px bg-current/20" />
        <div className="w-6 h-px bg-current/40" />
        <div className="w-3 h-px bg-current/60" />
      </div>
    ),
  },

  corporate: {
    name: "Corporativo",
    titleSize: "text-3xl md:text-4xl",
    contentSize: "text-base",
    spacing: "space-y-4",
    padding: "p-8 md:p-10",
    bulletIcon: <Square className="w-4 h-4 fill-current" />,
    renderBackground: (bgColor: string) => ({ 
      backgroundColor: bgColor,
      backgroundImage: `linear-gradient(45deg, rgba(0,0,0,0.02) 25%, transparent 25%),
                        linear-gradient(-45deg, rgba(0,0,0,0.02) 25%, transparent 25%),
                        linear-gradient(45deg, transparent 75%, rgba(0,0,0,0.02) 75%),
                        linear-gradient(-45deg, transparent 75%, rgba(0,0,0,0.02) 75%)`,
      backgroundSize: '16px 16px',
      backgroundPosition: '0 0, 0 8px, 8px -8px, -8px 0px'
    }),
    renderDecorations: (primaryColor: string) => (
      <>
        {/* Barra lateral com gradiente */}
        <div className="absolute top-0 left-0 w-12 h-full">
          <div className="w-full h-full"
            style={{ 
              background: `linear-gradient(to bottom, ${primaryColor}, ${primaryColor}80 60%, transparent)`,
              opacity: 0.15
            }}
          />
          {/* Ícones corporativos */}
          <div className="absolute top-8 left-1/2 transform -translate-x-1/2 space-y-4">
            <LineChart className="w-4 h-4 opacity-40" />
            <Target className="w-4 h-4 opacity-40" />
            <Brain className="w-4 h-4 opacity-40" />
          </div>
        </div>
        
        {/* Cantos decorativos */}
        <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-current/10" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-current/10" />
        
        {/* Linha de tempo */}
        <div className="absolute bottom-6 left-20 right-6 h-px bg-gradient-to-r from-transparent via-current/10 to-transparent">
          {[0, 25, 50, 75, 100].map((percent) => (
            <div key={percent} className="absolute top-1/2 transform -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-current/20"
              style={{ left: `${percent}%` }}
            />
          ))}
        </div>
      </>
    ),
    fontWeight: "font-semibold",
    letterSpacing: "0.01em",
    lineHeight: "leading-normal",
    textTransform: "uppercase" as const,
    showIcon: true,
    accentElements: (
      <div className="flex items-center space-x-3 mt-4">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-current/30 to-transparent" />
        <ChevronRight className="w-4 h-4 opacity-50" />
      </div>
    ),
  },

  educational: {
    name: "Educacional",
    titleSize: "text-4xl md:text-5xl",
    contentSize: "text-lg md:text-xl",
    spacing: "space-y-6",
    padding: "p-8 md:p-10",
    bulletIcon: <Star className="w-5 h-5" />,
    renderBackground: (bgColor: string, primaryColor: string) => ({
      background: `linear-gradient(160deg, ${bgColor} 0%, ${primaryColor}08 100%)`,
      backgroundImage: `radial-gradient(circle at 10% 20%, ${primaryColor}15 0%, transparent 20%),
                        radial-gradient(circle at 90% 80%, ${primaryColor}10 0%, transparent 20%)`,
    }),
    renderDecorations: (primaryColor: string) => (
      <>
        {/* Barra superior colorida */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-current via-current/80 to-current/60" />
        
        {/* Elementos flutuantes educacionais */}
        <div className="absolute top-1/4 left-8">
          <div className="relative">
            <div className="w-12 h-12 rounded-xl rotate-12 opacity-10"
              style={{ backgroundColor: primaryColor }}
            />
            <BookIcon className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 opacity-30" />
          </div>
        </div>
        
        <div className="absolute bottom-1/3 right-8">
          <div className="relative">
            <div className="w-10 h-10 rounded-full opacity-5"
              style={{ backgroundColor: primaryColor }}
            />
            <LightbulbIcon className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-5 h-5 opacity-30" />
          </div>
        </div>
        
        {/* Linhas de caderno */}
        <div className="absolute top-24 left-20 right-20 bottom-20 opacity-5 pointer-events-none">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="absolute left-0 right-0 h-px bg-current"
              style={{ top: `${i * 28}px` }}
            />
          ))}
        </div>
        
        {/* Número de página decorativo */}
        <div className="absolute bottom-4 right-4 text-2xl font-bold opacity-5">
          ?
        </div>
      </>
    ),
    fontWeight: "font-bold",
    letterSpacing: "normal",
    lineHeight: "leading-relaxed",
    textTransform: "none" as const,
    accentElements: (
      <div className="mt-4 flex items-center space-x-2">
        {['A', 'B', 'C'].map((letter) => (
          <div key={letter} className="w-8 h-8 rounded-full border border-current/30 flex items-center justify-center text-xs font-bold">
            {letter}
          </div>
        ))}
      </div>
    ),
  },

  creative: {
    name: "Criativo",
    titleSize: "text-4xl md:text-5xl",
    contentSize: "text-lg md:text-xl",
    spacing: "space-y-8",
    padding: "p-8 md:p-12",
    bulletIcon: <Triangle className="w-5 h-5 fill-current" />,
    renderBackground: (bgColor: string, primaryColor: string) => ({
      background: `radial-gradient(ellipse at top left, ${primaryColor}30 0%, transparent 50%),
                   radial-gradient(ellipse at bottom right, ${primaryColor}20 0%, transparent 50%),
                   ${bgColor}`,
    }),
    renderDecorations: (primaryColor: string) => (
      <>
        {/* Formas geométricas animadas */}
        <div className="absolute top-8 right-8 animate-float">
          <div className="w-16 h-16 rotate-45 opacity-20"
            style={{ 
              backgroundColor: primaryColor,
              borderRadius: '30%',
              animation: 'float 6s ease-in-out infinite'
            }}
          />
        </div>
        
        <div className="absolute bottom-8 left-8 animate-float-delayed">
          <div className="w-14 h-14 rounded-full opacity-10"
            style={{ 
              backgroundColor: primaryColor,
              animation: 'float 8s ease-in-out infinite 1s'
            }}
          />
        </div>
        
        {/* Linhas orgânicas */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ opacity: 0.1 }}>
          <path 
            d="M0,80 Q120,40 240,80 T480,80" 
            fill="none" 
            stroke={primaryColor} 
            strokeWidth="1.5"
          />
          <path 
            d="M640,160 Q520,200 320,160 T0,160" 
            fill="none" 
            stroke={primaryColor} 
            strokeWidth="1.5"
          />
        </svg>
        
        {/* Partículas brilhantes */}
        <div className="absolute top-1/4 left-1/3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="absolute w-1 h-1 rounded-full animate-twinkle"
              style={{ 
                backgroundColor: primaryColor,
                left: `${i * 6}px`,
                top: `${i * 4}px`,
                animationDelay: `${i * 0.5}s`,
                boxShadow: `0 0 ${3 + i * 1.5}px ${primaryColor}`
              }}
            />
          ))}
        </div>
        
        {/* Efeito de ondas no fundo */}
        <div className="absolute bottom-0 left-0 right-0 h-24 overflow-hidden">
          <div className="absolute -top-12 left-0 right-0 h-36 opacity-5"
            style={{ 
              background: `repeating-linear-gradient(transparent, transparent 16px, ${primaryColor} 16px, ${primaryColor} 32px)`,
              maskImage: 'linear-gradient(to top, black, transparent)'
            }}
          />
        </div>
      </>
    ),
    fontWeight: "font-bold",
    letterSpacing: "-0.01em",
    lineHeight: "leading-snug",
    textTransform: "none" as const,
    titleEffect: "drop-shadow-sm",
    accentElements: (
      <div className="mt-6 flex space-x-2">
        <Rocket className="w-6 h-6 animate-bounce" />
        <Palette className="w-6 h-6 animate-pulse" />
        <Infinity className="w-6 h-6 animate-spin-slow" />
      </div>
    ),
  },
};

// Componentes auxiliares para ícones
const BookIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
);

const LightbulbIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
  </svg>
);

// ==================== TIPOS TYPESCRIPT ====================

export type SlideStyle = keyof typeof SlideTemplates;

export interface TemplateConfig {
  name: string;
  titleSize: string;
  contentSize: string;
  spacing: string;
  padding: string;
  bulletIcon: React.ReactNode;
  renderBackground: (bgColor: string, primaryColor?: string) => React.CSSProperties;
  renderDecorations: (primaryColor: string) => React.ReactNode;
  fontWeight: string;
  letterSpacing: string;
  lineHeight: string;
  textTransform: "none" | "uppercase" | "lowercase" | "capitalize";
  titleBorder?: boolean;
  titleBorderStyle?: string;
  showIcon?: boolean;
  titleEffect?: string;
  contentEffect?: string;
  accentElements?: React.ReactNode;
}

// ==================== OPÇÕES DE ESTILO ====================

export const SLIDE_STYLE_OPTIONS = [
  {
    value: "modern",
    label: "Moderno",
    icon: Sparkles,
    color: "#1967d2",
    description: "Gradientes dinâmicos, efeitos de luz e tipografia ousada",
    features: ["Efeitos de luz", "Gradientes radiais", "Elementos flutuantes"],
  },
  {
    value: "minimal",
    label: "Minimalista",
    icon: Layout,
    color: "#5f6368",
    description: "Máximo espaço branco, tipografia precisa e elementos sutis",
    features: ["Grade sutil", "Linhas discretas", "Espaçamento generoso"],
  },
  {
    value: "corporate",
    label: "Corporativo",
    icon: Settings,
    color: "#188038",
    description: "Padrões geométricos, estrutura clara e elementos profissionais",
    features: ["Padrões de fundo", "Barra lateral", "Elementos de timeline"],
  },
  {
    value: "educational",
    label: "Educacional",
    icon: Presentation,
    color: "#9334e6",
    description: "Elementos didáticos, linhas de caderno e ícones educativos",
    features: ["Linhas de caderno", "Elementos A/B/C", "Barra colorida"],
  },
  {
    value: "creative",
    label: "Criativo",
    icon: Wand2,
    color: "#f9ab00",
    description: "Formas orgânicas, animações suaves e efeitos brilhantes",
    features: ["Animações", "Formas geométricas", "Efeitos de partículas"],
  },
] as const;

export const COLOR_SCHEME_OPTIONS = [
  { 
    value: "blue", 
    label: "Azul Profissional", 
    color: "#1967d2", 
    bgColor: "#f0f7ff",
    gradient: "linear-gradient(135deg, #1967d2, #4285f4)"
  },
  { 
    value: "green", 
    label: "Verde Natural", 
    color: "#188038", 
    bgColor: "#f0f9f0",
    gradient: "linear-gradient(135deg, #188038, #34a853)"
  },
  { 
    value: "purple", 
    label: "Roxo Criativo", 
    color: "#9334e6", 
    bgColor: "#f9f0ff",
    gradient: "linear-gradient(135deg, #9334e6, #ab47bc)"
  },
  { 
    value: "red", 
    label: "Vermelho Energético", 
    color: "#d93025", 
    bgColor: "#fff0f0",
    gradient: "linear-gradient(135deg, #d93025, #ea4335)"
  },
  { 
    value: "dark", 
    label: "Escuro Moderno", 
    color: "#202124", 
    bgColor: "#f8f9fa",
    gradient: "linear-gradient(135deg, #202124, #5f6368)"
  },
] as const;

// ==================== ANIMAÇÕES CSS ====================

export const animations = `
  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-12px) rotate(3deg); }
  }
  
  @keyframes float-delayed {
    0%, 100% { transform: translateY(0px) scale(1); }
    50% { transform: translateY(10px) scale(1.03); }
  }
  
  @keyframes twinkle {
    0%, 100% { opacity: 0.3; transform: scale(1); }
    50% { opacity: 0.8; transform: scale(1.1); }
  }
  
  @keyframes spin-slow {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  
  .animate-float {
    animation: float 6s ease-in-out infinite;
  }
  
  .animate-float-delayed {
    animation: float 8s ease-in-out infinite 1s;
  }
  
  .animate-twinkle {
    animation: twinkle 2s ease-in-out infinite;
  }
  
  .animate-spin-slow {
    animation: spin-slow 10s linear infinite;
  }
`;