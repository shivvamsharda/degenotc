import { Twitter, Send, ExternalLink } from 'lucide-react';

const Community = () => {
  const socials = [
    {
      icon: Twitter,
      name: "Twitter",
      handle: "@degenmarkets",
      link: "https://x.com/degenmarkets"
    },
    {
      icon: Send,
      name: "Telegram",
      handle: "t.me/degenmarkets",
      link: "http://t.me/degenmarkets"
    }
  ];

  return (
    <section className="py-32 relative bg-background">
      {/* Subtle background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />

      <div className="container mx-auto px-6 relative">

        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-20 animate-on-scroll">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 tracking-tight">
            Join the <span className="gradient-text-primary">Degens</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 leading-relaxed font-serif">
            Connect with the most active memecoin trading community on Solana.
          </p>
        </div>

        {/* Social Links */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {socials.map((social, index) => {
            const Icon = social.icon;
            return (
              <a
                key={index}
                href={social.link}
                className="card-elevated rounded-xl p-12 text-center group cursor-pointer animate-on-scroll hover-lift"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex flex-col items-center space-y-6">
                  <div className="w-20 h-20 bg-primary/10 p-4 group-hover:scale-110 transition-smooth rounded-xl">
                    <Icon className="w-full h-full text-primary" />
                  </div>

                  <div>
                    <h3 className="text-3xl font-serif font-bold text-foreground">
                      {social.name}
                    </h3>
                    <p className="text-gray-400 mt-2 font-serif text-xl">{social.handle}</p>
                  </div>

                  <div className="flex items-center gap-2 text-lg text-primary group-hover:text-accent transition-smooth font-serif">
                    Join Community
                    <ExternalLink className="w-5 h-5" />
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        {/* Community Stats */}
        <div className="grid lg:grid-cols-2 gap-8 mb-20">
          <div className="card-elevated rounded-xl p-12 animate-on-scroll text-center">
            <h3 className="text-3xl font-serif font-bold mb-6 gradient-text-primary">
              Most Traded Tokens
            </h3>
            <div className="text-gray-400 font-serif">
              <p className="text-2xl mb-2">Coming Soon</p>
              <p className="text-lg">Real trading data will appear here once the platform goes live</p>
            </div>
          </div>

          <div className="card-elevated rounded-xl p-12 animate-on-scroll text-center">
            <h3 className="text-3xl font-serif font-bold mb-6 gradient-text-primary">
              Biggest OTC Buys
            </h3>
            <div className="text-gray-400 font-serif">
              <p className="text-2xl mb-2">Coming Soon</p>
              <p className="text-lg">Top traders will be featured here once deals are completed</p>
            </div>
          </div>
        </div>

        {/* Footer Quote */}
        <div className="text-center animate-on-scroll">
          <blockquote className="text-3xl md:text-4xl font-serif font-bold mb-6 tracking-wide text-gray-300">
            "Built on <span className="text-primary">Solana</span>.
            <br />
            Fuelled by <span className="text-accent">Degens</span>.
            <br />
            Powered by <span className="text-warning">you</span>."
          </blockquote>
          <p className="text-gray-400 font-serif text-xl mt-4">— The DegenMarkets Team</p>
        </div>
      </div>
    </section>
  );
};

export default Community;
