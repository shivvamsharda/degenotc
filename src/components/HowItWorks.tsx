import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Upload, Shield, Zap } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const HowItWorks = () => {
  const navigate = useNavigate();

  const handleCreateListing = () => {
    navigate('/create-deal');
  };

  return (
    <section className="py-32 relative bg-background">
      <div className="container mx-auto px-6">

        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-20 animate-on-scroll">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 tracking-tight">
            How <span className="gradient-text-primary">DegenMarkets</span> Works
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 leading-relaxed font-serif">
            Three simple steps to privately exchange any Solana memecoin with zero slippage, no front-running, and full escrow protection.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {/* Step 1 */}
          <div className="animate-on-scroll card-elevated rounded-xl p-8 text-center h-full">
            <div className="text-6xl font-serif text-primary mb-4 font-bold">01</div>
            <div className="w-20 h-20 mx-auto mb-6 bg-primary/10 rounded-xl p-4">
              <Upload className="w-full h-full text-primary" />
            </div>
            <h3 className="text-2xl font-serif font-bold mb-4 text-foreground">Create Listing</h3>
            <p className="text-gray-400 leading-relaxed font-serif text-lg">
              Specify your SPL token, amount, and asking price in SOL. Your offer is now live for OTC buyers.
            </p>
          </div>

          {/* Step 2 */}
          <div className="animate-on-scroll card-elevated rounded-xl p-8 text-center h-full" style={{ animationDelay: '150ms' }}>
            <div className="text-6xl font-serif text-accent mb-4 font-bold">02</div>
            <div className="w-20 h-20 mx-auto mb-6 bg-accent/10 rounded-xl p-4">
              <Shield className="w-full h-full text-accent" />
            </div>
            <h3 className="text-2xl font-serif font-bold mb-4 text-foreground">Escrow Protection</h3>
            <p className="text-gray-400 leading-relaxed font-serif text-lg">
              Once a buyer accepts, funds are locked in a smart contract. Neither party can rug — guaranteed.
            </p>
          </div>

          {/* Step 3 */}
          <div className="animate-on-scroll card-elevated rounded-xl p-8 text-center h-full" style={{ animationDelay: '300ms' }}>
            <div className="text-6xl font-serif text-warning mb-4 font-bold">03</div>
            <div className="w-20 h-20 mx-auto mb-6 bg-warning/10 rounded-xl p-4">
              <Zap className="w-full h-full text-warning" />
            </div>
            <h3 className="text-2xl font-serif font-bold mb-4 text-foreground">Settle Instantly</h3>
            <p className="text-gray-400 leading-relaxed font-serif text-lg">
              SOL is released to the seller. Tokens are released to the buyer. Private, peer-to-peer. No middlemen.
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center animate-on-scroll">
          <div className="card-elevated rounded-xl p-12 max-w-3xl mx-auto">
            <h3 className="text-3xl font-serif font-bold mb-4 text-foreground">
              Ready to Start Trading?
            </h3>
            <p className="text-xl text-gray-400 mb-8 font-serif">
              Join thousands of degens trading memecoins privately and securely.
            </p>
            <Button
              onClick={handleCreateListing}
              size="lg"
              className="px-12 py-6 text-xl font-serif btn-primary tracking-wider"
            >
              Create Your First Listing
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
