import { motion } from "motion/react";
import { Handshake, Search, Scale, Shield } from "lucide-react";

const pillars = [
  {
    icon: Scale,
    title: "Rewarded for Expertise, Not Margins",
    description: "Our time is rewarded by the true value of our design and expertise, not by the profit we can make on a piece of equipment."
  },
  {
    icon: Search,
    title: "Transparent Discovery",
    description: "If we have to learn on the job, that's on our dime. The time we spend in 'discovery' is never passed on to the client under the disguise of product margins."
  },
  {
    icon: Handshake,
    title: "Flexible Procurement & Warranty",
    description: "We love refurbished equipment. You choose: make a direct purchase yourself, or purchase transparently through our distributors. It is Pacific Coast's obligation to ensure quality—each piece carries a one-year 'send back to repairer' warranty."
  },
  {
    icon: Shield,
    title: "Honest Quoting & 75% Check-in",
    description: "No 'balloon quoting'. We estimate based on experience and implement a '75% Milestone Check-in' to discuss the remaining scope before the budget is exhausted, removing any friction or surprise."
  }
];

export default function Difference() {
  return (
    <section className="py-24 bg-zinc-50 text-zinc-900 border-t border-zinc-200">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-zinc-500 tracking-[0.2em] uppercase text-sm mb-4 font-semibold">A Fresh Approach to Business</h2>
          <h3 className="font-serif text-4xl md:text-5xl font-medium mb-6">What Makes Us Different</h3>
          <p className="text-xl text-zinc-600 max-w-3xl mx-auto font-light leading-relaxed">
            We believe in radical transparency. In an industry where expertise is often hidden behind inflated equipment margins and padded quotes, we choose a different path.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-100 flex flex-col md:flex-row gap-6 items-start hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 bg-zinc-900 rounded-2xl flex items-center justify-center text-zinc-50 flex-shrink-0 shadow-lg">
                <pillar.icon className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif text-2xl font-medium mb-3">{pillar.title}</h4>
                <p className="text-zinc-600 font-light leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
