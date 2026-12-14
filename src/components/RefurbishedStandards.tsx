import { motion, AnimatePresence } from "motion/react";
import { RefreshCw, Activity, ChevronRight } from "lucide-react";
import { useState } from "react";

const gradingScaleDetailed = [
  {
    score: "New",
    label: "Factory Sealed",
    desc: "Factory sealed and unopened. We offer a handful of handpicked brands new as an authorized dealer. They come complete with their full manufacturer warranty. Otherwise, this rating accompanies vintage items marked New Old Stock / NOS."
  },
  {
    score: "10/10",
    label: "Mint",
    desc: "Looks like new, likely used once (if that!). Reserved for an item that has never been used, but comes in an open box. Could have been taken out of the box and put back without fingerprints and utilizing all packing materials as it came from the factory. No visible signs of use whatsoever."
  },
  {
    score: "9/10",
    label: "Excellent",
    desc: "Flawless physical condition, gently used. We're super conservative with our ratings and rarely grant an item this status. Usually in cases of a single audiophile owner that took incredible care of their gear. On electronics, the control knobs, buttons, and electro switches will still feel like new."
  },
  {
    score: "8/10",
    label: "Very Good",
    desc: "Excellent front faceplate, one minor flaw on chassis side or top. This piece has seen some use, but still appears in overall very good to excellent condition. Electronics may have one or two minor scratches on the top or side of the chassis."
  },
  {
    score: "7/10",
    label: "Good",
    desc: "One or two minor scratches. Well Maintained. Electronics show no dents or bulges, but show a few minor scratches. Some wear on control knobs, switches, and buttons. Speakers may have loose fitting grills, or the grill cloth may have minor pulls."
  },
  {
    score: "6/10",
    label: "Fair",
    desc: "Three to four minor scratches, or one major scratch. Electronics may show one major scratch that's deep enough to show metal, or a slight dent. No major scratches on the front faceplate. Chrome and glass may show obvious pitting."
  },
  {
    score: "5/10",
    label: "Average",
    desc: "Multiple scratches, including some on the front faceplate. Visibly scratched and noticeably used. Any major scratches on the front faceplate qualify for this rating. Chrome or glass is showing some pitting."
  },
  {
    score: "4/10",
    label: "Mediocre",
    desc: "Rough physical condition, but all functions work flawlessly. This is the lowest rated score we've used for a highly sought-after vintage piece that still worked very well, but clearly had a hard life."
  },
  {
    score: "3/10",
    label: "Poor",
    desc: "Rather beat up, but all functions work. Control knobs, levers, or switches may be missing. We generally do not sell items that meet this rating."
  },
  {
    score: "2/10",
    label: "Very Poor",
    desc: "Beat up with bent control knobs, missing switches, functionality issues. We do not sell items that meet this rating."
  },
  {
    score: "1/10",
    label: "Scrapyard",
    desc: "For parts use only. Doesn't meet any of our standards for sale."
  }
];

export default function RefurbishedStandards() {
  const [activeGradeIndex, setActiveGradeIndex] = useState(1); // Default to 10/10

  return (
    <section className="py-24 bg-zinc-900 text-zinc-50 border-t border-zinc-800 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-zinc-500 tracking-[0.2em] uppercase text-sm mb-4 font-semibold">Our Standards</h2>
          <h3 className="font-serif text-4xl md:text-5xl font-medium mb-6">Equipment Restoration & Grading</h3>
          <p className="text-xl text-zinc-400 max-w-3xl mx-auto font-light leading-relaxed">
            Every pre-owned piece we offer is cosmetically restored and fully tested. If it does not meet or exceed the original manufacturer specifications, it will not be sold. No mid-fi, no gimmicks, no junk.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2"
          >
            <h4 className="font-serif text-2xl mb-6">Interactive Grading Scale</h4>
            <div className="grid md:grid-cols-5 gap-6">
              <div className="md:col-span-2 space-y-2 h-[450px] overflow-y-auto pr-2 custom-scrollbar">
                {gradingScaleDetailed.map((grade, index) => (
                  <button
                    key={grade.score}
                    onClick={() => setActiveGradeIndex(index)}
                    className={`w-full text-left px-4 py-3 rounded-xl transition-all flex items-center justify-between group ${
                      activeGradeIndex === index 
                        ? "bg-zinc-100 text-zinc-950 shadow-md" 
                        : "bg-zinc-800/50 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`font-serif text-lg ${activeGradeIndex === index ? "text-zinc-900" : "text-zinc-300"}`}>
                        {grade.score}
                      </span>
                      <span className="text-sm font-medium tracking-wide">
                        {grade.label}
                      </span>
                    </div>
                    <ChevronRight className={`w-4 h-4 transition-transform ${activeGradeIndex === index ? "translate-x-1" : "group-hover:translate-x-1 opacity-50"}`} />
                  </button>
                ))}
              </div>
              
              <div className="md:col-span-3 bg-zinc-800/30 rounded-2xl p-8 border border-zinc-700/50 relative overflow-hidden flex flex-col justify-center min-h-[300px]">
                <div className="absolute top-0 right-0 w-64 h-64 bg-zinc-700 rounded-full blur-3xl opacity-10 -mr-20 -mt-20"></div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeGradeIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="relative z-10"
                  >
                    <div className="inline-block px-3 py-1 bg-zinc-800 rounded-full text-xs uppercase tracking-widest text-zinc-300 mb-4">
                      Grade: {gradingScaleDetailed[activeGradeIndex].score}
                    </div>
                    <h5 className="font-serif text-3xl text-zinc-100 mb-4">
                      {gradingScaleDetailed[activeGradeIndex].label}
                    </h5>
                    <p className="text-zinc-300 font-light leading-relaxed text-lg">
                      {gradingScaleDetailed[activeGradeIndex].desc}
                    </p>
                    
                    {activeGradeIndex >= 8 && (
                      <div className="mt-8 pt-6 border-t border-zinc-700/50">
                        <p className="text-zinc-500 font-light text-sm italic">
                          Note: We are highly conservative with our ratings. We generally do not sell equipment below a 7/10 unless it is a highly sought-after vintage piece where historical value outweighs cosmetic flaws.
                        </p>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="bg-zinc-950/50 p-8 rounded-2xl border border-zinc-800 h-full flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-4">
                <RefreshCw className="w-6 h-6 text-zinc-400" />
                <h4 className="font-serif text-xl">Trade-In Policy</h4>
              </div>
              <p className="text-zinc-400 font-light text-sm leading-relaxed mb-8">
                We accept trade-ins of high-end equipment from mainstream manufacturers. We will always offer a fair value, keeping the transaction seamless as you upgrade your system.
              </p>

              <div className="flex items-center gap-4 mb-4">
                <Activity className="w-6 h-6 text-zinc-400" />
                <h4 className="font-serif text-xl">Lab Tested & Tuned</h4>
              </div>
              <p className="text-zinc-400 font-light text-sm leading-relaxed">
                Tested by engineers with decades of experience. We also arrange to install, calibrate, and tune the gear directly in your listening room to ensure its final resting place is acoustically flawless.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
