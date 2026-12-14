import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Lock, FileText, X, Copy, Check } from "lucide-react";

interface PressReleaseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PressReleaseModal({ isOpen, onClose }: PressReleaseModalProps) {
  const [password, setPassword] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "5682") {
      setIsUnlocked(true);
      setError(false);
    } else {
      setError(true);
      setPassword("");
    }
  };

  const handleClose = () => {
    setIsUnlocked(false);
    setPassword("");
    setError(false);
    setCopied(false);
    onClose();
  };

  const copyEmailHtml = async () => {
    try {
      const response = await fetch('/press-release-email.html');
      const text = await response.text();
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch (err) {
      alert('Failed to copy. You can find the file at /press-release-email.html');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 font-sans text-left">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
            onClick={handleClose}
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, type: "spring", bounce: 0.2 }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl z-10"
          >
            <div className="h-1 w-full bg-gradient-to-r from-zinc-700 via-zinc-400 to-zinc-700"></div>
            
            <button
              onClick={handleClose}
              className="absolute top-6 right-6 text-zinc-500 hover:text-zinc-300 transition-colors p-2 rounded-full hover:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-500 z-20"
              aria-label="Close modal"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="p-8 md:p-12">
              {!isUnlocked ? (
                <div className="max-w-md mx-auto text-center py-12">
                  <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Lock className="w-8 h-8 text-zinc-400" />
                  </div>
                  <h2 className="font-serif text-3xl text-zinc-100 mb-4">Partner Access</h2>
                  <p className="text-zinc-400 font-light mb-8">
                    Please enter the access code to view the press release for architects and building contractors.
                  </p>
                  
                  <form onSubmit={handleSubmit}>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Access Code"
                      className="w-full bg-zinc-900/80 border border-zinc-800 rounded-xl px-5 py-4 text-center text-zinc-100 focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 transition-all text-lg tracking-[0.5em] mb-4"
                    />
                    {error && (
                      <p className="text-red-400 text-sm mb-4">Incorrect access code.</p>
                    )}
                    <button
                      type="submit"
                      className="w-full bg-zinc-100 text-zinc-950 font-semibold py-4 rounded-xl hover:bg-white hover:scale-[1.02] transition-all tracking-wide shadow-lg focus:outline-none focus:ring-4 focus:ring-zinc-500"
                    >
                      Unlock Content
                    </button>
                  </form>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="flex items-center gap-4 mb-10 border-b border-zinc-800 pb-8">
                    <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center flex-shrink-0">
                      <FileText className="w-6 h-6 text-zinc-400" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-amber-500 font-semibold mb-1">Press Release</p>
                      <h2 className="font-serif text-2xl md:text-3xl text-zinc-100">For Architects & Building Contractors</h2>
                    </div>
                  </div>

                  <div className="prose prose-invert prose-zinc max-w-none">
                    <h3 className="text-xl font-medium text-zinc-100 mb-6">
                      Integrating Audiophile Soundscapes into Architectural Excellence
                    </h3>
                    
                    <p className="text-zinc-400 font-light leading-relaxed mb-6">
                      <strong>FOR IMMEDIATE RELEASE</strong>
                    </p>

                    <p className="text-zinc-400 font-light leading-relaxed mb-6">
                      At Pacific Coast Audio and Video Architects, we understand that true architectural excellence goes beyond visual aesthetics and structural integrity. For the modern homeowner and commercial developer, the acoustic environment is a critical component of the overall experience. We are reaching out to partner with visionary architects and building contractors who share our passion for crafting spaces that look stunning and sound extraordinary.
                    </p>

                    <h4 className="text-lg font-medium text-zinc-200 mt-8 mb-4">Why Partner With Us?</h4>
                    <p className="text-zinc-400 font-light leading-relaxed mb-6">
                      Too often, audio and video integration is an afterthought, left to general electricians or standard AV installers who lack a fundamental understanding of room acoustics, component matching, and high-fidelity sound. This results in compromised spaces where beautiful design is marred by inferior sound reproduction or visually intrusive, mismatched equipment.
                    </p>

                    <p className="text-zinc-400 font-light leading-relaxed mb-6">
                      We offer a different approach:
                    </p>
                    
                    <ul className="list-disc pl-6 text-zinc-400 font-light space-y-3 mb-8">
                      <li><strong>Early Integration:</strong> We work alongside you during the design phase to specify optimal speaker placement, acoustic treatments, and cable routing before the drywall goes up.</li>
                      <li><strong>Aesthetic Harmony:</strong> We believe technology should complement, not detract from, your design. We specialize in concealed, architecturally flush, and bespoke audio solutions that maintain the integrity of your vision.</li>
                      <li><strong>Uncompromising Quality:</strong> Backed by 40 years of experience, we engineer systems—from dedicated listening rooms to enterprise-grade Dante networks—that deliver an unparalleled auditory experience.</li>
                      <li><strong>Environmental Sensitivity:</strong> We care deeply about the spaces we help create, ensuring our installations are sustainable, reliable, and expertly tuned to the specific environmental acoustics of the build.</li>
                    </ul>

                    <h4 className="text-lg font-medium text-zinc-200 mt-8 mb-4">Domestic & Commercial Applications</h4>
                    <p className="text-zinc-400 font-light leading-relaxed mb-6">
                      Whether you are designing a luxury bespoke residence requiring a pristine two-channel analogue listening room, or a commercial hospitality venue needing multi-zone, flawless audio coverage without visual clutter, our expertise spans both domains with strict segmentation and dedicated engineering approaches for each.
                    </p>

                    <div className="flex flex-col items-center justify-center my-12 py-8 border-y border-zinc-800">
                      <p className="text-zinc-300 font-medium mb-6 text-center">Experience Our Digital Portfolio</p>
                      
                      {/* Interactive CD Link (triggers intro animation) */}
                      <a href="#play" onClick={() => window.location.reload()} className="group relative w-32 h-32 rounded-full border border-zinc-500 shadow-2xl flex items-center justify-center overflow-hidden transition-transform hover:scale-105">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_10%,_#3f3f46_12%,_#18181b_20%,_#3f3f46_22%,_#27272a_50%,_#52525b_80%,_#09090b_100%)] group-hover:animate-spin" style={{ animationDuration: '3s' }}></div>
                        <div className="w-8 h-8 bg-zinc-950 rounded-full border-2 border-zinc-500 z-10" />
                        <div className="absolute bottom-4 left-0 right-0 text-center z-10">
                          <span className="bg-amber-500 text-zinc-950 px-2 py-1 rounded text-[9px] font-bold tracking-widest">CLICK TO PLAY</span>
                        </div>
                      </a>
                    </div>

                    <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-8 mt-10">
                      <p className="text-zinc-300 font-medium mb-2">Let's build better environments together.</p>
                      <p className="text-zinc-500 text-sm font-light">
                        Contact Dennis at Pacific Coast Audio and Video Architects to discuss how we can elevate your next architectural project with master-level audio integration.
                      </p>
                      <a href="mailto:dennis@hippiecampus.co.nz" className="inline-block mt-4 text-amber-500 hover:text-amber-400 transition-colors font-medium">
                        dennis@hippiecampus.co.nz
                      </a>
                    </div>
                    
                    {/* Utility block for the site owner */}
                    <div className="mt-12 pt-8 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="text-sm">
                        <p className="text-zinc-400 font-medium mb-1">Google Apps Script Integration</p>
                        <p className="text-zinc-600 font-light">Copy the HTML-coded email template to use in your script.</p>
                      </div>
                      <button
                        onClick={copyEmailHtml}
                        className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 px-4 py-2.5 rounded-lg text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 shrink-0"
                      >
                        {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                        {copied ? "Copied to Clipboard!" : "Copy HTML Email Template"}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
