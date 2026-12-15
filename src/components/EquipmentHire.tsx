import { motion } from "motion/react";
import { Music, Mic, Headphones, Truck, Phone, MapPin, ShieldCheck, Cable, Wind, Zap, ClipboardCheck } from "lucide-react";

const packages = [
  {
    name: "Ceremony",
    price: "$450 NZD",
    desc: "Clean, clear sound for your ceremony — up to 150 guests.",
    features: [
      "2 × 12\" powered speakers + stands",
      "1 × wireless lapel microphone (officiant)",
      "1 × wireless handheld mic (readings)",
      "Bluetooth music playback for prelude/processional",
      "Delivery, setup & pack-down",
      "On-call support during ceremony"
    ],
    featured: false
  },
  {
    name: "Ceremony & Reception",
    price: "$950 NZD",
    desc: "The complete package — ceremony through to the last dance.",
    features: [
      "Everything in Ceremony package",
      "2 × 15\" powered speakers + subwoofer for dance floor",
      "4-channel mixer with Bluetooth & wired inputs",
      "Additional wireless handheld mic (speeches)",
      "DJ-ready connection (XLR/TRS)",
      "Full-day on-call support",
      "Delivery, setup & pack-down"
    ],
    featured: true
  },
  {
    name: "Full Production",
    price: "From $1,650 NZD",
    desc: "For larger venues and events that need an engineer on-site.",
    features: [
      "Everything in Ceremony & Reception package",
      "On-site sound engineer for the full day",
      "Additional speaker arrays for 200+ guests",
      "Stage monitoring for live performers",
      "Multi-channel mixing desk",
      "Venue walkthrough & rehearsal attendance",
      "Delivery, setup & pack-down"
    ],
    featured: false
  }
];

const systemsEngineering = [
  {
    icon: ShieldCheck,
    title: "Redundancy by Design",
    desc: "In systems engineering, single points of failure are treated as bugs, not risks. Every signal path — microphones, playback sources, amplifiers — has a tested backup ready."
  },
  {
    icon: Cable,
    title: "Signal-Flow Discipline",
    desc: "Every connection from microphone to speaker is documented and tested in sequence. When something changes on the day, we know exactly where to patch in without hunting through cables."
  },
  {
    icon: Wind,
    title: "Environmental Modelling",
    desc: "We think in inputs: wind speed, guest count, venue geometry, power stability. Speaker angles calculated for coverage, gain staged to avoid feedback, power draw balanced across circuits."
  },
  {
    icon: Zap,
    title: "Commissioning, Not Just Setup",
    desc: "Every system is commissioned — a methodical walkthrough of each input, output, and transition. Ceremony levels tested from the back row. Speech mic gain set to accommodate quiet and loud speakers."
  }
];

const inclusions = [
  { icon: Truck, title: "Delivery & Collection", desc: "We deliver to your venue, set everything up, test it, and return after to pack down. You never touch a cable unless you want to." },
  { icon: Phone, title: "On-Call Support", desc: "Every package includes phone support during your event. Something sounds off? We talk you through it — or we drive out." },
  { icon: MapPin, title: "Venue Walkthrough", desc: "Before your event, we visit the venue (or review photos/video if remote) to plan speaker positions, cable runs, and power requirements." },
  { icon: ClipboardCheck, title: "Backup Gear", desc: "We bring spare microphones, cables, and a backup Bluetooth receiver to every event. Equipment fails — your ceremony shouldn't notice." }
];

