import React from 'react';
import { motion } from 'framer-motion';
import { teamData } from '../data/teamData';

export default function Team() {
  const facultyConveners = teamData.filter(m => m.role === 'FACULTY CONVENER');
  
  const convenors = [
    {
      name: "Dipti Sharma",
      role: "Convenor, Momentum Fest 2026",
      bio: "Currently pursuing her MBA in Finance. She is the President of the Prakriya Club and has also served as a Co-organiser for TEDxIILM. She has experience in leading and managing various events and fests, with expertise in event planning, team coordination, and execution. Responsible for planning, coordinating, and overseeing the overall execution of the fest.",
      image: "/dipti.jpeg"
    },
    {
      name: "Tanzil Shandilya",
      role: "Convenor, Momentum Fest 2026",
      bio: "Serves as a Campus Ambassador and is also the Head of Avi Foundation’s Delhi Wing. From marketing and strategy to events, she enjoys exploring what makes an idea work. She hopes to create an experience that feels as good as the idea behind it. She looks forward to connecting with new people and turning thoughtful ideas into meaningful experiences.",
      image: "/convenor3.jpeg"
    },
    {
      name: "Vasu Garg",
      role: "Convenor / Core Team",
      bio: "Vasu Garg is an MBA final-year student at IILM University, Greater Noida, with a passion for learning, storytelling, and bringing people together. He serves as the Student Regional Leader for Central and South Asia under the PRME 2026 mandate and actively contributes to student-led initiatives, publications, and institutional events. Curious by nature and driven by purpose, Vasu enjoys turning ideas into meaningful experiences and believes in growing through collaboration, creativity, and continuous learning.",
      image: "/convenor1.jpeg"
    },
    {
      name: "Rai Guru Raj",
      role: "Convenor / Core Team",
      bio: "MBA final-year student known for his leadership, enthusiasm, and willingness to take responsibility. As the President of Aikyam Club, he actively leads initiatives and brings people together. Enjoys exploring new experiences and taking on challenges that help him learn, grow, and contribute to the community.",
      image: "/convenor2.jpeg"
    }
  ];

  return (
    <div className="pt-40 pb-24 bg-transparent min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <div className="text-xs font-mono font-bold tracking-[0.45em] uppercase text-red-600 mb-4">THE PEOPLE BEHIND THE MOMENT</div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 uppercase">Meet the <span className="text-blue-800">Team</span></h2>
          <div className="h-1 w-24 bg-red-600 mx-auto rounded mb-8"></div>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed font-medium">
            The dedicated minds working behind the scenes to bring Momentum 2026 to life.
          </p>
        </motion.div>

        {/* Faculty Conveners */}
        <section className="mb-24 relative">
          <div className="absolute inset-0 bg-blue-800/5 -skew-y-3 z-0"></div>
          <div className="relative z-10 py-12">
            <h3 className="text-3xl font-black text-slate-800 text-center mb-12 uppercase tracking-tight">Faculty <span className="text-red-600">Conveners</span></h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {facultyConveners.map((person, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100 text-center relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-800 to-red-600"></div>
                  <div className="w-32 h-32 bg-slate-100 rounded-full mx-auto mb-6 overflow-hidden border-4 border-white shadow-lg z-10 relative">
                    <img src={person.image} alt={person.name} className="w-full h-full object-cover object-top" onError={(e) => { e.target.src = 'https://ui-avatars.com/api/?name=' + person.name; }} />
                  </div>
                  <h4 className="text-xl font-black text-slate-900 mb-2 uppercase">{person.name}</h4>
                  <p className="inline-block bg-red-50 text-red-600 font-bold px-3 py-1 rounded-full text-xs tracking-widest">{person.role}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Convenors */}
        <section>
          <h3 className="text-3xl font-black text-slate-800 text-center mb-12 uppercase tracking-tight">Student <span className="text-blue-800">Leadership</span></h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {convenors.map((person, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-3xl shadow-md border border-slate-100 overflow-hidden flex flex-col sm:flex-row group"
              >
                <div className="sm:w-2/5 h-72 sm:h-auto overflow-hidden relative">
                  <div className="absolute inset-0 bg-blue-900/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                  <img 
                    src={person.image} 
                    alt={person.name} 
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-8 sm:w-3/5 flex flex-col justify-center">
                  <h4 className="text-2xl font-black text-slate-900 mb-2 uppercase">{person.name}</h4>
                  <p className="text-red-600 font-bold text-sm mb-4 uppercase tracking-wider">{person.role}</p>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {person.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
