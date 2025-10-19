import { Twitter, Send } from 'lucide-react';

const Footer = () => {
  const footerLinks = [
    {
      title: "Platform",
      links: [
        { name: "Browse Deals", href: "/deals" },
        { name: "Create Deal", href: "/create-deal" },
        { name: "My Deals", href: "/my-deals" }
      ]
    },
    {
      title: "Community",
      links: [
        { name: "Telegram", href: "http://t.me/degenmarkets" },
        { name: "Twitter", href: "https://x.com/degenmarkets" }
      ]
    }
  ];

  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-6 py-16">

        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">

          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="mb-6 flex items-center gap-3">
              <img
                src="https://qmlvqaadgqlumqkfjlwo.supabase.co/storage/v1/object/public/website/dmarket_logo_trans.png"
                alt="DegenMarkets Logo"
                className="h-12 w-auto"
              />
              <span className="font-serif text-2xl text-foreground font-bold">DegenMarkets</span>
            </div>
            <p className="text-gray-300 leading-relaxed mb-6 max-w-md font-serif text-lg">
              Where Degens Trade Off-Market. A peer-to-peer OTC desk for Solana memecoins.
              List tokens, set your price, and settle directly with buyers.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              <a
                href="https://x.com/degenmarkets"
                className="w-10 h-10 rounded-full bg-secondary border border-border text-muted-foreground hover:text-primary hover:border-primary transition-smooth flex items-center justify-center hover-lift"
                aria-label="Follow on Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="http://t.me/degenmarkets"
                className="w-10 h-10 rounded-full bg-secondary border border-border text-muted-foreground hover:text-primary hover:border-primary transition-smooth flex items-center justify-center hover-lift"
                aria-label="Join Telegram"
              >
                <Send className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Footer Links */}
          {footerLinks.map((section, index) => (
            <div key={index}>
              <h4 className="font-serif text-xl mb-4 text-primary font-bold">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-primary transition-smooth font-teko text-lg"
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
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-muted-foreground font-serif">
              © 2025 DegenMarkets. All rights reserved.
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground font-serif">
              <a href="#" className="hover:text-primary transition-smooth">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-smooth">Terms of Service</a>
              <a href="#" className="hover:text-primary transition-smooth">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
