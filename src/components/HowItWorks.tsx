import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Upload, Shield, Zap } from 'lucide-react'

const HowItWorks = () => {
  return (
    <section className="py-32 relative bg-charcoal">
      <div className="container mx-auto px-6">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 animate-on-scroll">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bebas font-bold mb-6 uppercase tracking-tight">
            How <span className="gradient-text-meme">Degen OTC</span> Works
          </h2>
          <p className="text-xl md:text-2xl text-off-white leading-relaxed font-teko">
            Three simple steps to privately exchange any Solana memecoin with zero slippage, no front-running, and full escrow protection.
          </p>
        </div>

        <div className="relative">
          <div className="relative z-10 grid grid-cols-6 gap-3">
            
            {/* Create Your Listing Card */}
            <div className="relative col-span-full flex overflow-hidden lg:col-span-2 bg-near-black border-2 border-neon-green p-8">
              <div className="relative m-auto size-fit">
                <div className="relative flex h-24 w-56 items-center">
                  <span className="mx-auto block w-fit text-7xl font-bebas text-neon-green text-shadow-glow">01</span>
                </div>
                <h2 className="mt-6 text-center text-3xl font-bebas uppercase text-white tracking-wide">Create Your Listing</h2>
              </div>
            </div>

            {/* Escrow Protection Card */}
            <div className="relative col-span-full overflow-hidden sm:col-span-3 lg:col-span-2 bg-near-black border-2 border-neon-green p-8">
              <div>
                <div className="relative mx-auto flex aspect-square size-32 rounded-full border-2 border-neon-green">
                  <div className="w-16 h-16 mx-auto my-auto bg-neon-green p-4">
                    <Shield className="w-full h-full text-black" />
                  </div>
                </div>
                <div className="relative z-10 mt-6 space-y-2 text-center">
                  <h2 className="text-xl font-bebas text-white uppercase">Escrow Protection</h2>
                  <p className="text-off-white font-teko text-lg">Once a buyer accepts, funds are locked in a smart contract. Neither party can rug — guaranteed.</p>
                </div>
              </div>
            </div>

            {/* Settle Instantly Card */}
            <div className="relative col-span-full overflow-hidden sm:col-span-3 lg:col-span-2 bg-near-black border-2 border-gold p-8">
              <div>
                <div className="relative mx-auto flex aspect-square size-32 rounded-full border-2 border-gold">
                  <div className="w-16 h-16 mx-auto my-auto bg-gold p-4">
                    <Zap className="w-full h-full text-black" />
                  </div>
                </div>
                <div className="relative z-10 mt-6 space-y-2 text-center">
                  <h2 className="text-xl font-bebas text-white uppercase">Settle Instantly</h2>
                  <p className="text-off-white font-teko text-lg">SOL is released to the seller. Tokens are released to the buyer. Private, peer-to-peer. No middlemen.</p>
                </div>
              </div>
            </div>

            {/* Bottom section with description */}
            <div className="relative col-span-full overflow-hidden lg:col-span-6 bg-near-black border-2 border-orange p-8">
              <div className="text-center space-y-6">
                <p className="text-xl text-off-white font-teko leading-relaxed">
                  Specify your SPL token, amount, and asking price in SOL. Your offer is now live for OTC buyers.
                </p>
                <Button className="px-12 py-6 text-xl font-bebas bg-neon-green text-black border-2 border-neon-green hover:border-gold hover:scale-105 transition-all duration-150 shadow-glow-neon uppercase">
                  Create Your First Listing
                </Button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
