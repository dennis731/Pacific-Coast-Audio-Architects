import { motion } from "motion/react";
import { Wind, Waves, Power, Umbrella, Mic, Music, Volume2, Monitor } from "lucide-react";

const checklist = [
  "Venue visit completed — tested for wind, power, and acoustics",
  "Ceremony microphone chosen (lapel for officiant, handheld for readings)",
  "Processional/recessional music source confirmed (live, Bluetooth, or aux)",
  "Speaker positions planned — coverage tested at back row",
  "Power source confirmed — generator backup if outdoor and no mains",
  "Speech microphones confirmed — wireless handheld or wired with stand",
  "Dance-floor system confirmed — speakers, sub, DJ connection or playlist",
  "Backup plan for weather (wind covers, covered speaker positions)",
  "Sound check scheduled — at least 30 minutes before guests arrive",
  "On-the-day contact confirmed — who's in charge of hitting play"
];

const coastalTips = [
  {
    icon: Wind,
    title: "Wind",
    desc: "Coastal wind is unpredictable. Morning can be glass-calm and by 3pm the sea breeze is gusting. Use foam windshields on every mic and position speakers so they're not firing directly into the wind. For exposed venues, use natural windbreaks — a marquee wall, hedge, or building corner."
  },
  {
    icon: Zap,
    title: "Power",
    desc: "Outdoor venues without mains need a generator. The key spec isn't wattage — it's noise. A standard construction generator will drown out your vows. Hire a silent/inverter generator rated for at least 2,000W, placed at least 30m from the ceremony with the exhaust pointing away."
  },
  {
    icon: Waves,
    title: "Tides",
    desc: "Beach ceremony at 3pm with a high tide at 4pm? Your speakers might be in the water before you've said \"I do.\" Check tide charts for your date and venue. Position equipment above the high-tide line — spring tides go higher than you think."
  },
  {
    icon: Umbrella,
    title: "Weather Contingency",
    desc: "All our equipment is rated for outdoor use, but electronics and direct rain don't mix. Have a plan for sudden showers: speaker covers, a marquee wall, or a clear plastic sheet deployable in 60 seconds. We include weather covers with every hire."
  }
];

