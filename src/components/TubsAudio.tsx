import { motion } from "motion/react";
import { ExternalLink, Speaker } from "lucide-react";

export default function TubsAudio() {
  return (
    <section id="tubs-audio" className="py-24 bg-zinc-900 text-zinc-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-amber-500 uppercase tracking-[0.2em] text-xs font-semibold mb-4">
            Local Partnerships
          </p>
          <h2 className="font-serif text-3xl md:text-5xl text-zinc-100 font-medium tracking-tight mb-6">
            Tubs Audio
          </h2>
          <p className="text-lg font-light leading-relaxed">
            We are proud to support and feature Tubs Audio, a local speaker manufacturer dedicated to crafting exceptional audio experiences. Their commitment to quality and acoustic excellence expertly aligns with our vision for both commercial and domestic environments.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.a
            href="https://www.tubsaudio.com/bigfi-products"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group block bg-zinc-950 border border-zinc-800 rounded-2xl p-8 hover:border-amber-500/50 transition-colors"
          >
            <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center mb-6 group-hover:bg-amber-500/10 transition-colors">
              <Speaker className="w-6 h-6 text-zinc-400 group-hover:text-amber-500 transition-colors" />
            </div>
            <h3 className="text-xl font-medium text-zinc-100 mb-3 flex items-center justify-between">
              BigFi Products
              <ExternalLink className="w-4 h-4 text-zinc-600 group-hover:text-amber-500 transition-colors" />
            </h3>
            <p className="text-sm text-zinc-400 font-light">
              Explore their range of high-impact, large-scale audio solutions designed for immersive listening experiences.
            </p>
          </motion.a>

          <motion.a
            href="https://www.tubsaudio.com/hifi-products"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="group block bg-zinc-950 border border-zinc-800 rounded-2xl p-8 hover:border-amber-500/50 transition-colors"
          >
            <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center mb-6 group-hover:bg-amber-500/10 transition-colors">
              <Speaker className="w-6 h-6 text-zinc-400 group-hover:text-amber-500 transition-colors" />
            </div>
            <h3 className="text-xl font-medium text-zinc-100 mb-3 flex items-center justify-between">
              HiFi Products
              <ExternalLink className="w-4 h-4 text-zinc-600 group-hover:text-amber-500 transition-colors" />
            </h3>
            <p className="text-sm text-zinc-400 font-light">
              Discover their high-fidelity speaker systems crafted for nuanced, detailed, and pristine sound reproduction.
            </p>
          </motion.a>

          <motion.a
            href="https://www.tubsaudio.com/about"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="group block bg-zinc-950 border border-zinc-800 rounded-2xl p-8 hover:border-amber-500/50 transition-colors"
          >
            <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center mb-6 group-hover:bg-amber-500/10 transition-colors">
              <Speaker className="w-6 h-6 text-zinc-400 group-hover:text-amber-500 transition-colors" />
            </div>
            <h3 className="text-xl font-medium text-zinc-100 mb-3 flex items-center justify-between">
              About Tubs Audio
              <ExternalLink className="w-4 h-4 text-zinc-600 group-hover:text-amber-500 transition-colors" />
            </h3>
            <p className="text-sm text-zinc-400 font-light">
              Learn more about their story, their manufacturing process, and their dedication to audio craftsmanship.
            </p>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
