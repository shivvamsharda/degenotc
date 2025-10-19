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
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-gray-800">
      <div className="container mx-auto px-8">
        <div className="flex items-center justify-between h-20 w-full max-w-7xl mx-auto">

          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="flex items-center hover-lift transition-all duration-300">
              <img
                src="https://qmlvqaadgqlumqkfjlwo.supabase.co/storage/v1/object/public/website/dmarket_logo_trans.png"
                alt="DegenMarkets Logo"
                className="h-16 w-auto"
              />
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex flex-1 items-center justify-center space-x-12">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-gray-300 hover:text-primary transition-all duration-300 font-serif font-medium text-lg relative group px-2 py-1"
              >
                {item.name}
                <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-primary group-hover:w-full transition-all duration-300 origin-center"></span>
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <WalletButton />
          </div>

        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 rounded-lg border border-gray-700 bg-gray-900/50 text-gray-300 hover:text-primary transition-all duration-300"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden py-6 border-t border-gray-800 animate-slide-in-up">
            <div className="container mx-auto px-8">
              <div className="flex flex-col space-y-4">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="text-gray-300 hover:text-primary transition-all duration-300 font-serif font-medium text-xl py-2 block text-center"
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
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
