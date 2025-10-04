import { ArrowRight, Search, Twitter, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const ChaoticBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Chaotic neon green strokes */}
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <g filter="url(#glow)" opacity="0.6">
          {/* Random chaotic strokes */}
          <path d="M100,200 L150,180 L180,220 L220,190" stroke="hsl(var(--neon-green))" strokeWidth="3" fill="none" strokeLinecap="round"/>
          <path d="M300,150 L340,140 L360,170 L400,160" stroke="hsl(var(--neon-green))" strokeWidth="2" fill="none" strokeLinecap="round"/>
          <path d="M500,300 L540,280 L570,310 L600,290" stroke="hsl(var(--neon-green))" strokeWidth="4" fill="none" strokeLinecap="round"/>
          <path d="M800,250 L840,230 L860,270 L900,250" stroke="hsl(var(--neon-green))" strokeWidth="2" fill="none" strokeLinecap="round"/>
          <path d="M1200,180 L1240,160 L1270,200 L1310,180" stroke="hsl(var(--neon-green))" strokeWidth="3" fill="none" strokeLinecap="round"/>
          <path d="M200,450 L230,430 L260,460 L290,440" stroke="hsl(var(--orange))" strokeWidth="2" fill="none" strokeLinecap="round"/>
          <path d="M700,500 L740,480 L770,520 L810,500" stroke="hsl(var(--orange))" strokeWidth="3" fill="none" strokeLinecap="round"/>
          <path d="M1100,400 L1140,380 L1170,420 L1210,400" stroke="hsl(var(--neon-green))" strokeWidth="2" fill="none" strokeLinecap="round"/>
        </g>
      </svg>

      {/* Orange radial gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange/5 via-transparent to-transparent"></div>
    </div>
  );
};

const Hero = () => {
  const navigate = useNavigate();

  const handleCreateDeal = () => {
    navigate('/create-deal');
  };

  const handleBrowseDeals = () => {
    navigate('/deals');
  };

  return (
    <div className="relative min-h-screen bg-black overflow-hidden">
      <ChaoticBackground />

      <div className="container relative z-10 mx-auto flex flex-col items-center px-6 pt-28 text-center md:pt-32 pb-20">
        <div className="max-w-5xl mx-auto space-y-12 animate-fade-in-scale">

          {/* Main Headline - Glitchy Degen Style */}
          <div className="space-y-6">
            <h1 className="text-7xl md:text-8xl lg:text-9xl font-bebas font-bold leading-[0.85] tracking-tight uppercase">
              Where{' '}
              <span className="text-glitch inline-block">
                Degens
              </span>
              <br />
              <span className="text-white">
                Trade
              </span>{' '}
              <span className="text-neon-outline inline-block">
                Off-Market
              </span>
            </h1>
          </div>

          {/* Subheadline */}
          <div className="max-w-2xl mx-auto">
            <p className="text-xl md:text-2xl text-off-white leading-relaxed font-teko tracking-wide">
              Secure, private, and efficient OTC trading for Solana memecoins.
              Access exclusive liquidity and competitive pricing on Degen OTC.
            </p>
          </div>

          {/* CTA Buttons - Degen Style */}
          <div className="flex flex-col items-center justify-center gap-6 pt-6 sm:flex-row">
            <Button
              onClick={handleCreateDeal}
              className="group px-12 py-6 text-xl font-bebas bg-neon-green text-black border-2 border-neon-green hover:border-gold hover:scale-110 transition-all duration-150 shadow-glow-neon uppercase tracking-wider"
            >
              <span>Create Deal</span>
              <ArrowRight className="w-6 h-6 ml-2 transition-transform duration-150 group-hover:translate-x-2" />
            </Button>

            <button
              onClick={handleBrowseDeals}
              className="group px-12 py-6 bg-black border-2 border-neon-green text-neon-green hover:bg-neon-green hover:text-black transition-all duration-150 font-bebas text-xl uppercase tracking-wider flex items-center gap-3 shadow-glow-neon"
            >
              <Search className="w-6 h-6" />
              <span>Browse Deals</span>
            </button>
          </div>

          {/* Social Media Links - Neon Style */}
          <div className="flex justify-center items-center gap-8 pt-12">
            <a
              href="https://x.com/degenotc"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-4 rounded-full bg-black border-2 border-neon-green text-neon-green hover:bg-orange hover:border-orange hover:text-black transition-all duration-150 shadow-glow-neon"
            >
              <Twitter className="w-6 h-6" />
            </a>

            <a
              href="http://t.me/degenotc"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-4 rounded-full bg-black border-2 border-neon-green text-neon-green hover:bg-orange hover:border-orange hover:text-black transition-all duration-150 shadow-glow-neon"
            >
              <Send className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
