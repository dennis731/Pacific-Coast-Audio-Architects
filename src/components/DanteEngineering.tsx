import { motion } from "motion/react";
import { Network, SignalHigh, ShieldCheck, Zap, Disc, Film, ArrowRight, ArrowDown, Speaker, Tv } from "lucide-react";

const features = [
  {
    icon: Network,
    title: "Mission-Critical Networking",
    description: "Enterprise-grade AV-over-IP architecture ensuring ultra-low latency, phase-accurate multi-room synchronization, and robust signal integrity across your entire property."
  },
  {
    icon: SignalHigh,
    title: "High-Resolution Streaming",
    description: "Uncompressed, high-definition audio and video delivery. We route reference-quality digital signals flawlessly to any room, bypassing the limitations of standard consumer wireless systems."
  },
  {
    icon: ShieldCheck,
    title: "Certified Expertise",
    description: "Engineered by a certified Dante professional. We apply the same rigorous network standards used in commercial broadcasting and live sound to your bespoke home environment."
  },
  {
    icon: Zap,
    title: "Analogue & Digital Harmony",
    description: "We expertly bridge the gap between pure, timeless analogue tradition and modern, high-bandwidth network distribution, giving you the absolute best of both worlds."
  }
];

import VUMeter from "./VUMeter";

