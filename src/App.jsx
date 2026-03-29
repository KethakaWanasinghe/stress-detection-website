import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Brain, Music, Database, LineChart, User } from 'lucide-react';

function App() {
  // Animation variants for scroll effects
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <div className="min-h-screen font-sans text-slate-800 bg-slate-50 selection:bg-indigo-100 scroll-smooth">
      
      {/* Navigation */}
      <nav className="fixed w-full top-0 bg-slate-50/80 backdrop-blur-md z-50 border-b border-slate-200/50">
        <div className="p-4 md:p-6 flex justify-between items-center max-w-6xl mx-auto">
          <div className="text-xl font-bold tracking-tighter text-indigo-600">
            StressWatch <span className="text-slate-400 font-medium">| USJP</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-600">
            <a href="#aims" className="hover:text-indigo-600 transition-colors">Objectives</a>
            <a href="#methodology" className="hover:text-indigo-600 transition-colors">Methodology</a>
            <a href="#results" className="hover:text-indigo-600 transition-colors">Results</a>
            <a href="#team" className="hover:text-indigo-600 transition-colors">Team</a>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="max-w-6xl mx-auto px-6 pt-36 pb-20 flex flex-col items-center text-center">
        <motion.div 
          initial="hidden" animate="visible" variants={fadeUp}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-700 text-sm font-medium mb-8"
        >
          <span className="flex h-2 w-2 rounded-full bg-indigo-600"></span>
          Research Group 45
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6 max-w-4xl"
        >
          Exam Stress Detection Using <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-cyan-500">Ultra-Short-Term HRV</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl"
        >
          An innovative framework utilizing consumer wearable data and Lomb-Scargle Periodogram analysis to mitigate acute academic stress through personalized music interventions.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4 w-full px-4 sm:px-0"
        >
          <a href="#results" className="w-full sm:w-auto text-center px-8 py-3 bg-indigo-600 text-white font-medium rounded-lg shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all hover:-translate-y-1">
            Explore Results
          </a>
          <a href="https://github.com/KethakaWanasinghe/Research_G45" target="_blank" rel="noreferrer" className="w-full sm:w-auto text-center px-8 py-3 bg-slate-900 text-white font-medium rounded-lg shadow-lg hover:bg-slate-800 transition-all hover:-translate-y-1">
            View GitHub Repo
          </a>
          <a href="https://research-g45.vercel.app/" target="_blank" rel="noreferrer" className="w-full sm:w-auto text-center px-8 py-3 bg-white text-slate-700 font-medium rounded-lg border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all hover:-translate-y-1">
            View App
          </a>
        </motion.div>
      </section>

      {/* QUICK STATS BANNER */}
      <section className="border-y border-slate-200 bg-white py-10">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-slate-100">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <p className="text-4xl font-black text-indigo-600 mb-2">92.4%</p>
            <p className="text-sm text-slate-500 font-medium">RF Model Accuracy</p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <p className="text-4xl font-black text-cyan-600 mb-2">40s</p>
            <p className="text-sm text-slate-500 font-medium">Optimal Time Window</p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <p className="text-4xl font-black text-indigo-600 mb-2">LSP</p>
            <p className="text-sm text-slate-500 font-medium">Interpolation-Free Math</p>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <p className="text-4xl font-black text-cyan-600 mb-2">30+</p>
            <p className="text-sm text-slate-500 font-medium">Participants Tested</p>
          </motion.div>
        </div>
      </section>

      {/* AIMS AND OBJECTIVES */}
      <section id="aims" className="py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Aims and Objectives</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">Bridging the gap between continuous physiological monitoring and real-time stress mitigation in academic environments.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div variants={fadeUp} className="p-8 bg-white rounded-3xl border border-slate-100 hover:shadow-xl hover:shadow-indigo-50 transition-all">
              <div className="w-14 h-14 bg-rose-100 rounded-2xl flex items-center justify-center text-rose-600 mb-6">
                <Activity size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3">Detect</h3>
              <p className="text-slate-600 leading-relaxed">Identify acute academic stress non-invasively using PPG signals from smart wearables during high-pressure scenarios.</p>
            </motion.div>
            
            <motion.div variants={fadeUp} className="p-8 bg-white rounded-3xl border border-slate-100 hover:shadow-xl hover:shadow-cyan-50 transition-all">
              <div className="w-14 h-14 bg-cyan-100 rounded-2xl flex items-center justify-center text-cyan-600 mb-6">
                <Brain size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3">Analyze</h3>
              <p className="text-slate-600 leading-relaxed">Process ultra-short-term Heart Rate Variability windows using advanced Lomb-Scargle frequency-domain extraction.</p>
            </motion.div>

            <motion.div variants={fadeUp} className="p-8 bg-white rounded-3xl border border-slate-100 hover:shadow-xl hover:shadow-indigo-50 transition-all">
              <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 mb-6">
                <Music size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3">Mitigate</h3>
              <p className="text-slate-600 leading-relaxed">Provide real-time, automated, and personalized music interventions designed to lower stress markers and improve focus.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* METHODOLOGY / PIPELINE */}
      <section id="methodology" className="py-24 bg-white border-y border-slate-100">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">System Methodology</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">A robust full-stack pipeline engineered to handle unevenly sampled wearable data with high precision.</p>
          </motion.div>

          <div className="space-y-6 max-w-4xl mx-auto">
            {[
              { step: "01", title: "Data Collection", desc: "Gathering raw physiological data from student Apple Watches during baseline and active exam phases." },
              { step: "02", title: "Signal Cleaning", desc: "Filtering noise and isolating the data into optimized 40-second ultra-short-term windows for rapid analysis." },
              { step: "03", title: "LSP Feature Extraction", desc: "Utilizing the Lomb-Scargle Periodogram (instead of standard FFT) to accurately extract frequency-domain features from unevenly sampled time-series data." },
              { step: "04", title: "Machine Learning", desc: "Passing the extracted features through a trained Random Forest classifier to determine real-time binary stress states." },
              { step: "05", title: "Intervention Engine", desc: "Triggering the React frontend to deliver personalized audio therapy based on user preferences immediately upon stress detection." }
            ].map((item, index) => (
              <motion.div key={index} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} 
                className="flex flex-col md:flex-row gap-6 bg-slate-50 p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm items-start md:items-center"
              >
                <div className="text-4xl font-black text-indigo-200">{item.step}</div>
                <div>
                  <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                  <p className="text-slate-600">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* RESULTS SECTION */}
      <section id="results" className="py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Architecture & Results</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">Empirical validation of our ultra-short-term Random Forest model and Explainable AI feature importance.</p>
          </motion.div>

            {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-8"></div> */}
              {/* Architecture Diagram */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mt-16 max-w-4xl mx-auto bg-slate-50 p-8 rounded-3xl border border-slate-200 shadow-sm">
                <h3 className="text-2xl font-bold mb-6 text-center">System Architecture</h3>
                <div className="w-full rounded-xl overflow-hidden flex items-center justify-center bg-white p-4 border border-slate-100">
                  <img src="/system-architecture.png" alt="System Architecture" className="max-w-full h-auto rounded-lg shadow-sm" />
                </div>
              </motion.div>
            <br />  
          

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">


            {/* Optimization Curve */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-white rounded-3xl p-6 border border-slate-200 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold mb-4 text-center">Time Window Optimization</h3>
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-50 border border-slate-100 flex items-center justify-center">
                <img src="/optimization-curve.png" alt="Time Window Accuracy Graph" className="w-full h-full object-contain p-2" />
              </div>
              <p className="text-sm text-slate-500 mt-4 text-center">Peak classification accuracy of 92.4% achieved at the 40-second evaluation window.</p>
            </motion.div>

            {/* Feature Importance */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-white rounded-3xl p-6 border border-slate-200 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold mb-4 text-center">Explainable AI (XAI)</h3>
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-slate-50 border border-slate-100 flex items-center justify-center">
                <img src="/feature-importance.png" alt="Feature Importance Bar Chart" className="w-full h-full object-contain p-2" />
              </div>
              <p className="text-sm text-slate-500 mt-4 text-center">The model autonomously prioritized biological vagal tone markers (RMSSD, SD1, LSP_HF).</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* APP SHOWCASE */}
      <section id="demo" className="py-24 bg-white border-y border-slate-100">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">The StressWatch Platform</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">A seamless, cloud-based React interface delivering real-time inferences and personalized music therapy.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="w-full max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-800 bg-slate-900">
             <img src="/app-screenshot.webp" alt="StressWatch Dashboard" className="w-full h-auto opacity-95 hover:opacity-100 transition-opacity" />
          </motion.div>
        </div>
      </section>

      {/* MEET THE TEAM */}
      <section id="team" className="py-24 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Our Research Team</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">University of Sri Jayewardenepura, Faculty of Technology.</p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              { name: "W.T.K Wanasinghe", role: "Software Technology", id: "ICT/21/939", image: "/kethaka.png" },
              { name: "E.D.N. Jayamal", role: "Software Technology", id: "ICT/21/857", image: "/jayamal.jpeg" },
              { name: "H.M.D. Prasaditha", role: "Software Technology", id: "ICT/21/901", image: "/prasaditha.jpeg" },
              { name: "Dr. Pulasthi Gunawardhana", role: "Supervisor", id: "Faculty of Technology", image: "/pulasthi.jpg" },
              { name: "Mr. Akalanka Panapitiya", role: "Co-Supervisor", id: "Faculty of Technology", image: "/akalanka.jpg" }
            ].map((member, idx) => (
              <motion.div key={idx} variants={fadeUp} className="bg-slate-800 p-6 rounded-2xl border border-slate-700 flex flex-col items-center text-center">
                <div className="w-32 h-32 bg-slate-700 rounded-full flex items-center justify-center mb-4 overflow-hidden border-2 border-slate-600">
                  {member.image ? (
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                  ) : (
                    <User size={32} className="text-slate-400" />
                  )}
                </div>
                <h4 className="text-lg font-bold">{member.name}</h4>
                <p className="text-indigo-400 text-sm mb-2">{member.role}</p>
                <p className="text-slate-500 text-xs">{member.id}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-400 py-12 text-center text-sm">
        <p>© 2026 Research Group 45, Faculty of Technology, University of Sri Jayewardenepura.</p>
      </footer>
    </div>
  );
}

export default App;