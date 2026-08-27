import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const categories = ["All Events", "Flagship Event", "Main Event", "Sponsorship Event", "Sports Event", "Cultural Event", "Panel Discussion"];

import { events } from '../data/events';

export default function Events() {
  const [filter, setFilter] = useState("All Events");

  const filteredEvents = filter === "All Events" ? events : events.filter(e => e.category.toLowerCase() === filter.toLowerCase() || e.status.toLowerCase() === filter.toLowerCase());

  return (
    <div className="pt-40 pb-24 bg-transparent min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-black text-slate-900 mb-6">Explore the <span className="text-blue-800">Events</span></h2>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto mb-10">20+ events carefully curated to test your skills in marketing, finance, strategy, sports, and culture.</p>
          
          <div className="flex flex-wrap justify-center gap-3 bg-white p-2 rounded-full shadow-sm border border-slate-200 w-max mx-auto">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
                  filter === cat 
                    ? "bg-red-600 text-white shadow-md shadow-red-600/30" 
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence>
            {filteredEvents.map((event) => (
              <motion.div 
                layout
                key={event.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                whileHover={{ y: -5 }}
                className={`bg-white rounded-2xl p-8 shadow-sm border ${
                  event.category.toLowerCase().includes('flagship') || event.category.toLowerCase().includes('main')
                    ? 'border-transparent shadow-red-600/10 hover:shadow-red-600/30'
                    : 'border-slate-100 hover:shadow-xl'
                } transition-all duration-300 flex flex-col group relative overflow-hidden`}
              >
                {(event.category.toLowerCase().includes('flagship') || event.category.toLowerCase().includes('main')) && (
                   <div className="absolute inset-0 bg-gradient-to-tr from-red-600/5 to-transparent z-0 pointer-events-none"></div>
                )}
                <div className={`absolute top-0 left-0 w-full h-1 ${event.category.toLowerCase().includes('flagship') || event.category.toLowerCase().includes('main') ? 'bg-gradient-to-r from-red-600 to-blue-600' : 'bg-blue-800'} z-20`}></div>
                
                {event.banner && (
                  <div className="h-40 -mx-8 -mt-8 mb-6 overflow-hidden relative">
                    <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors z-10"></div>
                    <img src={`/${event.banner}`} alt={event.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" onError={(e) => e.target.style.display = 'none'} />
                  </div>
                )}
                
                <div className={`text-xs font-black uppercase tracking-wider mb-4 px-3 py-1 rounded-full w-max ${
                  event.category === 'Flagship Event' ? 'bg-red-50 text-red-600' :
                  event.category === 'Sports Event' ? 'bg-green-50 text-green-600' :
                  event.category === 'Cultural Event' ? 'bg-purple-50 text-purple-600' :
                  'bg-blue-50 text-blue-800'
                }`}>
                  {event.category}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-800 transition-colors">{event.name}</h3>
                <p className="text-slate-600 text-sm flex-grow leading-relaxed">{event.description}</p>
                
                <div className="mt-6 pt-4 border-t border-slate-100">
                  <Link to={`/events/${event.id}`} className="text-sm font-bold text-slate-400 group-hover:text-red-600 transition-colors inline-flex items-center">
                    View Details &rarr;
                  </Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