export default function DanteEngineering() {
  return (
    <section className="py-24 bg-zinc-950 text-zinc-50 border-t border-zinc-900 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-zinc-800 rounded-full blur-[100px] opacity-20" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-zinc-800 rounded-full blur-[100px] opacity-20" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-zinc-500 tracking-[0.2em] uppercase text-sm mb-4 font-semibold">The Modern Edge</h2>
            <h3 className="font-serif text-4xl md:text-5xl font-medium mb-8 text-zinc-100">
              Dante Audio & Video Engineering
            </h3>
            
            <p className="text-zinc-400 font-light leading-relaxed text-lg mb-6">
              While our roots are firmly planted in pure analogue tradition, we recognize that the future of multi-zone media relies on flawless digital transport.
            </p>
            <p className="text-zinc-400 font-light leading-relaxed text-lg mb-8">
              As a trained <span className="text-zinc-200 font-medium">Dante Audio Engineer</span>, Dennis brings commercial-grade, mission-critical networking expertise directly to your fingertips. Dante replaces heavy, cumbersome cabling with standard networking infrastructure, delivering massive channel counts and flawless uncompressed video (SDVoE) with zero degradation.
            </p>

            <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800">
              <p className="text-zinc-300 font-light italic">
                "We harness the power of high-definition streaming, ensuring that every piece of music and video you could possibly want is delivered flawlessly to every room in your home, right over your network."
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid sm:grid-cols-2 gap-6"
          >
            {features.map((feature, index) => (
              <div 
                key={feature.title} 
                className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 hover:border-zinc-700 transition-colors"
              >
                <div className="w-12 h-12 bg-zinc-950 rounded-full flex items-center justify-center mb-6 text-zinc-300">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h4 className="font-serif text-lg text-zinc-100 mb-3">{feature.title}</h4>
                <p className="text-zinc-500 font-light text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* New Dante AV Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-24 pt-16 border-t border-zinc-900"
        >
          <div className="text-center mb-16">
            <h3 className="font-serif text-3xl md:text-4xl font-medium mb-6 text-zinc-100">
              The Dante AV Paradigm Shift
            </h3>
            <p className="text-xl text-zinc-400 max-w-3xl mx-auto font-light leading-relaxed">
              Dante AV represents a seismic shift in how we distribute media. By transmitting mathematically lossless 4K60 video alongside ultra-low latency audio over standard IP networks, we are fundamentally changing the architecture of modern spaces.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div className="bg-zinc-900/50 p-8 rounded-2xl border border-zinc-800">
              <h4 className="font-serif text-2xl text-zinc-200 mb-4">For Commercial Environments</h4>
              <p className="text-zinc-400 font-light leading-relaxed">
                Traditional commercial systems relied on rigid, proprietary matrix switchers that were expensive to scale and complex to maintain. Dante AV introduces infinite scalability. Adding a new display or audio zone is as simple as plugging a network cable into the nearest switch. This flexibility drastically reduces installation time and future-proofs the venue against rapidly evolving technologies.
              </p>
            </div>
            
            <div className="bg-zinc-900/50 p-8 rounded-2xl border border-zinc-800">
              <h4 className="font-serif text-2xl text-zinc-200 mb-4">For Domestic Environments</h4>
              <p className="text-zinc-400 font-light leading-relaxed">
                In the home, Dante AV eliminates the notorious clutter of HDMI baluns, heavy copper runs, and distance limitations. A centralized rack can now distribute pristine 4K video and lossless audio to any room in the house using standard CAT6 cabling. It ensures that the aesthetic of your home remains untouched by technology, while delivering reference-grade performance in every corner.
              </p>
            </div>
          </div>

          {/* Dante AV Key Advantages */}
          <div className="mb-16">
            <h4 className="font-serif text-2xl text-zinc-100 mb-8 text-center">The Dante AV Advantage</h4>
            <div className="grid sm:grid-cols-3 gap-6">
              <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
                <h5 className="text-zinc-100 font-medium mb-2">Unified Routing</h5>
                <p className="text-zinc-400 text-sm font-light">Route both audio and video independently using the industry-standard Dante Controller software. No separate control layers required.</p>
              </div>
              <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
                <h5 className="text-zinc-100 font-medium mb-2">Precise Synchronization</h5>
                <p className="text-zinc-400 text-sm font-light">Achieve sub-frame latency and precise lip-sync across all endpoints. Video and audio are independently clocked and synchronized to the microsecond.</p>
              </div>
              <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
                <h5 className="text-zinc-100 font-medium mb-2">100% Interoperable</h5>
                <p className="text-zinc-400 text-sm font-light">Dante AV integrates natively with the thousands of existing Dante audio devices from hundreds of manufacturers, bridging the gap between A and V.</p>
              </div>
            </div>
          </div>

          <div className="mb-24">
            <h4 className="font-serif text-2xl text-zinc-100 mb-8 text-center">Interactive Signal Analysis</h4>
            <p className="text-zinc-400 text-center font-light mb-12 max-w-2xl mx-auto">
              Test your device's audio input. In a real Dante environment, tools like this monitor pristine, microsecond-synchronized network audio streams in real-time.
            </p>
            <VUMeter />
          </div>

          {/* Network Topology Schematic */}
          <div className="bg-zinc-900 border border-zinc-800 p-8 md:p-12 rounded-3xl relative overflow-hidden">
            <h4 className="font-serif text-xl md:text-2xl text-zinc-100 mb-12 text-center relative z-10">Dante Network Topology Schematic</h4>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 text-zinc-300 relative z-10">
              {/* Inputs */}
              <div className="flex flex-col gap-4 w-full md:w-64">
                <div className="bg-zinc-950 border border-zinc-800 p-4 rounded-xl flex items-center justify-start gap-4 shadow-lg">
                  <div className="bg-zinc-800 p-2 rounded-lg text-zinc-300"><Disc className="w-5 h-5" /></div>
                  <span className="font-medium text-sm">High-End Audio Source</span>
                </div>
                <div className="bg-zinc-950 border border-zinc-800 p-4 rounded-xl flex items-center justify-start gap-4 shadow-lg">
                  <div className="bg-zinc-800 p-2 rounded-lg text-zinc-300"><Film className="w-5 h-5" /></div>
                  <span className="font-medium text-sm">4K Video Source</span>
                </div>
              </div>

              {/* Data Flow Indicator */}
              <div className="flex flex-col items-center justify-center">
                <ArrowDown className="md:hidden w-6 h-6 text-zinc-600 my-2" />
                <ArrowRight className="hidden md:block w-6 h-6 text-zinc-600 mx-2" />
                <span className="text-[10px] tracking-widest uppercase text-zinc-500 font-mono mt-1 hidden md:block">Encode</span>
              </div>

              {/* Network Core */}
              <div className="bg-zinc-950 border-2 border-zinc-700 p-8 rounded-full flex flex-col items-center justify-center w-48 h-48 shadow-[0_0_40px_rgba(255,255,255,0.03)] flex-shrink-0 relative">
                <div className="absolute inset-0 rounded-full border border-zinc-600 animate-[spin_10s_linear_infinite] opacity-20 border-dashed"></div>
                <Network className="w-10 h-10 text-zinc-200 mb-3" />
                <span className="text-zinc-100 font-medium text-center leading-tight">Standard IP<br/>Network</span>
                <span className="text-[10px] text-zinc-500 font-mono mt-2 uppercase tracking-widest">1GbE / 10GbE</span>
              </div>

              {/* Data Flow Indicator */}
              <div className="flex flex-col items-center justify-center">
                <ArrowDown className="md:hidden w-6 h-6 text-zinc-600 my-2" />
                <ArrowRight className="hidden md:block w-6 h-6 text-zinc-600 mx-2" />
                <span className="text-[10px] tracking-widest uppercase text-zinc-500 font-mono mt-1 hidden md:block">Decode</span>
              </div>

              {/* Outputs */}
              <div className="flex flex-col gap-4 w-full md:w-64">
                <div className="bg-zinc-950 border border-zinc-800 p-4 rounded-xl flex items-center justify-start gap-4 shadow-lg">
                  <div className="bg-zinc-800 p-2 rounded-lg text-zinc-300"><Speaker className="w-5 h-5" /></div>
                  <span className="font-medium text-sm">Zone Audio</span>
                </div>
                <div className="bg-zinc-950 border border-zinc-800 p-4 rounded-xl flex items-center justify-start gap-4 shadow-lg">
                  <div className="bg-zinc-800 p-2 rounded-lg text-zinc-300"><Tv className="w-5 h-5" /></div>
                  <span className="font-medium text-sm">Zone Displays</span>
                </div>
              </div>
            </div>
            
            <div className="mt-12 text-center relative z-10">
              <p className="text-zinc-500 text-xs uppercase tracking-widest font-mono">
                Single Unified Infrastructure • Microsecond Synchronization • Infinite Scalability
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
