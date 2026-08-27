import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, MapPin, CalendarDays } from "lucide-react";

const schedule = {
  day1: [
    { time: "9:15 AM - 10:00 AM", event: "Competitor Wars", venue: "IGSM Room 101, 102" },
    { time: "9:15 AM - 10:00 AM", event: "Cultural Event 1", venue: "Auditorium" },
    { time: "9:15 AM - 12:00 PM", event: "HR Courtroom", venue: "Seminar Hall" },
    { time: "10:00 AM - 12:00 PM", event: "BGMI", venue: "IGSM Room 101, 102" },
    { time: "10:00 AM - 12:00 PM", event: "Scamsters", venue: "Auditorium" },
    { time: "10:00 AM - 3:00 PM", event: "The Market Masters", venue: "CMI Lab" },
    { time: "1:00 PM - 3:00 PM", event: "Executive Murder Files", venue: "IILM Campus" },
    { time: "1:00 PM - 3:00 PM", event: "The Business Bet", venue: "Seminar Hall" },
    { time: "3:00 PM - 5:00 PM", event: "Boardroom Challenge", venue: "Auditorium" },
    { time: "3:00 PM - 5:00 PM", event: "Brand Auction", venue: "Seminar Hall" },
    { time: "5:00 PM - 6:00 PM", event: "Badminton", venue: "Badminton Court" },
  ],
  day2: [
    { time: "10:00 AM - 1:00 PM", event: "Open Floor: Founder's Edition", venue: "Seminar Hall" },
    { time: "10:00 AM - 1:00 PM", event: "Scamsters", venue: "Auditorium" },
    { time: "10:00 AM - 4:00 PM", event: "The Market Masters", venue: "CMI Lab" },
    { time: "1:00 PM - 4:00 PM", event: "Brand Auction", venue: "IGSM Room 101, 102" },
    { time: "1:00 PM - 4:00 PM", event: "Corporate Catalyst", venue: "Seminar Hall" },
    { time: "2:00 PM - 4:00 PM", event: "Bull Whip", venue: "Auditorium" },
    { time: "4:00 PM - 6:00 PM", event: "Chess", venue: "Common Area" },
    { time: "From 4:00 PM", event: "Battle of Bands", venue: "CET Ground" },
  ],
  day3: [
    { time: "10:00 AM - 2:00 PM", event: "Brand Auction", venue: "Seminar Hall" },
    { time: "10:00 AM - 4:00 PM", event: "Cultural Events", venue: "CET Main Ground" },
    { time: "10:00 AM - 2:00 PM", event: "Mind Vault", venue: "Auditorium" },
    { time: "10:00 AM - 2:00 PM", event: "The Market Masters", venue: "CMI Lab" },
    { time: "From 2:00 PM", event: "Battle of Brands", venue: "Auditorium" },
    { time: "2:00 PM - 4:00 PM", event: "Scamsters", venue: "Seminar Hall" },
    { time: "From 4:00 PM", event: "Battle of Bands (Final)", venue: "CET Ground" },
  ]
};

export default function Schedule() {
  const [activeTab, setActiveTab] = useState("day1");

  const tabs = [
    { id: "day1", label: "DAY 01", date: "SEP 17, 2026" },
    { id: "day2", label: "DAY 02", date: "SEP 18, 2026" },
    { id: "day3", label: "DAY 03", date: "SEP 19, 2026" },
  ];

  return (
    <div className="pt-40 pb-24 bg-slate-50 min-h-screen relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-red-600/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-20 right-0 w-[500px] h-[500px] bg-blue-800/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-white text-[10px] font-bold tracking-[0.3em] uppercase text-red-600 mb-6 border border-slate-200 shadow-sm rounded-full">
            <CalendarDays className="w-3 h-3" />
            <span>PLAN YOUR MOMENTUM</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter text-slate-900 uppercase">
            EVENT <span className="text-red-600">SCHEDULE</span>
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-red-600 to-blue-800 mx-auto rounded mt-8"></div>
        </div>
          
        {/* Sleek Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-8 py-4 rounded-xl font-black tracking-widest uppercase transition-all duration-300 flex flex-col items-center border ${
                activeTab === tab.id
                  ? "bg-red-600 text-white border-red-600 shadow-xl shadow-red-600/20 scale-105"
                  : "bg-white text-slate-500 border-slate-200 hover:border-red-600 hover:text-red-600 hover:bg-red-50"
              }`}
            >
              <span className="text-lg">{tab.label}</span>
              <span className={`text-[10px] mt-1 opacity-80 ${activeTab === tab.id ? "text-white" : "text-slate-400"}`}>{tab.date}</span>
            </button>
          ))}
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Timeline Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-red-600 via-blue-800 to-red-600 sm:-translate-x-1/2 rounded-full opacity-20"></div>
          
          <div className="space-y-6 relative z-10">
            <AnimatePresence mode="wait">
              {schedule[activeTab].map((item, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: idx * 0.05, duration: 0.3 }}
                  key={`${activeTab}-${idx}`} 
                  className={`relative flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-12 pl-12 sm:pl-0 ${idx % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"}`}
                >
                  {/* Timeline Glowing Node */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 sm:-translate-x-1/2 w-4 h-4 rounded-full bg-red-600 border-4 border-white shadow-[0_0_15px_rgba(220,38,38,0.6)] z-20 top-6 sm:top-1/2 sm:-translate-y-1/2">
                    <div className="absolute inset-0 bg-red-600 rounded-full animate-ping opacity-75"></div>
                  </div>
                  
                  {/* Time Block */}
                  <div className={`sm:w-1/2 flex ${idx % 2 === 0 ? "sm:justify-end text-right" : "sm:justify-start text-left"} w-full mt-1 sm:mt-0`}>
                    <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-900 text-white rounded-lg font-bold font-mono text-[11px] tracking-widest shadow-lg shadow-blue-900/20">
                      <Clock className="w-3.5 h-3.5 text-red-400" />
                      {item.time}
                    </div>
                  </div>
                  
                  {/* Content Block */}
                  <div className="sm:w-1/2 w-full">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:border-red-600/30 hover:shadow-xl hover:shadow-red-600/5 hover:-translate-y-1 transition-all duration-300 group border-l-4 border-l-blue-800">
                      <h4 className="text-xl sm:text-2xl font-black text-slate-900 group-hover:text-red-600 transition-colors mb-3 uppercase tracking-tight leading-none">{item.event}</h4>
                      <div className="flex items-center text-[11px] font-bold text-slate-500 uppercase tracking-widest bg-slate-50 w-fit px-3 py-1.5 rounded-md border border-slate-100">
                        <MapPin className="w-3.5 h-3.5 text-blue-800 mr-2" />
                        {item.venue}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
