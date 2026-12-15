import { motion } from "motion/react";
import { Award, Clock, Users } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-zinc-900 text-zinc-50 overflow-hidden relative">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-zinc-400 tracking-[0.2em] uppercase text-sm mb-4">The Proprietor</h2>
            <h3 className="font-serif text-4xl md:text-5xl font-medium mb-8">Dennis Wickstead</h3>
            
            <div className="space-y-6 text-zinc-300 font-light leading-relaxed text-lg mb-10">
              <p>
                An Analogue Audio Specialist with 40 years of profound experience. Unlike modern generalist resellers who possess little to no direct experience with authentic analogue equipment, Dennis represents a direct link to the pioneers of the audio industry.
              </p>
              <p>
                Since 1986, he has garnered extensive training and hands-on experience directly alongside the legends who shaped the analogue audio world, including <span className="text-zinc-50 font-medium">Roy Gandy, John Farlowe (Exposure Electronics), David Graham (Grahams HiFi London - named top 5 Hi-Fi stores in the world), Richard Lord (REL Acoustics), Robert Watts (DPA Electronics and Chord Electronics), Kevin Edwards (Talk Electronics), and Alan O'Rourke (Ruark Acoustics)</span>.
              </p>
              <p>
                This unparalleled direct UK experience guarantees an authentic, master-level understanding of analogue architecture, ensuring your system is crafted by a true artisan rather than assembled by a networking technician.
              </p>
              <p>
                Beyond pure hi-fi, Dennis's 40 years of expertise extends into highly complex commercial audio, home automation, and mission-critical operations. Before devoting himself fully to analogue audio, he spent over a decade as a systems engineer — designing, testing, and commissioning complex networked infrastructure where failure wasn't an option. That discipline now shapes every project: signal flows are documented, failure modes are planned for, and every system ships with redundancy built in.
              </p>
              <p>
                He has successfully engineered systems for highly demanding environments, including the New Zealand Police, the Samoan Parliament, and the New Zealand Parliament.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-6 mb-12">
              <div className="bg-zinc-800/50 p-6 rounded-xl border border-zinc-800">
                <Clock className="w-6 h-6 mb-4 text-zinc-400" />
                <div className="text-3xl font-serif mb-1">40+</div>
                <div className="text-sm text-zinc-400">Years Experience</div>
              </div>
              <div className="bg-zinc-800/50 p-6 rounded-xl border border-zinc-800">
                <Users className="w-6 h-6 mb-4 text-zinc-400" />
                <div className="text-3xl font-serif mb-1">Pioneer</div>
                <div className="text-sm text-zinc-400">Trained & Mentored</div>
              </div>
              <div className="bg-zinc-800/50 p-6 rounded-xl border border-zinc-800">
                <Award className="w-6 h-6 mb-4 text-zinc-400" />
                <div className="text-3xl font-serif mb-1">100%</div>
                <div className="text-sm text-zinc-400">Analogue Focus</div>
              </div>
            </div>

            <div className="bg-zinc-800/30 p-8 rounded-2xl border border-zinc-800">
              <h4 className="font-serif text-2xl text-zinc-100 mb-4">Architecture, Acoustics, and Aesthetics</h4>
              <p className="text-zinc-300 font-light leading-relaxed mb-6">
                The hallmark of our workmanship is finding the ideal balance between aesthetics and sound quality. We understand that if the look and feel of a room are compromised by unappealing equipment—like unused, square wooden boxes sitting in the corner—the system has failed the space.
              </p>
              <p className="text-zinc-300 font-light leading-relaxed mb-4">
                To achieve this harmony, we prioritize a highly collaborative approach, working intimately alongside:
              </p>
              <ul className="grid grid-cols-2 gap-4 text-zinc-400 font-light">
                <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-zinc-500 rounded-full"></span> Architects</li>
                <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-zinc-500 rounded-full"></span> Building Managers</li>
                <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-zinc-500 rounded-full"></span> Electricians & Builders</li>
                <li className="flex items-center gap-3"><span className="w-1.5 h-1.5 bg-zinc-500 rounded-full"></span> Homeowners</li>
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=2070&auto=format&fit=crop" 
                alt="Precision Audio Equipment" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-zinc-900/20 mix-blend-multiply" />
            </div>
            
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-zinc-800 rounded-full blur-3xl opacity-50" />
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-zinc-700 rounded-full blur-3xl opacity-30" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
