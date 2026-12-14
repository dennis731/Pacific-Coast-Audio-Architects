import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, ShoppingBag, X } from "lucide-react";

const productsData = [
  {
    "title": "Thorens TD125 MKII Turntable w/Grace 707 Arm & Shure V15 Type III Cartridge - Serviced",
    "price": "$1,490.00",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/thorens-td125-mkii-turntable-w-grace-707-arm-shure-v15-type-iii-cartridge-serviced-499.webp?v=1708705487&width=1600",
    "productUrl": "https://skyfiaudio.com/products/thorens-td125-mkii-turntable-w-grace-707-arm-shure-v15-type-iii-cartridge-serviced"
  },
  {
    "title": "Linn Sondek LP12 Turntable (w/ Lingo Power Supply) & Ittok LVII Tonearm - Serviced",
    "price": "$2,490.00",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/linn-sondek-lp12-turntable-w-lingo-power-supply-itokk-lvii-tonearm-serviced-turntables-189.jpg?v=1780591794&width=1600",
    "productUrl": "https://skyfiaudio.com/products/linn-sondek-lp12-turntable-w-lingo-power-supply-itokk-lvii-tonearm-serviced"
  },
  {
    "title": "Technics SL-1200GR Direct Drive Turntable - W/ Ortofon 2M Blue Cartridge - Pre-Owned",
    "price": "$1,690.00",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/technics-sl-1200gr-direct-drive-turntable-w-ortofon-2m-blue-cartridge-pre-owned-turntables-676.jpg?v=1780591794&width=1600",
    "productUrl": "https://skyfiaudio.com/products/technics-sl-1200gr-direct-drive-turntable-w-ortofon-2m-blue-cartridge-pre-owned"
  },
  {
    "title": "Acoustic Signature Double X Turntable with New HANA MH - Expertly Calibrated",
    "price": "$6,990.00",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/acoustic-signature-double-x-turntable-with-new-hana-mh-perfectly-calibrated-turntables-895.jpg?v=1759442109&width=1600",
    "productUrl": "https://skyfiaudio.com/products/acoustic-signature-double-x-turntable-with-new-hana-mh-perfectly-calibrated"
  },
  {
    "title": "TEAC TN-5BB Belt Drive Turntable w/ New Ortofon 2M Blue Cartridge - Expertly Setup",
    "price": "$999.00",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/teac-tn-5bb-belt-drive-turntable-w-new-ortofon-2m-blue-cartridge-perfectly-setup-turntables-451.webp?v=1759441818&width=1600",
    "productUrl": "https://skyfiaudio.com/products/teac-tn-5bb-belt-drive-turntable-w-new-ortofon-2m-blue-cartridge-perfectly-setup"
  },
  {
    "title": "ifi Zen DAC V3 - NEW",
    "price": "$229.00",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/ifi-zen-dac-v3-new-digital-to-analog-converter-560.webp?v=1776364143&width=1600",
    "productUrl": "https://skyfiaudio.com/products/ifi-zen-dac-v3"
  },
  {
    "title": "ifi ZEN Signature Set HFM - NEW",
    "price": "$349.00",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/ifi-zen-signature-set-hfm-new-digital-to-analog-converter-956.webp?v=1776364143&width=1600",
    "productUrl": "https://skyfiaudio.com/products/ifi-zen-signature-set-hfm"
  },
  {
    "title": "Wells Audio Intuition DAC - NEW",
    "price": "$1,750.00",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/wells-audio-intuition-dac-new-digital-to-analog-converter-994.jpg?v=1739458774&width=1600",
    "productUrl": "https://skyfiaudio.com/products/wells-audio-intuition-dac"
  },
  {
    "title": "Empirical Audio Overdrive SX USB DAC / Preamp / Headphone Amp",
    "price": "$1,995.00",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/empirical-audio-overdrive-sx-usb-dac-preamp-headphone-amp-138.jpg?v=1739458786&width=1600",
    "productUrl": "https://skyfiaudio.com/products/empirical-audio-overdrive-sx-usb-dac-preamp-headphone-amp"
  },
  {
    "title": "Sonos Digital to Analog Converter - NEW",
    "price": "$449.00",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/sonos-port-digital-to-analog-converter-new-805.jpg?v=1739458785&width=1600",
    "productUrl": "https://skyfiaudio.com/products/sonos-port-digital-to-analog-converter"
  },
  {
    "title": "Bill Withers: Live at Carnegie Hall - MOFI Release (Hybrid SACD/CD) - New",
    "price": "$40.00",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/bill-withers-live-at-carnegie-hall-mofi-release-hybrid-sacd-cd-new-music-541.jpg?v=1769705825&width=1600",
    "productUrl": "https://skyfiaudio.com/products/bill-withers-live-at-carnegie-hall-hybrid-sacd-cd-new"
  },
  {
    "title": "Lou Reed: Berlin MOFI release (Vinyl) - NEW",
    "price": "$49.99",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/lou-reed-berlin-mofi-release-vinyl-new-music-587.jpg?v=1767369665&width=1600",
    "productUrl": "https://skyfiaudio.com/products/lou-reed-berlin-mofi-release-vinyl-new"
  },
  {
    "title": "The Cars: Heartbeat City - MOFI RELEASE (Vinyl) - NEW",
    "price": "$50.00",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/the-cars-heartbeat-city-mofi-release-vinyl-new-music-370.jpg?v=1768937107&width=1600",
    "productUrl": "https://skyfiaudio.com/products/the-cars-heartbeat-city-vinyl-new"
  },
  {
    "title": "Johnny Cash: At Folsom Prison - MOFI Release (Vinyl) - NEW",
    "price": "$69.90",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/johnny-cash-at-folsom-prison-mofi-release-vinyl-new-music-482.jpg?v=1770325512&width=1600",
    "productUrl": "https://skyfiaudio.com/products/johnny-cash-at-folsom-prison-mofi-release-vinyl-new"
  },
  {
    "title": "Santana: Abraxas - MOFI Release (Vinyl) NEW",
    "price": "$69.90",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/santana-abraxas-mofi-release-vinyl-new-music-361.jpg?v=1761412386&width=1600",
    "productUrl": "https://skyfiaudio.com/products/santana-abraxas-mofi-release-vinyl-new"
  },
  {
    "title": "Pro-Ject Stereo Box RS Hybrid Tube Integrated Amplifier w/Power Box RS Linear Power Supply",
    "price": "$1,490.00",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/pro-ject-stereo-box-rs-hybrid-tube-integrated-amplifier-w-power-linear-supply-688.jpg?v=1748634017&width=1600",
    "productUrl": "https://skyfiaudio.com/products/pro-ject-stereo-box-rs-hybrid-tube-integrated-amplifier-w-power-box-rs-linear-power-supply"
  },
  {
    "title": "Marantz Model Eighteen - The First Marantz Receiver! 40WPC with Phono Input",
    "price": "$1,590.00",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/marantz-model-eighteen-the-first-receiver-40wpc-with-phono-input-integrated-amplifier-154.jpg?v=1757093024&width=1600",
    "productUrl": "https://skyfiaudio.com/products/marantz-model-eighteen-the-first-marantz-receiver-40wpc-with-phono-input"
  },
  {
    "title": "Audio Refinement Complete 3 Piece Set - Integrated Amp, CD, and Tuner (YBA)",
    "price": "$1,990.00",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/audio-refinement-complete-3-piece-set-integrated-amp-cd-and-tuner-yba-amplifier-710.jpg?v=1708708344&width=1600",
    "productUrl": "https://skyfiaudio.com/products/audio-refinement-complete-3-piece-set-integrated-amp-cd-and-tuner-yba"
  },
  {
    "title": "McIntosh MA6200 Vintage Integrated Amp - Serviced",
    "price": "$5,490.00",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/mcintosh-ma6200-vintage-integrated-amp-serviced-amplifier-275.jpg?v=1780589377&width=1600",
    "productUrl": "https://skyfiaudio.com/products/mcintosh-ma6200-vintage-integrated-amp-serviced"
  },
  {
    "title": "Soulution Audio 530 Integrated Amplifier with Phono - Like New $45k MSRP - Factory Refreshed",
    "price": "$19,990.00",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/soulution-audio-530-integrated-amplifier-with-phono-like-new-45k-msrp-factory-refreshed-757.jpg?v=1731683538&width=1600",
    "productUrl": "https://skyfiaudio.com/products/solution-audio-530-integrated-amplifier-with-phono-like-new-45k-msrp-factory-refreshed"
  },
  {
    "title": "Klipsch Klipschorn 80th Anniversary Limited Edition Speakers - New Release w/Free Shipping - PRE-ORDER DEPOSIT",
    "price": "$500.00",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/klipsch-klipschorn-80th-anniversary-limited-edition-speakers-new-release-w-free-shipping-pre-order-deposit-578.webp?v=1782842946&width=1600",
    "productUrl": "https://skyfiaudio.com/products/klipsch-klipschorn-80th-anniversary-limited-edition-speakers-new-release-w-free-shipping"
  },
  {
    "title": "Symdex Audio Epsilon Speakers - Kevin Voecks Design - Rare and Restored",
    "price": "$1,110.00",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/symdex-audio-epsilon-speakers-kevin-voecks-design-rare-and-restored-812.jpg?v=1760120829&width=1600",
    "productUrl": "https://skyfiaudio.com/products/symdex-audio-epsilon-speakers-restored"
  },
  {
    "title": "Sonus faber Lumina III Floorstanding Speaker",
    "price": "$3,000.00",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/sonus-faber-lumina-iii-floorstanding-speaker-speakers-238.webp?v=1721857211&width=1600",
    "productUrl": "https://skyfiaudio.com/products/sonus-faber-lumina-iii-floorstanding-speaker"
  },
  {
    "title": "Bowers & Wilkins Matrix 801 Series II Vintage Speakers w/Free Shipping",
    "price": "$5,490.00",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/bowers-wilkins-matrix-801-series-ii-vintage-speakers-w-free-shipping-462.jpg?v=1774457714&width=1600",
    "productUrl": "https://skyfiaudio.com/products/bowers-wilkins-matrix-801-series-ii-vintage-speakers-1"
  },
  {
    "title": "Sonus Faber Amati Supreme",
    "price": "$78,000.00",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/sonus-faber-amati-supreme-speakers-821.jpg?v=1777387336&width=1600",
    "productUrl": "https://skyfiaudio.com/products/sonus-faber-amati-supreme"
  },
  {
    "title": "Pro-Ject Phono Box S3 B - Balanced MM/MC Phono Preamp - New",
    "price": "$499.00",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/pro-ject-phono-box-s3-b-balanced-mm-mc-preamp-new-preamplifier-797.webp?v=1779217026&width=1600",
    "productUrl": "https://skyfiaudio.com/products/pro-ject-phono-box-s3-b-balanced-mm-mc-phono-preamp"
  },
  {
    "title": "Pro-Ject Phono Box RS2 Balanced MM/MC Phono Preamp - New",
    "price": "$1,999.00",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/pro-ject-phono-box-rs2-balanced-mm-mc-preamp-new-preamplifier-720.jpg?v=1769616428&width=1600",
    "productUrl": "https://skyfiaudio.com/products/pro-ject-phono-box-rs2-balanced-mm-mc-phono-preamp-black-finish-new"
  },
  {
    "title": "McIntosh MP100 Phono Preamplifier (MM and MC) - NEW",
    "price": "$2,500.00",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/mcintosh-mp100-phono-preamplifier-mm-and-mc-new-277.webp?v=1765720866&width=1600",
    "productUrl": "https://skyfiaudio.com/products/mcintosh-mp100-phono-preamplifier-mm-and-mc-new"
  },
  {
    "title": "Leben RS-30EQ MM (Moving-Magnet) Phono Preamplifier - New - Pre-Order",
    "price": "$3,995.00",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/leben-rs-30eq-mm-moving-magnet-phono-preamplifier-new-pre-order-391.webp?v=1764962761&width=1600",
    "productUrl": "https://skyfiaudio.com/products/leben-rs-30eq-mm-moving-magnet-phono-preamplifier-new-pre-order"
  },
  {
    "title": "VTL TP-6.5 Series II Signature Hybrid Tube Phono Preamplifier - Complete Set with Upgrades",
    "price": "$11,990.00",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/vtl-tp-6-5-series-ii-signature-hybrid-tube-phono-preamplifier-complete-set-with-upgrades-136.jpg?v=1753470379&width=1600",
    "productUrl": "https://skyfiaudio.com/products/vtl-tp-6-5-series-ii-signature-hybrid-tube-phono-preamplifier-complete-set-with-upgrades"
  },
  {
    "title": "Ortofon Mono CG 25 DI MKII MC Cartridge - NEW",
    "price": "$1,237.99",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/ortofon-mono-cg-25-di-mkii-mc-cartridge-new-phono-388.webp?v=1756823466&width=1600",
    "productUrl": "https://skyfiaudio.com/products/ortofon-mono-cg-25-di-mkii-mc-cartridge-new"
  },
  {
    "title": "Ortofon SPU GTX E MC Cartridge - NEW",
    "price": "$1,363.99",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/ortofon-spu-gtx-e-mc-cartridge-new-phono-918.webp?v=1756826113&width=1600",
    "productUrl": "https://skyfiaudio.com/products/ortofon-spu-gtx-e"
  },
  {
    "title": "Ortofon MC Cadenza Red Phono Cartridge - NEW",
    "price": "$1,599.99",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/ortofon-mc-cadenza-red-phono-cartridge-new-378.webp?v=1755722825&width=1600",
    "productUrl": "https://skyfiaudio.com/products/ortofon-mc-cadenza-red-phono-cartridge-new"
  },
  {
    "title": "Ortofon MC Diamond Phono Cartridge - NEW",
    "price": "$10,499.99",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/ortofon-mc-diamond-phono-cartridge-new-320.webp?v=1755723785&width=1600",
    "productUrl": "https://skyfiaudio.com/products/ortofon-mc-diamond"
  },
  {
    "title": "DS Audio DS-W3 Optical Phono Cartridge System",
    "price": "$16,500.00",
    "imageUrl": "https://skyfiaudio.com/cdn/shop/files/ds-audio-w3-optical-phono-cartridge-system-815.jpg?v=1755724268&width=1600",
    "productUrl": "https://skyfiaudio.com/products/ds-audio-ds-w3-optical-phono-cartridge-system"
  }
];

