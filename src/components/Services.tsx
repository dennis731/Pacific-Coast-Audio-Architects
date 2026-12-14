import { motion } from "motion/react";
import { Building2, Home, Radio, Presentation, Server, Mic2, Activity, Disc3, MonitorPlay, Cable, Sliders, AudioLines } from "lucide-react";

const commercialServices = [
  {
    icon: Radio,
    title: "Broadcast & Media Stream Architecture",
    description: "Design, engineering, and deployment of professional broadcast studios, podcast networks, corporate live-streaming rooms, and master control signal routing."
  },
  {
    icon: Presentation,
    title: "Commercial Acoustic Architecture & Isolation",
    description: "Precision sound engineering for corporate boardrooms, performance venues, educational lecture halls, and hospitality environments to ensure flawless speech intelligibility."
  },
  {
    icon: Server,
    title: "Enterprise Signal Distribution",
    description: "Custom design of high-bandwidth, ultra-low-latency audio and video networks (AV-over-IP/SDVoE) for corporate headquarters and multi-zone commercial properties."
  },
  {
    icon: Mic2,
    title: "Production Facility Design",
    description: "Engineering bespoke environments for recording studios, post-production audio houses, and voice-over booths, from structural acoustics to hardware integration."
  },
  {
    icon: Activity,
    title: "Corporate System Audits & Optimization",
    description: "Advanced diagnostics, acoustic calibration, and hardware optimization for existing commercial spaces experiencing signal failure or poor room acoustics."
  }
];

const domesticServices = [
  {
    icon: Disc3,
    title: "Reference-Grade Analog Audio Consulting",
    description: "Premium design, component matching, and calibration for high-end turntable and vinyl listening environments, drawing on specialized acoustic principles."
  },
  {
    icon: MonitorPlay,
    title: "Bespoke Home Cinema Engineering",
    description: "Room-mode analysis, acoustic treatment mapping, and engineering of dedicated private cinemas featuring immersive audio layouts (Dolby Atmos, DTS:X)."
  },
  {
    icon: Cable,
    title: "Whole-Home High-Fidelity Infrastructure",
    description: "Designing robust, clean-power, and interference-free cabling networks for multi-room high-resolution audio and uncompressed video distribution."
  },
  {
    icon: Sliders,
    title: "Precision Acoustic Calibration",
    description: "Advanced digital and physical tuning of existing home listening environments to correct room reflections, phase cancellation, and standing waves."
  },
  {
    icon: AudioLines,
    title: "Legacy System Upgrades & Integration",
    description: "Engineering bridges between timeless analog hi-fi gear and modern high-resolution digital playback systems without compromising acoustic integrity."
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-zinc-50 text-zinc-900">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-medium mb-6">Our Engineering Services</h2>
          <p className="text-xl text-zinc-600 max-w-2xl mx-auto font-light">
            A comprehensive suite of premium services, engineered for flawlession and strictly segmented across commercial and domestic environments.
          </p>
        </motion.div>

        <div className="mb-24">
          <div className="flex items-center justify-center gap-4 mb-10">
            <Home className="w-8 h-8 text-zinc-400" />
            <h3 className="font-serif text-3xl font-medium">Domestic Engineering</h3>
          </div>
          <p className="text-center text-zinc-500 font-light mb-12 max-w-2xl mx-auto">Focusing on high-fidelity performance, bespoke aesthetics, and reference-grade quality.</p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {domesticServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-zinc-100 p-8 rounded-2xl border border-zinc-200 hover:border-zinc-300 transition-colors group"
              >
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-6 text-zinc-700 group-hover:bg-zinc-900 group-hover:text-zinc-50 transition-colors shadow-sm">
                  <service.icon className="w-6 h-6" />
                </div>
                <h4 className="font-serif text-xl font-medium mb-4">{service.title}</h4>
                <p className="text-zinc-600 font-light text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mb-20">
          <div className="flex items-center justify-center gap-4 mb-10">
            <Building2 className="w-8 h-8 text-zinc-400" />
            <h3 className="font-serif text-3xl font-medium">Commercial Engineering</h3>
          </div>
          <p className="text-center text-zinc-500 font-light mb-12 max-w-2xl mx-auto">Focusing on high-availability, precision signal routing, and flawless performance.</p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {commercialServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-100 hover:shadow-md transition-shadow group"
              >
                <div className="w-12 h-12 bg-zinc-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-zinc-900 group-hover:text-zinc-50 transition-colors">
                  <service.icon className="w-6 h-6" />
                </div>
                <h4 className="font-serif text-xl font-medium mb-4">{service.title}</h4>
                <p className="text-zinc-600 font-light text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Reconnecting & Refurbished Section */}
        <div className="grid lg:grid-cols-2 gap-12 mt-12 bg-zinc-900 text-zinc-50 rounded-3xl p-10 md:p-16 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-zinc-800 rounded-full blur-3xl opacity-30 -mr-20 -mt-20"></div>
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
          >
            <h3 className="font-serif text-3xl mb-6">Uncompromising Value:<br/>Premium Refurbished Equipment</h3>
            <p className="text-zinc-300 font-light leading-relaxed mb-4 text-sm md:text-base">
              As part of our commitment to the "Race to the Top," we proudly offer the supply of fully refurbished, high-end equipment. There is a distinct difference between average gear and high-quality audio equipment.
            </p>
            <p className="text-zinc-300 font-light leading-relaxed text-sm md:text-base">
              By sourcing premium refurbished components from all over the world, we provide our clients with access to superior sound. These high-quality units are built to last longer, have readily available service parts, and allow discerning listeners to experience true high-fidelity audio at an exceptional value. Every refurbished piece is meticulously checked and completely guaranteed prior to installation. It is Pacific Coast's obligation to ensure your peace of mind, which is why each piece of equipment comes with a comprehensive one-year "send back to repairer" warranty.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative z-10"
          >
            <h3 className="font-serif text-3xl mb-6">Reconnecting with the Music</h3>
            <p className="text-zinc-300 font-light leading-relaxed mb-4 text-sm md:text-base">
              At the end of the day, our goal is simple: to ignite your interest and reconnect you with the love of discovering and listening to music.
            </p>
            <p className="text-zinc-300 font-light leading-relaxed text-sm md:text-base">
              While our roots are firmly planted in pure analogue tradition, we seamlessly bridge the gap into the modern era. As a trained Dante audio engineer, Dennis brings mission-critical networking expertise to your fingertips. We harness the power of high-definition, high-resolution streaming, ensuring that every piece of music you could possibly want is delivered flawlessly to every room in your home, right over your network.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
