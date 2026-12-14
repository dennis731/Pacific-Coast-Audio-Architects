import { motion, AnimatePresence } from "motion/react";
import { X, Lock, FileText } from "lucide-react";
import { useState } from "react";

interface StaffAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function StaffAccessModal({ isOpen, onClose }: StaffAccessModalProps) {
  const [code, setCode] = useState("");
  const [error, setError] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code === "5682") {
      setUnlocked(true);
      setError(false);
    } else {
      setError(true);
      setCode("");
    }
  };

  const handleClose = () => {
    setCode("");
    setError(false);
    setUnlocked(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 font-sans text-left">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
            onClick={handleClose}
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, type: "spring", bounce: 0.2 }}
            className="relative w-full max-w-3xl bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col"
          >
            {/* Top accent line */}
            <div className="h-1 w-full bg-gradient-to-r from-zinc-700 via-zinc-400 to-zinc-700 flex-shrink-0"></div>

            <button
              onClick={handleClose}
              className="absolute top-6 right-6 text-zinc-500 hover:text-zinc-300 transition-colors p-2 rounded-full hover:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-500 z-20"
              aria-label="Close modal"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="p-8 md:p-10 overflow-y-auto flex-grow">
              {!unlocked ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="max-w-sm mx-auto text-center py-12"
                >
                  <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-6 text-zinc-400">
                    <Lock className="w-8 h-8" />
                  </div>
                  <h2 className="font-serif text-3xl text-zinc-100 mb-3">Staff Access</h2>
                  <p className="text-zinc-400 font-light text-sm mb-8">
                    Enter the access code to view internal press releases and operational documents.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <input 
                        type="password" 
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        placeholder="Enter Code"
                        className={`w-full bg-zinc-900/80 border ${error ? 'border-red-500' : 'border-zinc-800'} rounded-xl px-5 py-4 text-center tracking-widest text-zinc-100 focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 transition-all text-lg`}
                      />
                      {error && (
                        <p className="text-red-400 text-xs mt-2 text-center">Invalid access code.</p>
                      )}
                    </div>
                    <button 
                      type="submit" 
                      className="w-full bg-zinc-100 text-zinc-950 font-semibold py-4 rounded-xl hover:bg-white hover:scale-[1.02] transition-all text-sm tracking-wide shadow-lg focus:outline-none focus:ring-4 focus:ring-zinc-500"
                    >
                      Unlock
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="flex items-center gap-4 mb-8 pb-8 border-b border-zinc-900">
                    <div className="w-12 h-12 bg-zinc-900 rounded-xl flex items-center justify-center text-zinc-400">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="font-serif text-3xl text-zinc-100">Internal Press Release</h2>
                      <p className="text-zinc-500 text-sm tracking-wider uppercase mt-1">Ref: A Fresh Way of Doing Business</p>
                    </div>
                  </div>
                  
                  <article className="prose prose-invert prose-zinc max-w-none font-light leading-relaxed">
                    <p className="text-lg text-zinc-300">
                      At Pacific Coast Audio and Video Architects, we are shifting the paradigm of how the AV industry operates. We are establishing a radically transparent service model where our time is rewarded by the true value of our design and expertise, rather than relying on concealed profit margins embedded within equipment sales.
                    </p>
                    
                    <h3 className="text-zinc-100 font-serif text-2xl mt-8 mb-4">The Procurement Choice & Warranty</h3>
                    <p>
                      Because we are advocates for the incredible value of refurbished equipment, the owner is given full autonomy. Once we finalize the design, the client can make a direct purchase themselves, or, if routed through one of our supportive distributors, the transaction remains completely transparent. It is Pacific Coast's direct obligation to ensure reliability, which is why each piece of refurbished equipment includes a one-year "send back to repairer" warranty.
                    </p>

                    <h3 className="text-zinc-100 font-serif text-2xl mt-8 mb-4">Discovery on Our Dime</h3>
                    <p>
                      Historically, the AV industry passes the cost of "discovery"—learning on the job—onto unsuspecting clients, often disguised as hardware margins. We reject this. If we encounter a challenge that requires us to learn on the job, that learning is on our dime, not the client's.
                    </p>

                    <h3 className="text-zinc-100 font-serif text-2xl mt-8 mb-4">Honest Quoting & The 75% Check-in</h3>
                    <p>
                      The standard "balloon quoting" system involves artificially inflating the price to cover potential mistakes or overruns. We prefer absolute honesty: an estimate is a best-guess based on extensive experience. The more experience we have, the better our guesses become. 
                    </p>
                    <p>
                      To execute this seamlessly, we are implementing the "75% Milestone Check-in." Instead of waiting until a budget is exhausted, we notify the client when 75% of the estimated time is used. This provides a comfortable runway to discuss the remaining 25% and evaluate whether the scope needs to pivot, completely removing any friction or surprise. No padded margins. Just pure, master-level engineering.
                    </p>
                  </article>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