function getCategory(title: string): string {
  const lowerTitle = title.toLowerCase();
  if (lowerTitle.includes("turntable")) return "Turntables & Vinyl";
  if (lowerTitle.includes("dac") || lowerTitle.includes("digital to analog")) return "DACs & Digital";
  if (lowerTitle.includes("amp") || lowerTitle.includes("receiver") || lowerTitle.includes("phono")) return "Amplifiers";
  if (lowerTitle.includes("speaker")) return "Speakers";
  if (lowerTitle.includes("cartridge")) return "Cartridges";
  return "Accessories";
}

const parsePrice = (priceStr: string) => {
  return parseFloat(priceStr.replace(/[^0-9.-]+/g,""));
};

const categorizedProducts = productsData.map(p => ({
  ...p,
  category: getCategory(p.title),
  numericPrice: parsePrice(p.price)
}));

const categories = ["All Equipment", "Turntables & Vinyl", "DACs & Digital", "Amplifiers", "Speakers", "Cartridges"];

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState("All Equipment");
  const [sortBy, setSortBy] = useState("default");
  const [selectedProduct, setSelectedProduct] = useState<typeof categorizedProducts[0] | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate data fetching
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Apply filters and sort
  const filteredProducts = activeCategory === "All Equipment" 
    ? [...categorizedProducts] 
    : categorizedProducts.filter(p => p.category === activeCategory);

  if (sortBy === "price-asc") {
    filteredProducts.sort((a, b) => a.numericPrice - b.numericPrice);
  } else if (sortBy === "price-desc") {
    filteredProducts.sort((a, b) => b.numericPrice - a.numericPrice);
  }

  return (
    <section id="shop" className="py-24 bg-stone-950 text-stone-100 border-t border-stone-800 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-stone-400 tracking-[0.2em] uppercase text-sm mb-4 font-semibold">Inventory</h2>
          <h3 className="font-serif text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
            Curated High-End Vintage Audio
          </h3>
          <p className="text-lg text-stone-400 font-light leading-relaxed max-w-2xl mx-auto">
            Explore our strictly verified collection of custom turntables, state-of-the-art digital-to-analog converters, and elite high-fidelity amplification.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar (Hick's Law: Group related choices, visually separate filters from content) */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            <div className="lg:sticky lg:top-28 space-y-6 bg-stone-900 p-6 rounded-xl border border-stone-800 shadow-xl">
              <div>
                <h2 className="text-xs font-semibold tracking-wider text-stone-400 uppercase mb-4">Categories</h2>
                <div className="space-y-1">
                  {categories.map(category => (
                    <button
                      key={category}
                      onClick={() => setActiveCategory(category)}
                      className={`w-full text-left px-4 py-2.5 text-sm rounded-lg font-medium transition-all ${
                        activeCategory === category 
                          ? 'bg-[#c5a880] text-stone-950 shadow-sm' 
                          : 'text-stone-400 hover:bg-stone-800 hover:text-stone-200'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-stone-800 pt-6">
                <label htmlFor="sort-select" className="block text-xs font-semibold tracking-wider text-stone-400 uppercase mb-3">Sort By</label>
                <select 
                  id="sort-select" 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 text-stone-200 text-sm rounded-lg px-4 py-3 focus:outline-none focus:border-[#c5a880] focus:ring-1 focus:ring-[#c5a880] transition-colors"
                >
                  <option value="default">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <section className="flex-grow">
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {isLoading ? (
                  Array.from({ length: 6 }).map((_, i) => (
                    <motion.div
                      key={`skeleton-${i}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="bg-stone-900 rounded-2xl overflow-hidden shadow-lg border border-stone-800 flex flex-col h-full animate-pulse"
                    >
                      <div className="relative aspect-square overflow-hidden bg-stone-800 flex items-center justify-center p-6 border-b border-stone-800"></div>
                      <div className="p-6 flex flex-col flex-grow">
                        <div className="h-6 bg-stone-800 rounded w-3/4 mb-3"></div>
                        <div className="h-6 bg-stone-800 rounded w-1/2 mb-3"></div>
                        
                        <div className="mt-auto pt-4 flex items-center justify-between">
                          <div className="h-8 bg-stone-800 rounded w-1/3"></div>
                          <div className="h-6 bg-stone-800 rounded w-1/4"></div>
                        </div>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  filteredProducts.map((product, index) => (
                    <motion.div
                      key={product.title}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="flex flex-col h-full"
                    >
                      {/* Fitts's Law: Make the entire card a large, easily clickable target */}
                      <button 
                        onClick={() => setSelectedProduct(product)}
                        className="bg-stone-900 rounded-2xl overflow-hidden shadow-lg border border-stone-800 flex flex-col h-full group hover:shadow-2xl hover:border-[#c5a880]/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#c5a880] text-left w-full"
                      >
                        {/* Image Container with fixed aspect ratio */}
                        <div className="relative aspect-square overflow-hidden bg-white flex items-center justify-center p-6 border-b border-stone-800">
                          <img 
                            src={product.imageUrl} 
                            alt={product.title}
                            className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500 ease-out"
                            loading="lazy"
                          />
                          <div className="absolute top-4 left-4">
                            <span className="bg-stone-900/90 backdrop-blur-md text-stone-100 text-[10px] uppercase tracking-widest font-semibold px-3 py-1.5 rounded-full shadow-sm border border-stone-700">
                              {product.category}
                            </span>
                          </div>
                        </div>

                        <div className="p-6 flex flex-col flex-grow">
                          {/* Visual Hierarchy: Clear typography separation */}
                          <h4 className="font-serif text-lg font-medium text-stone-100 mb-3 line-clamp-3 group-hover:text-[#c5a880] transition-colors leading-snug">
                            {product.title}
                          </h4>
                          
                          <div className="mt-auto pt-4 flex items-center justify-between">
                            <p className="text-xl font-mono font-bold text-white tracking-tight">
                              {product.price}
                            </p>
                            <span className="text-stone-400 group-hover:text-[#c5a880] transition-colors flex items-center text-sm font-medium tracking-wide">
                              View <ExternalLink className="w-4 h-4 ml-1.5 opacity-70 group-hover:opacity-100 transition-opacity" />
                            </span>
                          </div>
                        </div>
                      </button>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </motion.div>
            
            {!isLoading && filteredProducts.length === 0 && (
              <div className="text-center py-24 border border-dashed border-stone-800 rounded-xl mt-6">
                <p className="text-stone-400">No premium gear matching this category at the moment.</p>
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Details Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            
            {/* Modal Content */}
            <motion.div 
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="relative bg-stone-950 border border-stone-800 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col md:flex-row overflow-hidden shadow-2xl z-10"
            >
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 text-stone-400 hover:text-white bg-stone-900/80 hover:bg-stone-800 p-2 rounded-full border border-stone-700 z-20 transition backdrop-blur-sm"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Image Section */}
              <div className="w-full md:w-1/2 bg-white p-8 flex items-center justify-center border-b md:border-b-0 md:border-r border-stone-800 relative">
                <img 
                  src={selectedProduct.imageUrl} 
                  alt={selectedProduct.title} 
                  className="object-contain max-h-[35vh] md:max-h-[60vh] w-full mix-blend-multiply"
                />
              </div>
              
              {/* Details Section */}
              <div className="w-full md:w-1/2 p-6 md:p-8 lg:p-10 flex flex-col justify-between bg-stone-950 overflow-y-auto">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-[#c5a880] uppercase block mb-3">
                    {selectedProduct.category} Collection
                  </span>
                  <h2 className="text-2xl lg:text-3xl font-bold text-white tracking-tight leading-snug mb-4 font-serif">
                    {selectedProduct.title}
                  </h2>
                  <div className="text-3xl font-mono font-bold text-white mb-8 border-b border-stone-800 pb-6">
                    {selectedProduct.price}
                  </div>
                  
                  <div className="mb-8">
                    <h4 className="text-xs font-semibold tracking-wider text-stone-400 uppercase mb-3">Equipment Overview</h4>
                    <p className="text-sm text-stone-400 leading-relaxed">
                      This unit represents elite benchmark manufacturing. Thoroughly inspected, fully evaluated, and benchmark tested by professional audio technicians to guarantee original performance specifications. Ready for critical listening environments.
                    </p>
                  </div>

                  <div className="bg-stone-900 border border-stone-800 p-4 rounded-xl mb-8">
                    <div className="grid grid-cols-2 gap-y-3 text-sm">
                      <span className="text-stone-500">Condition:</span> 
                      <span className="text-stone-200 font-medium text-right">Expertly Serviced</span>
                      
                      <span className="text-stone-500">Availability:</span> 
                      <span className="text-emerald-500 font-medium text-right">In Stock</span>
                      
                      <span className="text-stone-500">Testing:</span> 
                      <span className="text-stone-200 font-medium text-right">100% Calibrated</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mt-auto pt-4">
                  <button 
                    onClick={() => setSelectedProduct(null)} 
                    className="flex-1 py-4 text-xs uppercase tracking-wider font-semibold border border-stone-700 bg-stone-900 hover:bg-stone-800 text-stone-200 rounded-xl transition"
                  >
                    Back to Shop
                  </button>
                  <a 
                    href={selectedProduct.productUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 py-4 text-xs uppercase tracking-wider font-semibold bg-[#c5a880] hover:bg-[#b39266] text-stone-950 rounded-xl text-center transition flex items-center justify-center gap-2 shadow-lg shadow-[#c5a880]/20"
                  >
                    Buy At Source
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

