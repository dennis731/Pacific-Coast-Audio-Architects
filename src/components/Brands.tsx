import { motion } from "motion/react";

const brands = [
  {
    name: "Linn",
    year: "1973",
    description: "A Scottish company known for high-end audio systems and turntables. Pioneers in home audio technologies, they emphasise that the source is the most critical part of the system."
  },
  {
    name: "Rega Research",
    year: "1973",
    description: "A UK-based company that designs and hand-builds turntables, amplifiers, and tonearms. Winners of multiple 'Product of the Year' awards, representing the pinnacle of British craftsmanship."
  },
  {
    name: "REL Acoustics",
    year: "Est.",
    description: "A Welsh company focusing exclusively on subwoofers for music systems. They provide deep, tight, and precise bass that fundamentally anchors the analogue listening experience."
  },
  {
    name: "Ruark Acoustics",
    year: "Est.",
    description: "A British family-owned company creating premium music systems. Ruark aims to create products that enhance your home and life with fabulous sound and timeless design."
  },
  {
    name: "Acoustic Energy",
    year: "1987",
    description: "A British loudspeaker manufacturer founded in London. Known for the legendary AE1 loudspeaker, setting new audio performance standards for dynamics, power, and clarity."
  },
  {
    name: "Exposure Electronics",
    year: "Est.",
    description: "A UK-based Hi-Fi manufacturer whose design philosophy focuses on accurately reproducing music with simple, stylish systems. Known for the sheer 'rightness' of sound and agile bass."
  }
];

export default function Brands() {
  return (
    <section className="py-24 bg-zinc-950 text-zinc-50 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-medium mb-6">The Company We Keep</h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto font-light">
            We curate and represent only the most distinguished manufacturers in analogue audio history.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {brands.map((brand, index) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-zinc-900/50 p-8 rounded-2xl border border-zinc-800 hover:border-zinc-700 transition-colors"
            >
              <div className="flex items-baseline justify-between mb-4">
                <h3 className="font-serif text-2xl text-zinc-100">{brand.name}</h3>
                <span className="text-xs tracking-wider text-zinc-500 uppercase">{brand.year}</span>
              </div>
              <p className="text-zinc-400 font-light text-sm leading-relaxed">
                {brand.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
