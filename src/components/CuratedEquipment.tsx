import { motion, AnimatePresence } from "motion/react";
import { Calculator, Globe, Plane, ShieldCheck, Disc, Package, Info } from "lucide-react";
import { useState, useEffect } from "react";

import turntableModern from '../assets/images/turntable_modern_1783391109462.jpg';
import turntableClassic from '../assets/images/turntable_classic_1783391129130.jpg';
import turntableHeavyweight from '../assets/images/turntable_heavyweight_1783391145090.jpg';
import turntablePrecision from '../assets/images/turntable_precision_1783391160795.jpg';

const turntables = [
  { id: "1", brand: "Pro-Ject", model: "Debut Carbon EVO", condition: "New", priceUSD: 599, weightKg: 5.6, desc: "A masterful entry into true high-fidelity analogue audio. Exceptional value with carbon tonearm.", image: turntableModern },
  { id: "2", brand: "Rega", model: "Planar 3", condition: "9/10 - Excellent", priceUSD: 1125, weightKg: 6.0, desc: "An iconic turntable that has been class-leading for decades. Features the legendary RB330 tonearm.", image: turntableClassic },
  { id: "3", brand: "Clearaudio", model: "Concept", condition: "New", priceUSD: 2000, weightKg: 7.5, desc: "German engineering at its finest. Plug-and-play excellence with a friction-free magnetic bearing tonearm.", image: turntablePrecision },
  { id: "4", brand: "VPI", model: "Prime Scout", condition: "8/10 - Very Good", priceUSD: 3300, weightKg: 14.5, desc: "American-made heavyweight with an incredibly engaging sound and a massive machined aluminum platter.", sold: true, image: turntableHeavyweight },
  { id: "5", brand: "Technics", model: "SL-1200G", condition: "10/10 - Mint", priceUSD: 4299, weightKg: 18.0, desc: "The ultimate execution of direct-drive technology. Coreless motor eliminates cogging entirely.", image: turntableModern },
  { id: "6", brand: "Linn", model: "Sondek LP12", condition: "7/10 - Good", priceUSD: 5500, weightKg: 10.0, desc: "The legendary Scottish suspended sub-chassis turntable. A classic that redefined analogue playback.", sold: true, image: turntableClassic },
  { id: "7", brand: "McIntosh", model: "MT5", condition: "9/10 - Excellent", priceUSD: 7500, weightKg: 14.3, desc: "Visually stunning with the classic green glow, paired with serious acoustic chops and a magnetically suspended platter.", image: turntablePrecision },
  { id: "8", brand: "SME", model: "Model 12A", condition: "10/10 - Mint", priceUSD: 12500, weightKg: 25.0, desc: "Precision engineering from the masters of aerospace manufacturing. Unyielding mass and ultimate neutrality.", image: turntableHeavyweight },
  { id: "9", brand: "TechDAS", model: "Air Force V", condition: "9/10 - Excellent", priceUSD: 19500, weightKg: 26.0, desc: "Features an air-bearing platter and vacuum hold-down for absolute vinyl flatness and vibration isolation.", image: turntablePrecision },
  { id: "10", brand: "Kronos", model: "Pro", condition: "9/10 - Excellent", priceUSD: 45000, weightKg: 40.0, desc: "Dual counter-rotating platters to eliminate torsional forces. The absolute pinnacle of modern analogue playback.", image: turntableHeavyweight }
];

// Simulated Live Rates (In a real app, these would be fetched from an API)
const EXCHANGE_RATES: Record<string, number> = {
  NZD: 1.65,
  USD: 1.00,
  GBP: 0.79,
};
const CURRENCIES = ["NZD", "USD", "GBP"];

const GST_RATE = 0.15; // 15% NZ GST

function formatCurrency(value: number, currencyCode: string = "NZD") {
  const locales: Record<string, string> = { NZD: 'en-NZ', USD: 'en-US', GBP: 'en-GB' };
  return new Intl.NumberFormat(locales[currencyCode] || 'en-US', { style: 'currency', currency: currencyCode, maximumFractionDigits: 0 }).format(value);
}

