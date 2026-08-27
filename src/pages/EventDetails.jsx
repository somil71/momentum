import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, Users, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';
import { events } from '../data/events';

export default function EventDetails() {
  const { id } = useParams();
  const event = events.find(e => e.id === id);

  if (!event) {
    return (
      <div className="py-24 bg-slate-50 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Event Not Found</h2>
          <Link to="/events" className="text-red-600 font-bold hover:underline">Back to Events</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-40 pb-24 bg-transparent min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/events" className="inline-flex items-center text-slate-500 hover:text-red-600 font-bold mb-8 transition-colors">
          <ArrowLeft className="mr-2 w-5 h-5" /> Back to Events
        </Link>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-slate-100 relative overflow-hidden"
        >
          <div className={`absolute top-0 left-0 w-full h-2 ${event.category === 'Flagship' ? 'bg-red-600' : 'bg-blue-800'}`}></div>
          
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className={`text-sm font-black uppercase tracking-wider px-4 py-2 rounded-full ${
              event.category === 'Flagship' ? 'bg-red-50 text-red-600' :
              event.category === 'Sports' ? 'bg-green-50 text-green-600' :
              event.category === 'Cultural' ? 'bg-purple-50 text-purple-600' :
              'bg-blue-50 text-blue-800'
            }`}>
              {event.category}
            </div>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 mb-6 leading-tight">{event.name}</h1>
          <p className="text-xl text-slate-600 mb-10 leading-relaxed">{event.description}</p>
          
          {event.banner && (
            <div className="mb-12 rounded-2xl overflow-hidden shadow-lg border border-slate-100 max-h-96 flex items-center justify-center bg-slate-100">
              <img src={`/${event.banner}`} alt={event.name} className="w-full h-full object-cover" onError={(e) => e.target.style.display = 'none'} />
            </div>
          )}
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
            <div className="flex items-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <Calendar className="w-8 h-8 text-blue-800 mr-4 shrink-0" />
              <div>
                <p className="text-sm font-bold text-slate-400 uppercase">Date & Time</p>
                <p className="font-semibold text-slate-900">{event.date} | {event.time}</p>
              </div>
            </div>
            <div className="flex items-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <MapPin className="w-8 h-8 text-red-600 mr-4 shrink-0" />
              <div>
                <p className="text-sm font-bold text-slate-400 uppercase">Venue</p>
                <p className="font-semibold text-slate-900">{event.venue}</p>
              </div>
            </div>
            <div className="flex items-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <Users className="w-8 h-8 text-blue-800 mr-4 shrink-0" />
              <div>
                <p className="text-sm font-bold text-slate-400 uppercase">Team Size</p>
                <p className="font-semibold text-slate-900">{event.teamSize}</p>
              </div>
            </div>
            <div className="flex items-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <Trophy className="w-8 h-8 text-red-600 mr-4 shrink-0" />
              <div>
                <p className="text-sm font-bold text-slate-400 uppercase">Prize</p>
                <p className="font-semibold text-slate-900">{event.prize}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            <div className="lg:col-span-2">
              {event.rules && event.rules.length > 0 && (
                <div>
                  <div className="text-[10px] font-mono font-bold tracking-[0.3em] uppercase text-red-600 mb-2">EVENT INTELLIGENCE</div>
                  <h3 className="text-3xl font-black text-slate-900 mb-4 italic uppercase">Rules & Regulations</h3>
                  <div className="h-1 w-24 bg-gradient-to-r from-red-600 to-transparent rounded mb-6"></div>
                  
                  <div className="bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-100">
                    <ul className="space-y-4">
                      {event.rules.map((rule, idx) => (
                        <li key={idx} className="flex items-start text-slate-700">
                          <span className="text-red-600 font-black mr-3 mt-1 flex-shrink-0">•</span>
                          <span className="leading-relaxed">{rule}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <h3 className="text-3xl font-black text-red-600 mb-4 italic uppercase">THE CREW</h3>
                <div className="h-1 w-24 bg-gradient-to-r from-red-600 to-transparent rounded mb-6"></div>
                
                <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5 group hover:-translate-y-1 transition-transform duration-300 shadow-sm hover:shadow-md">
                  <div className="w-24 h-24 rounded-full overflow-hidden mb-4 border-4 border-white shadow-md mx-auto">
                    <img 
                      src={`https://ui-avatars.com/api/?name=${event.coordinator.split(' and ')[0]}&background=0B1B38&color=fff&size=128&bold=true`} 
                      alt={event.coordinator} 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div className="text-center">
                    <div className="font-black uppercase text-slate-900 text-lg leading-tight">{event.coordinator}</div>
                    <div className="mt-2 text-[10px] font-bold uppercase tracking-widest text-red-600">STUDENT COORDINATOR</div>
                  </div>
                  <div className="mt-5 border-t border-slate-200 pt-4 text-center">
                    <div className="text-[10px] font-mono tracking-widest text-slate-400 uppercase">CONTACT</div>
                    <div className="mt-1 font-black text-slate-900 tracking-wide">{event.contact}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-8 flex flex-col sm:flex-row gap-4">
            <Link to="/register" className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded-xl text-center text-lg transition-transform hover:scale-105 shadow-lg shadow-red-600/30 flex-grow">
              Register for this Event
            </Link>
            <a href="/rules" className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 px-8 rounded-xl text-center text-lg transition-transform hover:scale-105">
              Read Rulebook
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
