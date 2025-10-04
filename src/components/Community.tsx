import { Twitter, Send, ExternalLink } from 'lucide-react';

const Community = () => {
  const socials = [
    {
      icon: Twitter,
      name: "Twitter",
      handle: "@degenotc",
      color: "neon-green",
      link: "https://x.com/degenotc"
    },
    {
      icon: Send,
      name: "Telegram",
      handle: "t.me/degenotc",
      color: "gold",
      link: "http://t.me/degenotc"
    }
  ];

  return (
    <section className="py-32 relative bg-black">
      {/* Chaotic background */}
      <div className="absolute inset-0 bg-gradient-to-br from-neon-green/10 via-transparent to-orange/10" />

      <div className="container mx-auto px-6 relative">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 animate-on-scroll">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bebas font-bold mb-6 uppercase tracking-tight">
            Join the <span className="gradient-text-meme">Degens</span>
          </h2>
          <p className="text-xl md:text-2xl text-off-white leading-relaxed font-teko">
            Connect with the most active memecoin trading community on Solana.
          </p>
        </div>

        {/* Social Links */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {socials.map((social, index) => {
            const Icon = social.icon;
            const bgColor = social.color === "neon-green" ? "bg-neon-green" : "bg-gold";
            return (
              <a
                key={index}
                href={social.link}
                className="bg-near-black border-2 border-neon-green p-12 text-center group cursor-pointer animate-on-scroll hover:border-neon-green-bright hover:shadow-glow-neon transition-all duration-150"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex flex-col items-center space-y-6">
                  <div className={`w-24 h-24 ${bgColor} p-6 group-hover:scale-110 transition-transform duration-150 border-2 border-black`}>
                    <Icon className="w-full h-full text-black" />
                  </div>

                  <div>
                    <h3 className="text-3xl font-bebas font-bold text-white uppercase tracking-wider">
                      {social.name}
                    </h3>
                    <p className="text-off-white mt-2 font-teko text-xl">{social.handle}</p>
                  </div>

                  <div className="flex items-center gap-2 text-lg text-neon-green group-hover:text-gold transition-colors font-teko uppercase">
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
          <div className="bg-near-black border-2 border-orange p-12 animate-on-scroll text-center">
            <h3 className="text-3xl font-bebas font-bold mb-6 gradient-text-meme uppercase">
              Most Traded Tokens
            </h3>
            <div className="text-off-white font-teko">
              <p className="text-2xl mb-2">Coming Soon</p>
              <p className="text-lg">Real trading data will appear here once the platform goes live</p>
            </div>
          </div>

          <div className="bg-near-black border-2 border-gold p-12 animate-on-scroll text-center">
            <h3 className="text-3xl font-bebas font-bold mb-6 gradient-text-primary uppercase">
              Biggest OTC Buys
            </h3>
            <div className="text-off-white font-teko">
              <p className="text-2xl mb-2">Coming Soon</p>
              <p className="text-lg">Top traders will be featured here once deals are completed</p>
            </div>
          </div>
        </div>

        {/* Footer Quote */}
        <div className="text-center animate-on-scroll">
          <blockquote className="text-3xl md:text-4xl font-bebas font-bold mb-6 uppercase tracking-wide">
            "Built on <span className="gradient-text-primary">Solana</span>.
            Fuelled by <span className="gradient-text-meme">Degens</span>.
            Powered by <span className="gradient-text-accent">you</span>."
          </blockquote>
          <p className="text-off-white font-teko text-xl">— The Degen OTC Team</p>
        </div>
      </div>
    </section>
  );
};

export default Community;
