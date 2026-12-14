import { motion } from "motion/react";
import { ArrowDownToLine, ArrowUpToLine } from "lucide-react";

export default function Concept() {
  return (
    <section id="concept" className="py-24 bg-zinc-50 text-zinc-900">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-medium text-zinc-900 mb-6">A Point of Difference</h2>
          <p className="text-xl text-zinc-600 max-w-3xl mx-auto font-light leading-relaxed">
            In an industry obsessed with doing everything adequately, we choose to do one thing flawlessly. We believe the current market is flooded with installations that suffer from a lack of true expertise, where the final result is often limited simply by what an electrician or a general electronic service center is able to offer. <span className="font-medium text-zinc-900">We reject that compromise.</span>
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white p-10 rounded-2xl shadow-sm border border-zinc-100"
          >
            <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center text-zinc-50 mb-8">
              <ArrowUpToLine className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-3xl mb-6">The Race to the Top</h3>
            <ul className="space-y-4 text-zinc-600 leading-relaxed font-light">
              <li className="flex gap-3">
                <span className="text-zinc-900 font-medium">—</span>
                Focuses entirely on high-quality, specialised knowledge and service.
              </li>
              <li className="flex gap-3">
                <span className="text-zinc-900 font-medium">—</span>
                Emphasises absolute expertise in a specific area: analogue audio and vinyl playback.
              </li>
              <li className="flex gap-3">
                <span className="text-zinc-900 font-medium">—</span>
                Aims to provide outstanding value, uncompromising performance, and tailored solutions for discerning listeners.
              </li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-zinc-100 p-10 rounded-2xl border border-zinc-200"
          >
            <div className="w-12 h-12 bg-zinc-300 text-zinc-600 rounded-full flex items-center justify-center mb-8">
              <ArrowDownToLine className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-3xl mb-6 text-zinc-500">The Race to the Bottom</h3>
            <ul className="space-y-4 text-zinc-500 leading-relaxed font-light">
              <li className="flex gap-3">
                <span className="text-zinc-400 font-medium">—</span>
                Attempts to cater to a broad market by offering a wide range of services like home cinema, multiroom, and networking.
              </li>
              <li className="flex gap-3">
                <span className="text-zinc-400 font-medium">—</span>
                Leads to a lack of specialisation and inevitably lower quality in any specific discipline.
              </li>
              <li className="flex gap-3">
                <span className="text-zinc-400 font-medium">—</span>
                Results in a dilution of expertise, relying on generic solutions rather than focused craftsmanship.
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
