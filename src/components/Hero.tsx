import { motion } from "motion/react";

interface HeroProps {
  onContactClick: () => void;
}

export default function Hero({ onContactClick }: HeroProps) {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-zinc-950 text-zinc-50">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-800/20 via-zinc-950 to-zinc-950" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-zinc-400 tracking-[0.2em] uppercase text-sm mb-6"
        >
          Engineering the Ideal Soundscape
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0, backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
          transition={{ 
            opacity: { duration: 0.8, delay: 0.4 },
            y: { duration: 0.8, delay: 0.4 },
            backgroundPosition: { duration: 8, repeat: Infinity, ease: "linear" }
          }}
          style={{ backgroundSize: "200% 200%" }}
          className="font-serif text-[46px] leading-[46px] font-medium tracking-tight mb-8 bg-gradient-to-r from-amber-400 via-rose-500 to-purple-500 bg-clip-text text-transparent"
        >
          Pacific Coast Audio and Video Architects
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0, backgroundPosition: ["100% 50%", "0% 50%", "100% 50%"] }}
          transition={{ 
            opacity: { duration: 0.8, delay: 0.6 },
            y: { duration: 0.8, delay: 0.6 },
            backgroundPosition: { duration: 8, repeat: Infinity, ease: "linear" }
          }}
          style={{ backgroundSize: "200% 200%" }}
          className="text-lg md:text-2xl max-w-2xl mx-auto font-light leading-relaxed mb-10 bg-gradient-to-r from-cyan-400 via-indigo-400 to-emerald-400 bg-clip-text text-transparent"
        >
          Bringing the highest echelon of audio engineering to the Northland area, backed by 40 years of profound, hands-on experience.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <button 
            onClick={onContactClick}
            className="bg-zinc-100 text-zinc-950 px-10 py-5 rounded-full font-semibold hover:bg-white hover:scale-105 transition-all uppercase tracking-widest text-sm shadow-lg shadow-white/5 focus:outline-none focus:ring-4 focus:ring-zinc-500"
          >
            Request Consultation
          </button>
        </motion.div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2, repeat: Infinity, repeatType: "reverse" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-zinc-500 to-transparent" />
      </motion.div>
    </section>
  );
}
