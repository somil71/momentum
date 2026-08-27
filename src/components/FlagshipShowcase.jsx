import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, ChevronRight, ChevronLeft } from "lucide-react";
import { Link } from "react-router-dom";

const flagships = [
  {
    id: "e17",
    label: "01",
    name: "THE SCAMSTERS",
    image: "/Assets/The-scamsters.jpeg",
    subtitle: "FLAGSHIP ARENA 01"
  },
  {
    id: "e08",
    label: "02",
    name: "CORPORATE CATALYST",
    image: "/Assets/CORPORATE CATALYST.jpeg",
    subtitle: "FLAGSHIP ARENA 02"
  },
  {
    id: "e06",
    label: "03",
    name: "BRAND AUCTION",
    image: "/Assets/BRAND AUCTION.jpeg",
    subtitle: "FLAGSHIP ARENA 03"
  },
  {
    id: "e18",
    label: "04",
    name: "THE MARKET MASTERS",
    image: "/Assets/THE MARKET MASTERS.png",
    subtitle: "FLAGSHIP ARENA 04"
  }
];

export default function FlagshipShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () => setActiveIndex((i) => (i + 1) % flagships.length);
  const prev = () => setActiveIndex((i) => (i - 1 + flagships.length) % flagships.length);

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-100 overflow-hidden relative">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black italic tracking-tighter text-slate-900 uppercase">
              FLAGSHIP <span className="text-red-600">EVENT</span>
            </h2>
            <p className="mt-2 text-sm font-bold text-slate-500 tracking-widest uppercase">
              ARENA SHOWCASE
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={prev} className="p-4 bg-slate-50 border border-slate-200 hover:border-red-600 hover:text-red-600 transition-colors rounded-xl shadow-sm">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button onClick={next} className="p-4 bg-slate-50 border border-slate-200 hover:border-red-600 hover:text-red-600 transition-colors rounded-xl shadow-sm">
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="bg-slate-50 rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          <div className="p-4 sm:p-6 border-b border-slate-200 flex flex-wrap gap-3 bg-white">
            {flagships.map((f, idx) => (
              <button
                key={f.id}
                onClick={() => setActiveIndex(idx)}
                className={`px-4 py-2 text-xs sm:text-sm font-black tracking-widest uppercase transition-all rounded-lg ${
                  activeIndex === idx
                    ? "bg-red-600 text-white shadow-md"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
                }`}
              >
                {f.label} <span className="ml-1 inline-block">{f.name}</span>
              </button>
            ))}
          </div>

          <div className="relative w-full aspect-video min-h-[400px] sm:min-h-[500px] md:min-h-[600px] bg-slate-900 overflow-hidden flex items-center justify-center p-4">
            <div 
              className="absolute inset-0 bg-cover bg-center blur-2xl opacity-30 scale-110 transition-all duration-700" 
              style={{ backgroundImage: `url(${flagships[activeIndex].image})` }}
            />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.5 }}
                className="relative z-10 w-full h-full flex flex-col items-center justify-center"
              >
                <Link to={`/events/${flagships[activeIndex].id}`} className="group relative w-full h-full max-w-5xl rounded-xl overflow-hidden border border-slate-700 shadow-2xl bg-slate-900 block">
                  <img src={flagships[activeIndex].image} alt={flagships[activeIndex].name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent flex flex-col justify-end p-8">
                    <div className="text-xs sm:text-sm font-bold tracking-[0.25em] text-white/80 uppercase">
                      {flagships[activeIndex].subtitle}
                    </div>
                    <h3 className="text-3xl sm:text-5xl font-black italic text-white uppercase mt-2">
                      {flagships[activeIndex].name}
                    </h3>
                  </div>
                  
                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-3 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-6 h-6" />
                  </div>
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
