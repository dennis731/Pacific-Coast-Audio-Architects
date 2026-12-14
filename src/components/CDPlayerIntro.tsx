import { motion } from "motion/react";
import { useState, useEffect } from "react";

export default function CDPlayerIntro({ onComplete }: { onComplete: () => void }) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    // Prevent scrolling while intro plays
    document.body.style.overflow = 'hidden';
    
    // Sequence the animation stages
    const t1 = setTimeout(() => setStage(1), 500);  // Slide CD into slot
    const t2 = setTimeout(() => setStage(2), 2500); // Reading -> Playing
    const t3 = setTimeout(() => {
      setStage(3); // Fade out the intro overlay
      setTimeout(() => {
        document.body.style.overflow = '';
        // Remove the #play hash so it doesn't trigger again on refresh
        if (window.location.hash.includes('play')) {
            window.history.replaceState(null, '', window.location.pathname);
        }
        onComplete();
      }, 1000); 
    }, 4500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      document.body.style.overflow = '';
    };
  }, [onComplete]);

  return (
    <motion.div 
      className="fixed inset-0 z-[100] bg-zinc-950 flex flex-col items-center justify-center"
      initial={{ opacity: 1 }}
      animate={{ opacity: stage === 3 ? 0 : 1 }}
      transition={{ duration: 1 }}
    >
      <div className="relative w-full max-w-lg h-80 flex flex-col items-center justify-center" style={{ perspective: '1000px' }}>
        
        {/* CD Player Front Panel */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-28 bg-gradient-to-b from-zinc-800 to-zinc-950 border-t border-zinc-700 rounded-lg shadow-2xl z-30 flex flex-col items-center pt-6">
            {/* The slot opening */}
            <div className="w-64 h-1.5 bg-black rounded-full shadow-inner relative overflow-hidden">
               <div className="absolute inset-0 shadow-[inset_0_2px_4px_rgba(255,255,255,0.2)]"></div>
            </div>

            {/* Player Display */}
            <motion.div 
              className="mt-6 w-56 h-10 bg-black border border-zinc-800 rounded flex items-center justify-center shadow-[inset_0_0_10px_rgba(0,0,0,1)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: stage >= 1 ? 1 : 0 }}
              transition={{ delay: 1.5 }}
            >
                <span className="font-mono text-amber-500 text-sm tracking-widest font-bold drop-shadow-[0_0_5px_rgba(245,158,11,0.8)]">
                    {stage === 0 ? "" : stage === 1 ? "READING DISC..." : "► PORTFOLIO"}
                </span>
            </motion.div>
        </div>

        {/* The CD Disc */}
        <motion.div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-56 h-56 rounded-full border border-zinc-500 bg-[radial-gradient(circle_at_center,_transparent_10%,_#3f3f46_12%,_#18181b_20%,_#3f3f46_22%,_#27272a_50%,_#52525b_80%,_#09090b_100%)] shadow-2xl flex items-center justify-center transform-gpu"
          initial={{ y: 200, rotateX: 55, scale: 1, rotateZ: 0 }}
          animate={{ 
            y: stage >= 1 ? -22 : 200, // Slides up into the slot (-22px is the slot position relative to center)
            rotateX: stage >= 1 ? 90 : 55, // Tilts flat to 90 degrees to disappear into the slot
            scale: stage >= 1 ? 0.7 : 1,
            rotateZ: 360
          }}
          transition={{ 
            y: { duration: 1.5, ease: [0.34, 1.15, 0.64, 1], delay: 0.5 }, // Custom spring-like easing
            rotateX: { duration: 1.5, ease: "easeInOut", delay: 0.5 },
            scale: { duration: 1.5, ease: "easeInOut", delay: 0.5 },
            rotateZ: { duration: 2, ease: "linear", repeat: Infinity } // Keeps spinning
          }}
        >
          {/* CD Hole */}
          <div className="w-10 h-10 bg-black rounded-full border-2 border-zinc-400 opacity-80" />
          {/* Highlight for shine */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent rounded-full" />
        </motion.div>

      </div>
    </motion.div>
  )
}