export default function EquipmentHire() {
  return (
    <section id="event-hire" className="py-24 bg-zinc-50 text-zinc-900">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-zinc-400 tracking-[0.2em] uppercase text-sm mb-4">Weddings & Events</h2>
          <h3 className="font-serif text-4xl md:text-5xl font-medium mb-6">Equipment Hire</h3>
          <p className="text-xl text-zinc-600 max-w-2xl mx-auto font-light">
            Clear, reliable sound for the moments that matter. We deliver, set up, and pack down — so you can be present.
          </p>
        </motion.div>

        {/* Intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <p className="text-zinc-600 font-light leading-relaxed text-lg">
            A wedding on the coast asks more of its sound than a city venue. Wind off the water, outdoor acoustics with no walls to contain the mix, 120 guests spread across a beachfront — every element needs to be thought through. We've done it enough times to know what works.
          </p>
          <p className="text-zinc-500 font-light mt-4">
            All packages include delivery within the Pacific Coast region, professional setup, on-call support during your event, and pack-down afterward.
          </p>
        </motion.div>

        {/* Packages */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className={`rounded-2xl p-8 border transition-shadow relative ${
                pkg.featured
                  ? "bg-zinc-900 text-zinc-50 border-zinc-900 shadow-xl scale-[1.02]"
                  : "bg-white border-zinc-200 hover:shadow-lg"
              }`}
            >
              {pkg.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-500 text-zinc-900 px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              <h4 className={`font-serif text-2xl font-medium mb-2 ${pkg.featured ? "text-zinc-50" : "text-zinc-900"}`}>{pkg.name}</h4>
              <div className={`text-3xl font-serif font-semibold mb-2 ${pkg.featured ? "text-amber-500" : "text-zinc-900"}`}>{pkg.price}</div>
              <p className={`text-sm font-light mb-6 ${pkg.featured ? "text-zinc-400" : "text-zinc-500"}`}>{pkg.desc}</p>
              <ul className="space-y-3 mb-8">
                {pkg.features.map((f) => (
                  <li key={f} className={`flex items-start gap-3 text-sm font-light ${pkg.featured ? "text-zinc-300" : "text-zinc-600"}`}>
                    <span className={`mt-1 w-1.5 h-1.5 rounded-full shrink-0 ${pkg.featured ? "bg-amber-500" : "bg-zinc-900"}`}></span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`block text-center py-3 rounded-full font-medium text-sm transition-all ${
                  pkg.featured
                    ? "bg-zinc-50 text-zinc-900 hover:bg-white hover:scale-105"
                    : "bg-zinc-900 text-zinc-50 hover:bg-zinc-800"
                }`}
              >
                Enquire Now
              </a>
            </motion.div>
          ))}
        </div>

        {/* What's Included */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h3 className="font-serif text-3xl font-medium mb-4">What's always included</h3>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {inclusions.map((item) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white p-6 rounded-xl border border-zinc-200 text-center"
            >
              <div className="w-12 h-12 bg-zinc-100 rounded-full flex items-center justify-center mx-auto mb-4 text-zinc-700">
                <item.icon className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-lg font-medium mb-2">{item.title}</h4>
              <p className="text-zinc-500 text-sm font-light leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Systems Engineering Advantage */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h3 className="font-serif text-3xl font-medium mb-2">Why a Systems Engineer Runs Your Sound</h3>
          <p className="text-zinc-500 font-light max-w-2xl mx-auto">
            Most event hire companies are AV techs — they know gear. We bring a different discipline to the table, and it changes everything about how your event sounds.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6 mb-12">
          {systemsEngineering.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl border border-zinc-200 hover:border-zinc-300 transition-colors group"
            >
              <div className="w-12 h-12 bg-zinc-100 rounded-full flex items-center justify-center mb-6 text-zinc-700 group-hover:bg-zinc-900 group-hover:text-zinc-50 transition-colors">
                <item.icon className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-xl font-medium mb-3">{item.title}</h4>
              <p className="text-zinc-600 font-light text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-amber-50 border border-amber-200 rounded-2xl p-8 text-center max-w-3xl mx-auto"
        >
          <p className="text-zinc-700 font-light leading-relaxed">
            <strong className="text-zinc-900">What this means for you:</strong> You don't need to understand any of this. That's the point. The systems thinking happens before you arrive — so on the day, you get clear, reliable sound and the confidence that comes from knowing every scenario has already been accounted for.
          </p>
        </motion.div>
      </div>
    </section>
  );
}