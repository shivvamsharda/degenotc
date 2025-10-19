import { Shield, Eye, Coins, Scale } from 'lucide-react';

const WhyDegenMarkets = () => {
  const features = [{
    icon: Shield,
    title: "Escrow-Backed Trust",
    description: "Every deal is protected by a secure smart contract. Tokens and SOL are only exchanged when both sides commit.",
    iconBg: "bg-primary/10",
    iconColor: "text-primary"
  }, {
    icon: Eye,
    title: "Private Peer-to-Peer Listings",
    description: "No public order books. No frontrunning. Just direct negotiations between holders and buyers.",
    iconBg: "bg-accent/10",
    iconColor: "text-accent"
  }, {
    icon: Coins,
    title: "Memecoin-Centric Infrastructure",
    description: "Purpose-built for the memecoin meta. Any SPL token. Any deal size. No gatekeeping.",
    iconBg: "bg-warning/10",
    iconColor: "text-warning"
  }, {
    icon: Scale,
    title: "Fully Controlled Terms",
    description: "Set your price, your quantity, and your conditions. No slippage, no bots, no automated match engines.",
    iconBg: "bg-success/10",
    iconColor: "text-success"
  }];

  return (
    <section className="py-32 relative bg-secondary/20">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />

      <div className="container mx-auto px-6 relative">

        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-20 animate-on-scroll">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 tracking-tight">
            Why Serious <span className="gradient-text-primary">Degens</span> Use DegenMarkets
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 leading-relaxed font-serif">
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
                className="group animate-on-scroll card-elevated rounded-xl p-8 text-center h-full"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Icon */}
                <div className={`w-20 h-20 mx-auto mb-6 ${feature.iconBg} rounded-xl p-4 transition-smooth group-hover:scale-110`}>
                  <Icon className={`w-full h-full ${feature.iconColor}`} />
                </div>

                {/* Title */}
                <h3 className="text-2xl md:text-3xl font-serif font-bold mb-4 text-foreground">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 leading-relaxed font-serif text-lg">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Additional Trust Indicators */}
        <div className="mt-24 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-card border border-border rounded-full shadow-soft">
            <Shield className="w-5 h-5 text-success" />
            <span className="font-serif text-lg text-foreground">Audited & Secure</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyDegenMarkets;
