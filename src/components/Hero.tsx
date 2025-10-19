import { ArrowRight, Search, Twitter, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';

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
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5"></div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 pt-32 pb-20">
        <div className="max-w-7xl mx-auto w-full text-center space-y-12 animate-fade-in-scale">

          {/* Main Headline */}
          <div className="space-y-6">
            <h1 className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-serif font-bold leading-tight tracking-tight">
              Where{' '}
              <span className="gradient-text-primary inline-block">
                Degens
              </span>
              <br />
              <span className="text-foreground">
                Trade
              </span>{' '}
              <span className="text-primary inline-block">
                Off-Market
              </span>
            </h1>
          </div>

          {/* Subheadline */}
          <div className="max-w-4xl mx-auto space-y-4">
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed font-serif">
              Secure, private, and efficient OTC trading for Solana memecoins.
              Access exclusive liquidity and competitive pricing on DegenMarkets.
            </p>
            <p className="text-lg text-gray-400 font-serif">
              The trusted platform for peer-to-peer token trading without slippage or front-running.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col items-center justify-center gap-6 pt-8 sm:flex-row">
            <Button
              onClick={handleCreateDeal}
              size="lg"
              className="group px-10 py-6 text-xl font-serif btn-primary tracking-wider hover-lift"
            >
              <span>Create Deal</span>
              <ArrowRight className="w-6 h-6 ml-2 transition-transform duration-300 group-hover:translate-x-2" />
            </Button>

            <button
              onClick={handleBrowseDeals}
              className="group px-10 py-6 btn-outline text-xl font-serif tracking-wider flex items-center gap-3 hover-lift"
            >
              <Search className="w-6 h-6" />
              <span>Browse Deals</span>
            </button>
          </div>

          {/* Social Media Links */}
          <div className="flex justify-center items-center gap-6 pt-12">
            <a
              href="https://x.com/degenmarkets"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-3 rounded-full bg-card border border-border text-muted-foreground hover:text-primary hover:border-primary transition-smooth hover-lift"
            >
              <Twitter className="w-5 h-5" />
            </a>

            <a
              href="http://t.me/degenmarkets"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-3 rounded-full bg-card border border-border text-muted-foreground hover:text-primary hover:border-primary transition-smooth hover-lift"
            >
              <Send className="w-5 h-5" />
            </a>
          </div>

          </div>
      </div>
    </div>
  );
};

export default Hero;
