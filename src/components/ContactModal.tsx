import { motion, AnimatePresence } from "motion/react";
import { X, CheckCircle, Video, Mail, Phone } from "lucide-react";
import { useState, useEffect } from "react";
import { initAuth, googleSignIn } from "../lib/auth";
import { createMeetSpace } from "../lib/meet";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMessage?: string;
}

export default function ContactModal({ isOpen, onClose, initialMessage = "" }: ContactModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState(initialMessage);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isScheduling, setIsScheduling] = useState(false);
  const [meetLink, setMeetLink] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setMessage(initialMessage);
      setSubmitted(false);
      setMeetLink(null);
    }
  }, [isOpen, initialMessage]);

  useEffect(() => {
    const unsubscribe = initAuth(
      () => setNeedsAuth(false),
      () => setNeedsAuth(true)
    );
    return () => unsubscribe();
  }, []);

  const handleLoginAndSchedule = async () => {
    try {
      setIsLoggingIn(true);
      if (needsAuth) {
        await googleSignIn();
        setNeedsAuth(false);
      }
      
      setIsScheduling(true);
      const space = await createMeetSpace();
      setMeetLink(space.meetingUri);
      setSubmitted(true);
    } catch (err) {
      console.error('Failed to schedule meet:', err);
      alert('Failed to schedule Google Meet. Please try again or use the contact form.');
    } finally {
      setIsLoggingIn(false);
      setIsScheduling(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setSubmitted(true);
    
    // Peak-End Rule: Leave a lasting positive impression at the end of the journey
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 4000);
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
            onClick={onClose}
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, type: "spring", bounce: 0.2 }}
            className="relative w-full max-w-2xl bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden z-10 max-h-[90vh] overflow-y-auto"
          >
            {/* Top accent line */}
            <div className="h-1 w-full bg-gradient-to-r from-zinc-700 via-zinc-400 to-zinc-700"></div>

            <div className="p-8 md:p-10">
              <button
                onClick={onClose}
                className="absolute top-6 right-6 text-zinc-500 hover:text-zinc-300 transition-colors p-2 rounded-full hover:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-500"
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-20"
                >
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", bounce: 0.5, delay: 0.1 }}
                    className="flex justify-center mb-6"
                  >
                    <CheckCircle className="w-20 h-20 text-zinc-300" />
                  </motion.div>
                  <h3 className="font-serif text-4xl text-zinc-100 mb-4">Request Received</h3>
                  
                  {meetLink ? (
                    <div className="space-y-6">
                      <p className="text-zinc-400 font-light text-lg leading-relaxed max-w-md mx-auto">
                        Your Google Meet consultation has been scheduled successfully.
                      </p>
                      <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 inline-block">
                        <p className="text-zinc-300 mb-3 text-sm tracking-wider uppercase">Meeting Link</p>
                        <a 
                          href={meetLink} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-amber-500 hover:text-amber-400 font-medium text-lg underline underline-offset-4"
                        >
                          {meetLink}
                        </a>
                      </div>
                    </div>
                  ) : (
                    <p className="text-zinc-400 font-light text-lg leading-relaxed max-w-md mx-auto">
                      Thank you for reaching out. Dennis will review your details and contact you shortly to begin discussing your analogue audio journey.
                    </p>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <h2 className="font-serif text-4xl text-zinc-100 mb-3">Get in Touch</h2>
                  <p className="text-zinc-400 font-light text-base mb-8 max-w-lg">
                    Begin your journey to pure analogue audio reproduction. Let us know how we can assist you, or instantly schedule a video consultation.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    <div className="md:col-span-2 bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 flex items-center gap-4">
                      <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center flex-shrink-0">
                        <Mail className="w-5 h-5 text-amber-500" />
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-wider text-zinc-500 mb-1">Direct Email</p>
                        <a href="mailto:dennis@hippiecampus.co.nz" className="text-zinc-200 hover:text-amber-500 transition-colors font-medium">dennis@hippiecampus.co.nz</a>
                      </div>
                    </div>
                    <div className="md:col-span-1 bg-zinc-900/50 border border-zinc-800 rounded-xl p-5 flex flex-col justify-center items-center gap-3">
                      <button
                        type="button"
                        onClick={handleLoginAndSchedule}
                        disabled={isLoggingIn || isScheduling}
                        className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors disabled:opacity-50 text-sm"
                      >
                        <Video className="w-4 h-4" />
                        {isScheduling ? 'Scheduling...' : 'Instant Meet Setup'}
                      </button>
                    </div>
                  </div>

                  <div className="relative flex items-center mb-10">
                    <div className="flex-grow border-t border-zinc-800"></div>
                    <span className="flex-shrink-0 mx-4 text-zinc-500 text-sm uppercase tracking-widest">Or Send a Message</span>
                    <div className="flex-grow border-t border-zinc-800"></div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Fitts's Law: Large input fields with padding */}
                      <div>
                        <label htmlFor="name" className="block text-xs uppercase tracking-wider text-zinc-400 mb-2 font-medium">Name</label>
                        <input 
                          required 
                          type="text" 
                          id="name" 
                          className="w-full bg-zinc-900/80 border border-zinc-800 rounded-xl px-5 py-4 text-zinc-100 focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 transition-all text-base" 
                          placeholder="Jane Doe"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-xs uppercase tracking-wider text-zinc-400 mb-2 font-medium">Email Address</label>
                        <input 
                          required 
                          type="email" 
                          id="email" 
                          className="w-full bg-zinc-900/80 border border-zinc-800 rounded-xl px-5 py-4 text-zinc-100 focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 transition-all text-base" 
                          placeholder="jane@example.com"
                        />
                      </div>
                    </div>

                    {/* Hick's Law: Clear options */}
                    <div>
                      <label htmlFor="service" className="block text-xs uppercase tracking-wider text-zinc-400 mb-2 font-medium">Area of Interest</label>
                      <div className="relative">
                        <select 
                          id="service" 
                          className="w-full bg-zinc-900/80 border border-zinc-800 rounded-xl px-5 py-4 text-zinc-100 focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 transition-all appearance-none text-base cursor-pointer"
                        >
                          <option>Analogue Audio Consulting</option>
                          <option>Turntable Optimisation</option>
                          <option>Component Matching</option>
                          <option>Custom System Design</option>
                          <option>General Enquiry</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-5 text-zinc-400">
                          <svg className="fill-current h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                        </div>
                      </div>
                    </div>

                    {/* Postel's Law: Be liberal in what you accept (optional field) */}
                    <div>
                      <div className="flex justify-between items-baseline mb-2">
                        <label htmlFor="message" className="block text-xs uppercase tracking-wider text-zinc-400 font-medium">Additional Details</label>
                        <span className="text-xs text-zinc-600 italic">Optional</span>
                      </div>
                      <textarea 
                        id="message" 
                        rows={4} 
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us a bit about your current system or what you're looking to achieve..."
                        className="w-full bg-zinc-900/80 border border-zinc-800 rounded-xl px-5 py-4 text-zinc-100 focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 transition-all resize-none placeholder:text-zinc-700 text-base"
                      ></textarea>
                    </div>

                    {/* Von Restorff Effect & Fitts's Law: Distinct, large submit button */}
                    <button 
                      type="submit" 
                      className="w-full bg-zinc-100 text-zinc-950 font-semibold py-4 rounded-xl hover:bg-white hover:scale-[1.02] transition-all mt-4 text-base tracking-wide shadow-lg focus:outline-none focus:ring-4 focus:ring-zinc-500"
                    >
                      Submit Message
                    </button>
                  </form>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