export default function WeddingGuide() {
  return (
    <section id="wedding-guide" className="py-24 bg-zinc-900 text-zinc-50">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-zinc-400 tracking-[0.2em] uppercase text-sm mb-4">The Complete Guide</h2>
          <h3 className="font-serif text-4xl md:text-5xl font-medium mb-6">Wedding Audio</h3>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto font-light">
            Everything you need to know about sound for your ceremony and reception. Written from real weddings on the Pacific Coast.
          </p>
        </motion.div>

        {/* Intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-6 text-zinc-300 font-light leading-relaxed text-lg mb-16"
        >
          <p>
            We've seen it too many times: a beautiful coastal ceremony where nobody beyond the front row can hear the vows. A playlist that sounds thin and distant on the dance floor. A best man's speech lost to wind and distance. Sound is the invisible infrastructure of your wedding day — when it works, nobody notices. When it fails, everybody remembers.
          </p>
          <p>
            This guide covers what you actually need to know: what equipment does what, how to think about your venue, and the decisions that matter. No jargon, no upsells — just honest advice from people who do this for real.
          </p>
        </motion.div>

        {/* Checklist */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-zinc-800/50 border border-zinc-700 rounded-2xl p-8 mb-20"
        >
          <h4 className="font-serif text-2xl mb-2">Quick-Reference Checklist</h4>
          <p className="text-zinc-500 text-sm mb-6">Print this or save to your phone — check these off as you go.</p>
          <div className="space-y-2">
            {checklist.map((item, i) => (
              <label key={i} className="flex items-start gap-3 text-zinc-300 font-light cursor-pointer hover:text-zinc-100 transition-colors">
                <input type="checkbox" className="mt-1 accent-amber-500 w-4 h-4" />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </motion.div>

        {/* Ceremony Sound */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h3 className="font-serif text-3xl font-medium mb-8">Ceremony Sound</h3>
          <div className="space-y-8">
            <div>
              <h4 className="flex items-center gap-3 text-xl font-serif font-medium mb-4">
                <Mic className="w-5 h-5 text-amber-500" /> Microphone Choices
              </h4>
              <div className="space-y-4 text-zinc-300 font-light leading-relaxed">
                <p><strong className="text-zinc-100">Wireless lapel (lavalier):</strong> Clips to the officiant's collar. The single most important piece of equipment for an outdoor ceremony. Captures the officiant's voice clearly, works hands-free, and also picks up the couple's vows if they're standing within a metre or two. For a beach or clifftop ceremony, this is non-negotiable.</p>
                <p><strong className="text-zinc-100">Wireless handheld:</strong> For readers, singers, or anyone who isn't the officiant. Passed between people without fuss. Also serves as a backup if the lapel mic has issues.</p>
              </div>
            </div>
            <div>
              <h4 className="flex items-center gap-3 text-xl font-serif font-medium mb-4">
                <Volume2 className="w-5 h-5 text-amber-500" /> Speaker Placement
              </h4>
              <p className="text-zinc-300 font-light leading-relaxed">
                For up to 150 guests, two 12-inch powered speakers on stands, placed at the front corners and angled slightly inward, will cover the seating area evenly. Place them high enough (stands at 2m+) so the sound carries over heads. For beach ceremonies, place speakers behind the guests firing forward to minimise wind noise and prevent feedback.
              </p>
            </div>
            <div>
              <h4 className="flex items-center gap-3 text-xl font-serif font-medium mb-4">
                <Music className="w-5 h-5 text-amber-500" /> Ceremony Music
              </h4>
              <p className="text-zinc-300 font-light leading-relaxed">
                Processional and recessional music can come from live musicians, Bluetooth from a phone (bring a backup device!), or an aux cable with a dedicated device. An old iPod or tablet in airplane mode is the most reliable option.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Reception */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h3 className="font-serif text-3xl font-medium mb-8">Reception Sound</h3>
          <div className="space-y-8">
            <div>
              <h4 className="text-xl font-serif font-medium mb-3">Speeches</h4>
              <p className="text-zinc-300 font-light leading-relaxed">
                A wireless handheld microphone is the standard. Pass it between speakers — no cables to trip over. Test the mic before anyone sits down for dinner. Many venue PAs are designed for background music, not speech clarity — test during your walkthrough.
              </p>
            </div>
            <div>
              <h4 className="text-xl font-serif font-medium mb-3">The Dance Floor</h4>
              <p className="text-zinc-300 font-light leading-relaxed">
                This is where most hire systems fall short. For any reception over 80 guests, you'll want at minimum two 15-inch tops and a subwoofer. The subwoofer is the difference between music you hear and music you feel — and on a dance floor, that distinction is everything. DJs usually bring their own system; if you're self-DJing, invest in proper speakers.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Coastal Venues */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h3 className="font-serif text-3xl font-medium mb-8">Outdoor & Coastal Venues</h3>
          <div className="grid sm:grid-cols-2 gap-6">
            {coastalTips.map((tip) => (
              <div key={tip.title} className="bg-zinc-800/50 border border-zinc-700 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <tip.icon className="w-5 h-5 text-amber-500" />
                  <h4 className="font-serif text-lg font-medium">{tip.title}</h4>
                </div>
                <p className="text-zinc-400 text-sm font-light leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>
          <div className="bg-amber-900/20 border border-amber-800/50 rounded-xl p-6 mt-6">
            <p className="text-zinc-300 font-light text-sm">
              <strong className="text-amber-400">Pro tip:</strong> For clifftop or exposed coastal venues, do a sound test at the same time of day as your ceremony — at least a week before. Wind patterns are surprisingly consistent, and you'll learn more in 20 minutes on-site than from any guide.
            </p>
          </div>
        </motion.div>

        {/* DIY vs Pro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h3 className="font-serif text-3xl font-medium mb-6">DIY vs. Hiring a Professional</h3>
          <div className="space-y-4 text-zinc-300 font-light leading-relaxed">
            <p>A borrowed PA can work for a small indoor ceremony with 30 guests. But outdoors, over 50 guests, or if you care deeply about sound quality, professional equipment and setup are worth it. Here's what you're paying for:</p>
            <ul className="space-y-2 ml-4">
              <li className="flex items-start gap-3"><span className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-2 shrink-0"></span> The right gear for your venue — not whatever was available to borrow.</li>
              <li className="flex items-start gap-3"><span className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-2 shrink-0"></span> Setup and sound check — so the first time you hear the system isn't when the officiant starts speaking.</li>
              <li className="flex items-start gap-3"><span className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-2 shrink-0"></span> Redundancy — backup microphones, cables, and playback sources.</li>
              <li className="flex items-start gap-3"><span className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-2 shrink-0"></span> Someone to call — if something goes wrong, you're not googling "why is my speaker buzzing" in your wedding dress.</li>
            </ul>
            <p className="mt-6">
              There's a deeper difference, though. Our founder's background is systems engineering — the discipline of designing complex, failure-resistant systems where the cost of an outage is measured in dollars per second. That mindset doesn't switch off when the task is a wedding PA. Every signal path is documented. Every connector has a tested backup. Gain is staged so the system can't feed back even if someone walks a live mic in front of a speaker. Power draw is balanced across circuits so the dance floor doesn't go dark when the coffee cart fires up. You won't notice any of this — and that's exactly the design brief.
            </p>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h3 className="font-serif text-3xl font-medium mb-4">Ready to plan your sound?</h3>
          <p className="text-zinc-400 font-light mb-8">Every wedding is different — no one-size-fits-all sound system. Get in touch for a free consultation and quote.</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="#event-hire" className="bg-zinc-50 text-zinc-950 px-8 py-3 rounded-full font-medium hover:bg-white hover:scale-105 transition-all inline-block">
              View Hire Packages
            </a>
            <a href="#contact" className="border border-zinc-600 text-zinc-300 px-8 py-3 rounded-full font-medium hover:border-zinc-400 hover:text-zinc-50 transition-all inline-block">
              Get a Quote
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}