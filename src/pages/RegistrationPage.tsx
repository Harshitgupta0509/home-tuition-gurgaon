import React from 'react';
import { motion } from 'motion/react';
import { User, School, MapPin, GraduationCap, Phone, Mail, ShieldCheck, Star, Building2, Clock } from 'lucide-react';

const RegistrationPage = () => {
  return (
    <div className="max-w-6xl mx-auto py-12 px-8">
      <div className="mb-16">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-primary text-5xl font-black tracking-tighter mb-4"
        >
          Start Your Academic Journey
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="text-on-surface-variant text-lg max-w-2xl font-medium"
        >
          Connect with elite educators in our curated "Academic Atelier." Our registration process focuses on personalized learning environments for Gurgaon's residential clusters.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-12">
          {/* Personal Info */}
          <section className="bg-surface-container-lowest p-10 rounded-[3rem] shadow-sm">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-primary-fixed rounded-2xl flex items-center justify-center">
                <User className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-2xl font-black text-primary tracking-tight">Personal Info</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-xs font-black text-primary uppercase tracking-widest ml-1">Full Name</label>
                <input className="w-full bg-surface-container-highest border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary/20 placeholder:text-outline font-bold" placeholder="e.g. Advait Sharma" type="text"/>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-primary uppercase tracking-widest ml-1">Grade/Class</label>
                <select className="w-full bg-surface-container-highest border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary/20 text-on-surface font-bold appearance-none">
                  <option>Select Grade</option>
                  <option>Class 9</option>
                  <option>Class 10</option>
                  <option>Class 11 (Science)</option>
                  <option>Class 12 (Science)</option>
                </select>
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-xs font-black text-primary uppercase tracking-widest ml-1">School Name</label>
                <input className="w-full bg-surface-container-highest border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary/20 font-bold" placeholder="e.g. The Heritage School, Gurgaon" type="text"/>
              </div>
            </div>
          </section>

          {/* Contact Info */}
          <section className="bg-surface-container-low p-10 rounded-[3rem]">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-secondary-fixed rounded-2xl flex items-center justify-center">
                <Phone className="w-6 h-6 text-secondary" />
              </div>
              <h2 className="text-2xl font-black text-primary tracking-tight">Contact Info</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-black text-primary uppercase tracking-widest ml-1">Father/Guardian Name</label>
                <input className="w-full bg-surface-container-highest border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary/20 font-bold" type="text"/>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-primary uppercase tracking-widest ml-1">Mobile Number</label>
                <div className="relative">
                  <input className="w-full bg-surface-container-highest border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary/20 font-bold" placeholder="+91 00000 00000" type="tel"/>
                  <button className="absolute right-2 top-2 bottom-2 bg-primary text-white px-4 rounded-xl text-[10px] font-black uppercase tracking-widest">Verify</button>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-primary uppercase tracking-widest ml-1">OTP Code</label>
                <input className="w-full bg-surface-container-highest border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary/20 font-bold" placeholder="Enter 6-digit code" type="text"/>
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-xs font-black text-primary uppercase tracking-widest ml-1">Email Address</label>
                <input className="w-full bg-surface-container-highest border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary/20 font-bold" placeholder="name@domain.com" type="email"/>
              </div>
            </div>
          </section>

          {/* Address */}
          <section className="bg-surface-container-lowest p-10 rounded-[3rem] shadow-sm">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-tertiary-fixed rounded-2xl flex items-center justify-center">
                <MapPin className="w-6 h-6 text-tertiary" />
              </div>
              <h2 className="text-2xl font-black text-primary tracking-tight">Gurgaon Address</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-2">
                <label className="text-xs font-black text-primary uppercase tracking-widest ml-1">House/Flat No</label>
                <input className="w-full bg-surface-container-highest border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary/20 font-bold" type="text"/>
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-black text-primary uppercase tracking-widest ml-1">Society/Building Name</label>
                <input className="w-full bg-surface-container-highest border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary/20 font-bold" type="text"/>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-primary uppercase tracking-widest ml-1">Sector</label>
                <input className="w-full bg-surface-container-highest border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary/20 font-bold" placeholder="e.g. Sector 54" type="text"/>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-primary uppercase tracking-widest ml-1">Landmark</label>
                <input className="w-full bg-surface-container-highest border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary/20 font-bold" type="text"/>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-primary uppercase tracking-widest ml-1">Pincode</label>
                <input className="w-full bg-surface-container-highest border-none rounded-2xl p-4 focus:ring-2 focus:ring-primary/20 font-bold" placeholder="122001" type="text"/>
              </div>
            </div>
          </section>

          <div className="flex flex-col md:flex-row items-center justify-between gap-8 p-4">
            <p className="text-xs text-on-surface-variant max-w-xs font-bold leading-relaxed">
              By completing this registration, you agree to our <a className="text-primary underline" href="#">Tutor Guidelines</a> and <a className="text-primary underline" href="#">Safety Standards</a>.
            </p>
            <button className="academic-gradient text-white w-full md:w-auto px-16 py-6 rounded-[2rem] font-black text-xl shadow-2xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
              Complete Registration
            </button>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-primary text-white p-10 rounded-[3rem] overflow-hidden relative shadow-xl">
            <div className="relative z-10">
              <h3 className="text-2xl font-black mb-8 tracking-tight">Why Home Tuition Gurgaon?</h3>
              <ul className="space-y-10">
                {[
                  { icon: ShieldCheck, title: 'Expert Verification', desc: 'Every tutor undergoes strict background checks and demo trials.' },
                  { icon: Building2, title: 'Hyper-Local Experts', desc: 'Tutors who understand the specific curriculum of Gurgaon\'s top schools.' },
                  { icon: GraduationCap, title: 'Academic Atelier', desc: 'A customized learning environment tailored to your pace.' }
                ].map((item, i) => (
                  <li key={i} className="flex gap-4">
                    <item.icon className="w-6 h-6 text-tertiary-fixed shrink-0" />
                    <div>
                      <p className="font-black text-lg mb-1">{item.title}</p>
                      <p className="text-sm font-medium opacity-70 leading-relaxed">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-16 -right-16 opacity-5"
            >
              <GraduationCap className="w-64 h-64" />
            </motion.div>
          </div>

          <div className="bg-surface-container p-8 rounded-[3rem] border border-outline-variant/10">
            <img 
              src="https://picsum.photos/seed/safety/400/300" 
              alt="Safety" 
              className="w-full h-48 object-cover rounded-[2rem] mb-8 shadow-sm"
              referrerPolicy="no-referrer"
            />
            <h4 className="text-xl font-black text-primary mb-3 tracking-tight">Our Safety Promise</h4>
            <p className="text-sm text-on-surface-variant font-medium leading-relaxed">We prioritize student safety above all. Verified identity and continuous feedback monitoring are part of our core philosophy.</p>
          </div>

          <div className="bg-tertiary-fixed text-on-tertiary-fixed p-10 rounded-[3rem] shadow-lg shadow-tertiary/10">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-60 mb-3">Need Assistance?</p>
            <p className="text-2xl font-black mb-6 tracking-tight">Talk to an Academic Advisor</p>
            <a className="flex items-center gap-3 font-black text-2xl hover:translate-x-1 transition-transform" href="tel:+911244567890">
              <Phone className="w-8 h-8" />
              +91 124 4567 890
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegistrationPage;
