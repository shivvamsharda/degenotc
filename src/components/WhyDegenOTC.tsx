import { Shield, Eye, Coins, Scale } from 'lucide-react';

const WhyDegenOTC = () => {
  const features = [{
    icon: Shield,
    title: "Escrow-Backed Trust",
    description: "Every deal is protected by a secure smart contract. Tokens and SOL are only exchanged when both sides commit.",
    bgColor: "bg-neon-green",
    textColor: "text-black"
  }, {
    icon: Eye,
    title: "Private Peer-to-Peer Listings",
    description: "No public order books. No frontrunning. Just direct negotiations between holders and buyers.",
    bgColor: "bg-orange",
    textColor: "text-black"
  }, {
    icon: Coins,
    title: "Memecoin-Centric Infrastructure",
    description: "Purpose-built for the memecoin meta. Any SPL token. Any deal size. No gatekeeping.",
    bgColor: "bg-gold",
    textColor: "text-black"
  }, {
    icon: Scale,
    title: "Fully Controlled Terms",
    description: "Set your price, your quantity, and your conditions. No slippage, no bots, no automated match engines.",
    bgColor: "bg-white",
    textColor: "text-black"
  }];

  return (
    <section className="py-32 relative bg-black">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-neon-green/5 via-transparent to-orange/5" />

      <div className="container mx-auto px-6 relative">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 animate-on-scroll">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bebas font-bold mb-6 uppercase tracking-tight">
            Why Serious <span className="gradient-text-meme">Degens</span> Use Degen OTC
          </h2>
          <p className="text-xl md:text-2xl text-off-white leading-relaxed font-teko">
            The go-to OTC desk for private, direct Solana memecoin deals — no noise, no middlemen, just clean peer-to-peer execution.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="relative group animate-on-scroll distressed-texture"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Feature Card */}
                <div className="bg-near-black border-2 border-neon-green p-8 text-center h-full hover:border-neon-green-bright hover:shadow-glow-neon transition-all duration-150">

                  {/* Icon with solid color backgrounds */}
                  <div className={`w-20 h-20 mx-auto mb-6 ${feature.bgColor} p-4 border-2 border-black`}>
                    <Icon className={`w-full h-full ${feature.textColor}`} />
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl md:text-3xl font-bebas font-bold mb-4 text-white uppercase tracking-wide">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-off-white leading-relaxed font-teko text-lg">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyDegenOTC;
