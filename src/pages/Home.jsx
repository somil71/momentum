import { ArrowRight, Calendar, MapPin, Trophy, Target, Presentation } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import FlagshipShowcase from '../components/FlagshipShowcase';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-slate-900 text-white min-h-[90vh] pt-32 sm:pt-40 pb-20 flex items-center relative overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-screen filter grayscale"
          >
            <source src="/Assets/hero-ink.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/80 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col items-center">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center w-full flex flex-col items-center"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700 mb-8 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              <span className="text-sm font-medium tracking-wide text-slate-300">The School of Management Festival</span>
            </motion.div>
            
            <motion.h1 variants={itemVariants} className="text-6xl md:text-8xl font-black tracking-tight mb-6 leading-tight">
              IDEAS IN <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-600">MOTION.</span><br />
              LEADERS IN <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">ACTION.</span>
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-xl md:text-2xl text-slate-400 font-medium mb-10 max-w-2xl text-center">
              Three days of trading floors, boardrooms, auctions, courtrooms, courts and a main stage.
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
              <div className="flex items-center text-slate-300 bg-slate-800/40 px-5 py-3 rounded-xl border border-slate-700/50">
                <Calendar className="mr-3 text-red-500 w-6 h-6" />
                <span className="font-semibold">17-19 September 2026</span>
              </div>
              <div className="flex items-center text-slate-300 bg-slate-800/40 px-5 py-3 rounded-xl border border-slate-700/50">
                <MapPin className="mr-3 text-red-500 w-6 h-6" />
                <span className="font-semibold">IILM University, Greater Noida</span>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center relative">
              <Link to="/register" className="inline-flex justify-center items-center bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded-full text-lg transition-transform hover:scale-105 shadow-lg shadow-red-600/30">
                Register Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link to="/events" className="inline-flex justify-center items-center bg-white text-slate-900 hover:bg-slate-100 font-bold py-4 px-8 rounded-full text-lg transition-transform hover:scale-105">
                Explore Events
              </Link>
              <img src="/mascot.png" alt="Mascot" className="absolute -right-24 -top-24 w-40 h-40 md:w-56 md:h-56 object-contain hidden md:block animate-[bounce_3s_infinite]" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white relative -mt-10 rounded-t-[3rem] z-20 shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { num: "20+", label: "Events", icon: Trophy },
              { num: "03", label: "Days", icon: Calendar },
              { num: "05", label: "Categories", icon: Target },
              { num: "11", label: "Venues", icon: Presentation }
            ].map((stat, idx) => (
              <motion.div key={idx} variants={itemVariants} className="text-center group">
                <div className="w-16 h-16 mx-auto bg-blue-50 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-red-50 group-hover:scale-110 transition-all duration-300">
                  <stat.icon className="w-8 h-8 text-blue-800 group-hover:text-red-600 transition-colors duration-300" />
                </div>
                <div className="text-5xl font-black text-slate-900 mb-2">{stat.num}</div>
                <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Flagship Showcase Section */}
      <FlagshipShowcase />

      {/* Mascot Section */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-red-600 rounded-full mix-blend-screen blur-[128px] opacity-20 animate-pulse"></div>
          <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-blue-600 rounded-full mix-blend-screen blur-[128px] opacity-20"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="md:w-1/2"
            >
              <h2 className="text-4xl sm:text-6xl font-black italic tracking-tighter uppercase mb-2">
                MEET <span className="text-red-600">MOMO</span>
              </h2>
              <div className="text-xs font-black tracking-[0.3em] uppercase text-red-600 mb-6">THE OFFICIAL MASCOT</div>
              <p className="text-xl text-slate-400 mb-6 leading-relaxed">
                Momentum isn't just about spreadsheets and boardrooms. It's about energy, creativity, and the drive to push boundaries. 
              </p>
              <p className="text-lg text-slate-500">
                MOMO embodies the spirit of the fest—always in motion, always ready for the next big challenge. Keep an eye out for MOMO throughout the three days!
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="md:w-1/2 flex justify-center"
            >
              <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full overflow-hidden border-8 border-slate-800 shadow-2xl shadow-red-900/20">
                <video 
                  autoPlay 
                  loop 
                  muted 
                  playsInline
                  className="w-full h-full object-cover scale-110"
                >
                  <source src="/Assets/MOMO.mp4" type="video/mp4" />
                </video>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:w-1/2"
            >
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">
                Where the <br/><span className="text-blue-800">Work Begins.</span>
              </h2>
              <div className="h-2 w-24 bg-red-600 rounded-full mb-8"></div>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                The School of Management at IILM University stands at the forefront of contemporary business education, preparing forward-thinking managers, analysts and entrepreneurs equipped to thrive in volatile global markets.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed mb-8">
                Momentum is where the classroom stops being theoretical. Twenty plus events across three days, each one built so the people who turn up prepared actually get somewhere.
              </p>
              <Link to="/team" className="text-red-600 font-bold hover:text-red-700 inline-flex items-center text-lg">
                Meet the Team <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:w-1/2 grid grid-cols-2 gap-4"
            >
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-shadow duration-300 translate-y-8">
                <h4 className="text-xl font-bold text-slate-900 mb-2">Marketing</h4>
                <p className="text-slate-500">Positioning, brand and the consumer.</p>
              </div>
              <div className="bg-blue-800 p-8 rounded-3xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <h4 className="text-xl font-bold text-white mb-2">Corporate Finance</h4>
                <p className="text-blue-200">Capital, valuation and the trade.</p>
              </div>
              <div className="bg-red-600 p-8 rounded-3xl shadow-lg hover:shadow-xl transition-shadow duration-300 translate-y-8">
                <h4 className="text-xl font-bold text-white mb-2">Strategic Management</h4>
                <p className="text-red-200">The decision and what follows it.</p>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-shadow duration-300">
                <h4 className="text-xl font-bold text-slate-900 mb-2">Business Analytics</h4>
                <p className="text-slate-500">Evidence before instinct.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