export default function CuratedEquipment({ onInquire = () => {} }: { onInquire?: (msg: string) => void }) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [targetCurrency, setTargetCurrency] = useState("NZD");
  const [priceFilter, setPriceFilter] = useState("All");
  const [brandFilter, setBrandFilter] = useState("All");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate data fetching
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const currentRate = EXCHANGE_RATES[targetCurrency];
  
  const brands = ["All", ...Array.from(new Set(turntables.map(t => t.brand))).sort()];
  const priceRanges = ["All", "Entry-Level", "Mid-Range", "Reference"];

  const filteredTurntables = turntables.filter(item => {
    if (brandFilter !== "All" && item.brand !== brandFilter) return false;
    
    if (priceFilter === "Entry-Level" && item.priceUSD > 2000) return false;
    if (priceFilter === "Mid-Range" && (item.priceUSD <= 2000 || item.priceUSD > 10000)) return false;
    if (priceFilter === "Reference" && item.priceUSD <= 10000) return false;
    
    return true;
  });

  return (
    <section className="py-24 bg-zinc-100 text-zinc-900 border-t border-zinc-200">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10"
        >
          <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-6 text-zinc-50 shadow-lg">
            <Disc className="w-8 h-8" />
          </div>
          <h2 className="text-zinc-500 tracking-[0.2em] uppercase text-sm mb-4 font-semibold">Curated Inventory</h2>
          <h3 className="font-serif text-4xl md:text-5xl font-medium mb-6">Turntable Sourcing</h3>
          <p className="text-xl text-zinc-600 font-light leading-relaxed max-w-3xl mx-auto">
            Experience our radical transparency firsthand. Below is a live selection of high-end turntables. We break down the exact costs—exchange rates, estimated freight, duties, and our transparent sourcing margin—so you know exactly what you are paying for.
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          <div className="flex gap-4 w-full md:w-auto">
            <div className="flex flex-col w-full md:w-48">
              <label className="text-xs uppercase tracking-widest text-zinc-500 font-medium mb-2">Price Tier</label>
              <select 
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value)}
                className="bg-white border border-zinc-200 rounded-lg px-4 py-2 text-sm text-zinc-900 focus:outline-none focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400"
              >
                {priceRanges.map(range => (
                  <option key={range} value={range}>{range === 'All' ? 'All Prices' : range}</option>
                ))}
              </select>
            </div>
            
            <div className="flex flex-col w-full md:w-48">
              <label className="text-xs uppercase tracking-widest text-zinc-500 font-medium mb-2">Brand</label>
              <select 
                value={brandFilter}
                onChange={(e) => setBrandFilter(e.target.value)}
                className="bg-white border border-zinc-200 rounded-lg px-4 py-2 text-sm text-zinc-900 focus:outline-none focus:border-zinc-400 focus:ring-1 focus:ring-zinc-400"
              >
                {brands.map(brand => (
                  <option key={brand} value={brand}>{brand === 'All' ? 'All Brands' : brand}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="bg-white p-1 rounded-full inline-flex border border-zinc-200 shadow-sm self-center md:self-end">
            {CURRENCIES.map(c => (
              <button
                key={c}
                onClick={() => setTargetCurrency(c)}
                className={`px-6 py-2 rounded-full text-sm font-medium tracking-widest transition-colors ${targetCurrency === c ? 'bg-zinc-900 text-zinc-50 shadow-md' : 'text-zinc-500 hover:text-zinc-900'}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, index) => (
              <motion.div 
                key={`skeleton-${index}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-white rounded-2xl shadow-sm border border-zinc-200 overflow-hidden animate-pulse"
              >
                <div className="p-6 md:p-8">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                    <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center w-full">
                      <div className="w-full sm:w-32 h-48 sm:h-24 bg-zinc-100 rounded-xl flex-shrink-0"></div>
                      <div className="flex-grow w-full">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                          <div className="w-full">
                            <div className="h-4 w-16 bg-zinc-100 rounded mb-2"></div>
                            <div className="h-6 w-3/4 bg-zinc-100 rounded"></div>
                          </div>
                          <div className="sm:text-right w-full sm:w-auto mt-4 sm:mt-0">
                            <div className="h-6 w-24 bg-zinc-100 rounded sm:ml-auto"></div>
                            <div className="h-3 w-16 bg-zinc-100 rounded mt-2 sm:ml-auto"></div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 mt-4">
                          <div className="h-6 w-16 bg-zinc-100 rounded-full"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          ) : filteredTurntables.length === 0 ? (
            <div className="col-span-full py-12 text-center text-zinc-500 font-light">
              No turntables match your selected filters. Try adjusting your criteria.
            </div>
          ) : filteredTurntables.map((item, index) => {
            // Calculate baseline in USD
            const baseCostUSD = item.priceUSD;
            const freightUSD = 36.36 + (item.weightKg * 10.91); // Equivalent to $60 NZD + $18 NZD/kg
            const dutiesGSTUSD = (baseCostUSD + freightUSD) * GST_RATE; // NZ Import duties applied to landed value
            const sourcingFeeUSD = Math.max(baseCostUSD * 0.12, 151.51); // 12% margin or min $151.51 USD ($250 NZD)
            const totalLandedCostUSD = baseCostUSD + freightUSD + dutiesGSTUSD + sourcingFeeUSD;

            // Convert to selected currency
            const baseCostLocal = baseCostUSD * currentRate;
            const freightLocal = freightUSD * currentRate;
            const dutiesGSTLocal = dutiesGSTUSD * currentRate;
            const sourcingFeeLocal = sourcingFeeUSD * currentRate;
            const totalLandedCostLocal = totalLandedCostUSD * currentRate;

            const isExpanded = expandedId === item.id;

            return (
              <motion.div 
                key={item.id} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bg-white rounded-2xl shadow-sm border border-zinc-200 overflow-hidden hover:shadow-md transition-shadow"
              >
                <div 
                  className="p-6 md:p-8 cursor-pointer group"
                  onClick={() => toggleExpand(item.id)}
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                    <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center w-full">
                      <div className="w-full sm:w-32 h-48 sm:h-24 bg-zinc-50 rounded-xl overflow-hidden flex-shrink-0 relative border border-zinc-200">
                        {item.image ? (
                          <img 
                            src={item.image} 
                            alt={`${item.brand} ${item.model}`} 
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center group-hover:bg-zinc-900 transition-colors">
                            <Disc className="w-6 h-6 text-zinc-400 group-hover:text-zinc-50 transition-colors" />
                          </div>
                        )}
                        {item.sold && (
                          <div className="absolute inset-0 bg-zinc-900/60 flex items-center justify-center">
                            <span className="text-white font-medium text-xs tracking-widest uppercase rotate-[-15deg] border-2 border-white px-2 py-1 rounded-sm shadow-lg">Sold</span>
                          </div>
                        )}
                      </div>
                      <div className="flex-grow w-full">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                          <div>
                            <p className="text-zinc-500 text-xs font-medium tracking-widest uppercase mb-1">{item.brand}</p>
                            <h4 className="font-serif text-2xl font-medium text-zinc-900">{item.model}</h4>
                          </div>
                          <div className="sm:text-right">
                            <p className="font-serif text-2xl text-zinc-900">{formatCurrency(totalLandedCostLocal, targetCurrency)}</p>
                            <p className="text-zinc-400 text-[10px] tracking-wider uppercase mt-1">Total Landed ({targetCurrency})</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 mt-3">
                          <span className="inline-block px-3 py-1 bg-zinc-100 text-zinc-600 text-xs uppercase tracking-widest rounded-full">
                            {item.condition}
                          </span>
                          {item.sold && (
                            <span className="inline-block px-3 py-1 bg-zinc-900 text-zinc-50 font-medium text-xs uppercase tracking-widest rounded-full">
                              Sold
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Interactive Pricing Breakdown */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden border-t border-zinc-100 bg-zinc-50"
                    >
                      <div className="p-6 md:p-8">
                        <p className="text-zinc-600 font-light mb-8 leading-relaxed">{item.desc}</p>
                        
                        <div className="flex items-center gap-3 mb-6 border-b border-zinc-200 pb-4">
                          <Calculator className="w-5 h-5 text-zinc-400" />
                          <h5 className="font-serif text-lg text-zinc-900">Transparent Pricing Calculator</h5>
                          <span className="ml-auto text-xs text-zinc-400 font-mono tracking-wider">RATE ({targetCurrency}): {currentRate.toFixed(2)}</span>
                        </div>

                        <div className="space-y-4">
                          <div className="flex justify-between items-center py-2">
                            <span className="text-zinc-600 font-light flex items-center gap-3">
                              <Globe className="w-4 h-4 text-zinc-400" /> 
                              Equipment Cost
                              <span className="text-xs text-zinc-400 font-mono">({formatCurrency(item.priceUSD, 'USD')})</span>
                            </span>
                            <span className="font-medium">{formatCurrency(baseCostLocal, targetCurrency)}</span>
                          </div>
                          
                          <div className="flex justify-between items-center py-2">
                            <span className="text-zinc-600 font-light flex items-center gap-3">
                              <Plane className="w-4 h-4 text-zinc-400" /> 
                              Int. Freight & Insurance
                              <span className="text-xs text-zinc-400 font-mono">({item.weightKg}kg)</span>
                            </span>
                            <span className="font-medium">{formatCurrency(freightLocal, targetCurrency)}</span>
                          </div>

                          <div className="flex justify-between items-center py-2">
                            <span className="text-zinc-600 font-light flex items-center gap-3">
                              <ShieldCheck className="w-4 h-4 text-zinc-400" /> 
                              NZ Customs & GST
                              <span className="text-xs text-zinc-400 font-mono">(15%)</span>
                            </span>
                            <span className="font-medium">{formatCurrency(dutiesGSTLocal, targetCurrency)}</span>
                          </div>

                          <div className="flex justify-between items-center py-2 border-t border-zinc-200 mt-2 pt-4">
                            <span className="text-zinc-800 font-medium flex items-center gap-3">
                              <Package className="w-4 h-4 text-zinc-500" /> 
                              Pacific Coast Margin
                              <span className="text-xs text-zinc-500 font-light hidden sm:inline">(Sourcing, QA & Warranty)</span>
                            </span>
                            <span className="font-medium text-zinc-900">{formatCurrency(sourcingFeeLocal, targetCurrency)}</span>
                          </div>
                          
                          <div className="flex justify-between items-end pt-6 mt-4 border-t-2 border-zinc-900">
                            <span className="font-serif text-xl">Total Landed Cost</span>
                            <span className="font-serif text-3xl font-medium">{formatCurrency(totalLandedCostLocal, targetCurrency)}</span>
                          </div>
                        </div>

                        {item.image && (
                          <div className="mt-8 rounded-xl overflow-hidden border border-zinc-200 shadow-sm relative h-48 md:h-64">
                            <img 
                              src={item.image} 
                              alt={`${item.brand} ${item.model}`}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 to-transparent flex items-end p-6">
                              <span className="text-white font-serif text-xl md:text-2xl">{item.brand} {item.model}</span>
                            </div>
                          </div>
                        )}

                        <div className="mt-8 flex items-center justify-center gap-2 text-xs text-zinc-500 font-light bg-zinc-100 p-3 rounded-lg">
                          <Info className="w-4 h-4" />
                          <span>Includes 1-Year "Return to Repairer" Warranty</span>
                        </div>

                        <div className="mt-6">
                          {item.sold ? (
                            <button className="w-full bg-zinc-200 text-zinc-500 py-4 rounded-xl font-medium tracking-wide shadow-inner cursor-not-allowed">
                              Currently Out of Stock
                            </button>
                          ) : (
                            <button 
                              onClick={() => onInquire(`I would like to inquire about the ${item.brand} ${item.model} turntable.`)}
                              className="w-full bg-zinc-900 text-zinc-50 py-4 rounded-xl font-medium tracking-wide hover:bg-zinc-800 transition-colors shadow-lg"
                            >
                              Request Sourcing & Consultation
                            </button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
