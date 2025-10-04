import { Twitter, Send } from 'lucide-react';

const Footer = () => {
  const footerLinks = [
    {
      title: "Community",
      links: [
        { name: "Telegram", href: "http://t.me/degenotc" },
        { name: "Twitter", href: "https://x.com/degenotc" }
      ]
    }
  ];

  return (
    <footer className="bg-black border-t-2 border-neon-green/30">
      <div className="container mx-auto px-6 py-16">

        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">

          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="mb-6 flex items-center gap-3">
              <img
                src="https://ebmiuqrdzzdliupgcqsy.supabase.co/storage/v1/object/public/logos/Degen_OTC_Web.png"
                alt="Degen OTC Logo"
                className="h-12 w-auto hover:drop-shadow-[0_0_15px_hsl(var(--neon-green))] transition-all duration-150"
              />
            </div>
            <p className="text-off-white leading-relaxed mb-6 max-w-md font-teko text-lg">
              Where Degens Trade Off-Market. A peer-to-peer OTC desk for Solana memecoins. List tokens, set your price, and settle directly with buyers.
            </p>

            {/* Social Links - Neon style */}
            <div className="flex items-center gap-4">
              <a
                href="https://x.com/degenotc"
                className="w-12 h-12 rounded-full bg-black border-2 border-gold text-gold hover:bg-gold hover:text-black flex items-center justify-center transition-all duration-150 shadow-glow-gold"
                aria-label="Follow on Twitter"
              >
                <Twitter className="w-6 h-6" />
              </a>
              <a
                href="http://t.me/degenotc"
                className="w-12 h-12 rounded-full bg-black border-2 border-gold text-gold hover:bg-gold hover:text-black flex items-center justify-center transition-all duration-150 shadow-glow-gold"
                aria-label="Join Telegram"
              >
                <Send className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Footer Links */}
          {footerLinks.map((section, index) => (
            <div key={index}>
              <h4 className="font-bebas text-xl mb-4 text-neon-green uppercase tracking-wider">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      className="text-off-white hover:text-neon-green transition-colors duration-150 font-teko text-lg"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-neon-green/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-muted-foreground font-teko">
              © 2025 Degen OTC. All rights reserved.
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground font-teko">
              <a href="#" className="hover:text-neon-green transition-colors duration-150">Privacy Policy</a>
              <a href="#" className="hover:text-neon-green transition-colors duration-150">Terms of Service</a>
              <a href="#" className="hover:text-neon-green transition-colors duration-150">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
