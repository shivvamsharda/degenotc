import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { WalletButton } from './WalletButton';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Browse Deals', href: '/deals' },
    { name: 'Create Deal', href: '/create-deal' },
    { name: 'My Deals', href: '/my-deals' },
    { name: 'About', href: '#about' }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-neon-green/20 distressed-texture">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">

          {/* Logo with neon glow */}
          <div className="flex items-center">
            <a href="/" className="flex items-center space-x-3 group">
              <img
                src="https://ebmiuqrdzzdliupgcqsy.supabase.co/storage/v1/object/public/logos/Degen_OTC_Web.png"
                alt="Degen OTC Logo"
                className="h-14 w-auto transition-all duration-150 group-hover:drop-shadow-[0_0_15px_hsl(var(--neon-green))]"
              />
            </a>
          </div>

          {/* Desktop Navigation - Neon style */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-off-white hover:text-neon-green transition-all duration-150 font-teko font-medium text-lg tracking-wide uppercase relative group"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-neon-green group-hover:w-full transition-all duration-150 shadow-glow-neon"></span>
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <WalletButton />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg border-2 border-neon-green text-neon-green hover:bg-neon-green hover:text-black transition-all duration-150"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden py-6 border-t border-neon-green/30">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-off-white hover:text-neon-green transition-all duration-150 font-teko font-medium text-xl py-2 uppercase"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <div className="mt-4">
                <WalletButton />
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
