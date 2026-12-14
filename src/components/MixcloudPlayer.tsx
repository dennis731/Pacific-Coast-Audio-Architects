import { motion } from "motion/react";

export default function MixcloudPlayer() {
  return (
    <section className="py-16 bg-zinc-950 text-zinc-50 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <h2 className="font-serif text-3xl font-medium mb-4">Discover Our Selections</h2>
          <p className="text-zinc-400 font-light text-sm max-w-2xl mx-auto">
            Experience our curated analogue audio selections on Mixcloud. 
            (Add your station URL in the iframe source below)
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="rounded-xl overflow-hidden shadow-2xl bg-zinc-900 border border-zinc-800 relative z-10"
        >
          {/* 
            To add your station: 
            Replace the 'feed' parameter in the src URL with your actual Mixcloud station or show URL path.
            Example: if your station is https://www.mixcloud.com/dennis-wickstead/, the feed parameter is %2Fdennis-wickstead%2F
          */}
          <iframe 
            width="100%" 
            height="120" 
            src="https://www.mixcloud.com/widget/iframe/?hide_cover=1&light=0&feed=%2Fmixcloud%2F" 
            frameBorder="0"
            allow="autoplay"
            title="Mixcloud Player"
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
}
