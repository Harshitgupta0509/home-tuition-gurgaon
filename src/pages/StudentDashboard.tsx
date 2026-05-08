import React from 'react';
import { motion } from 'motion/react';
import { Star, Video, MessageSquare, Bell, Award, History, CheckCircle2, Users } from 'lucide-react';
import { cn } from '../lib/utils';

const StudentDashboard = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <header className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-5xl font-black text-primary tracking-tighter mb-2">Academic Dashboard</h2>
          <p className="text-on-surface-variant text-lg font-medium">Welcome back, Aryan. You have 2 classes today.</p>
        </div>
        <div className="flex items-center gap-8">
          <div className="relative group cursor-pointer">
            <Bell className="w-7 h-7 text-primary" />
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-error text-white text-[10px] font-black flex items-center justify-center rounded-full border-2 border-surface">2</span>
          </div>
          <div className="h-12 w-[1px] bg-outline-variant/30" />
          <div className="flex items-center gap-3 bg-surface-container-low px-6 py-3 rounded-full shadow-sm">
            <Award className="w-5 h-5 text-tertiary" />
            <span className="text-sm font-black text-primary uppercase tracking-widest">Elite Member</span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-10">
        <div className="col-span-12 lg:col-span-8 space-y-12">
          <section>
            <div className="flex justify-between items-end mb-8">
              <h3 className="text-3xl font-black text-primary tracking-tight">Explore Top Tutors</h3>
              <a className="text-tertiary text-sm font-black hover:underline tracking-widest uppercase" href="#">View Directory</a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { name: 'Dr. Rajesh Khanna', subject: 'Advanced Calculus & Physics', rating: '4.9', reviews: '120+', tag: 'Top Rated', color: 'bg-tertiary-fixed text-on-tertiary-fixed', img: 'https://picsum.photos/seed/tutor1/200/200' },
                { name: 'Mrs. Sunita Rao', subject: 'Biology & Life Sciences', rating: '5.0', reviews: '85', tag: 'Verified Expert', color: 'bg-secondary-fixed text-on-secondary-fixed', img: 'https://picsum.photos/seed/tutor2/200/200' }
              ].map((tutor, i) => (
                <motion.div key={i} whileHover={{ y: -8 }} className="bg-surface-container-lowest rounded-[2.5rem] p-8 shadow-2xl shadow-primary/5 relative overflow-hidden group border border-outline-variant/10">
                  <div className="flex items-start gap-6 mb-8">
                    <img src={tutor.img} alt={tutor.name} className="w-24 h-24 rounded-3xl object-cover grayscale group-hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
                    <div className="flex-1">
                      <span className={cn("inline-block px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-3", tutor.color)}>{tutor.tag}</span>
                      <h4 className="text-xl font-black text-primary leading-tight mb-1">{tutor.name}</h4>
                      <p className="text-sm text-on-surface-variant font-bold">{tutor.subject}</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-1.5">
                      <Star className="w-4 h-4 text-tertiary fill-current" />
                      <span className="text-sm font-black text-primary">{tutor.rating}</span>
                      <span className="text-xs text-on-surface-variant font-bold ml-1">({tutor.reviews})</span>
                    </div>
                    <button className="px-6 py-3 bg-secondary text-white text-xs font-black rounded-2xl hover:shadow-xl hover:shadow-secondary/20 transition-all uppercase tracking-widest">Book Trial</button>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-3xl font-black text-primary tracking-tight mb-8">My Enrolled Tutors</h3>
            <div className="bg-surface-container-low rounded-[3rem] p-6 space-y-4">
              {[
                { name: 'Ananya Kapoor', subject: 'Chemistry', schedule: '4 sessions/week', initial: 'AK', color: 'bg-primary-fixed text-primary' },
                { name: 'Vikram Malhotra', subject: 'Mathematics', schedule: '2 sessions/week', initial: 'VM', color: 'bg-secondary-container text-secondary' }
              ].map((tutor, i) => (
                <div key={i} className="flex items-center justify-between p-6 bg-surface-container-lowest rounded-3xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-5">
                    <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center font-black text-lg", tutor.color)}>{tutor.initial}</div>
                    <div>
                      <p className="font-black text-primary text-lg">{tutor.name}</p>
                      <p className="text-xs text-on-surface-variant font-bold uppercase tracking-widest">{tutor.subject} • {tutor.schedule}</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <button className="p-3 text-primary hover:bg-primary-fixed rounded-2xl transition-all"><MessageSquare className="w-6 h-6" /></button>
                    <button className="p-3 text-primary hover:bg-primary-fixed rounded-2xl transition-all"><Video className="w-6 h-6" /></button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-10">
          <section className="bg-primary p-10 rounded-[3rem] text-white relative overflow-hidden shadow-2xl">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <Users className="w-5 h-5 text-tertiary-fixed" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary-fixed-dim">Parental Portal</span>
              </div>
              <h3 className="text-2xl font-black mb-4 tracking-tight">Monitor Excellence</h3>
              <p className="text-sm opacity-70 mb-8 leading-relaxed font-medium">Parents can now track real-time attendance and academic velocity reports.</p>
              <div className="space-y-4 mb-10">
                <div className="flex justify-between items-center text-xs font-black uppercase tracking-widest">
                  <span>Attendance Rate</span>
                  <span className="text-secondary-fixed">98%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: '98%' }} transition={{ duration: 1.5 }} className="h-full bg-secondary-fixed" />
                </div>
              </div>
              <button className="w-full py-4 bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md rounded-2xl font-black text-sm transition-all uppercase tracking-widest">Invite Parents</button>
            </div>
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-secondary rounded-full blur-3xl opacity-20" />
          </section>

          <section className="bg-surface-container-high rounded-[3rem] p-10">
            <h3 className="text-xl font-black text-primary mb-8 tracking-tight">Upcoming Classes</h3>
            <div className="space-y-8">
              {[
                { day: 'Today', date: '16', time: '4:30 PM - 5:30 PM', subject: 'Organic Chemistry', tutor: 'Ananya Kapoor', color: 'border-secondary' },
                { day: 'Tomorrow', date: '17', time: '5:00 PM - 6:30 PM', subject: 'Integration & Limits', tutor: 'Vikram Malhotra', color: 'border-tertiary', opacity: 'opacity-50' }
              ].map((session, i) => (
                <div key={i} className={cn("flex gap-6", session.opacity)}>
                  <div className="flex flex-col items-center shrink-0">
                    <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-1">{session.day}</p>
                    <p className="text-2xl font-black text-primary">{session.date}</p>
                  </div>
                  <div className={cn("flex-1 bg-surface-container-lowest p-5 rounded-[1.5rem] border-l-4 shadow-sm", session.color)}>
                    <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest mb-2">{session.time}</p>
                    <p className="text-base font-black text-primary mb-1">{session.subject}</p>
                    <p className="text-[10px] text-on-surface-variant font-bold">with {session.tutor}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-surface-container-low rounded-[3rem] p-10">
            <h3 className="text-xl font-black text-primary mb-8 tracking-tight">Weekly Tests</h3>
            <div className="bg-surface-container-lowest rounded-[2rem] p-8 shadow-sm">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-error-container rounded-2xl"><History className="w-6 h-6 text-error" /></div>
                <div>
                  <p className="text-base font-black text-primary">Unit Test: Calculus</p>
                  <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">Due in 2 days</p>
                </div>
              </div>
              <div className="bg-surface-container-low p-4 rounded-2xl flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-secondary" />
                <span className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest">Revision Material Uploaded</span>
              </div>
            </div>
          </section>
        </div>
      </div>

      <section className="mt-16 bg-surface-container-lowest rounded-[4rem] p-12 shadow-2xl shadow-primary/5 border border-outline-variant/10">
        <div className="flex justify-between items-center mb-16">
          <div>
            <h3 className="text-4xl font-black text-primary tracking-tighter mb-2">Academic Journey</h3>
            <p className="text-on-surface-variant text-lg font-medium">Tracking your path to mastery</p>
          </div>
          <div className="flex gap-2 bg-surface-container p-1.5 rounded-full">
            <button className="px-6 py-2.5 text-on-surface-variant font-black text-xs rounded-full uppercase tracking-widest">Month</button>
            <button className="px-6 py-2.5 bg-primary text-white font-black text-xs rounded-full shadow-lg shadow-primary/20 uppercase tracking-widest">Term</button>
          </div>
        </div>
        
        <div className="relative h-2 bg-surface-container-high rounded-full mb-20 flex items-center">
          <motion.div initial={{ width: 0 }} animate={{ width: '66%' }} transition={{ duration: 2 }} className="absolute h-full bg-secondary rounded-full" />
          {[
            { label: 'Baseline Evaluation', pos: '0%', active: true },
            { label: 'Conceptual Foundation', pos: '33%', active: true },
            { label: 'Active Mastery Phase', pos: '66%', active: true, current: true },
            { label: 'Advanced Application', pos: '100%', active: false }
          ].map((step, i) => (
            <div key={i} className="absolute -translate-y-1/2 flex flex-col items-center" style={{ left: step.pos }}>
              {step.current ? (
                <div className="w-10 h-10 bg-white border-4 border-secondary rounded-full shadow-xl flex items-center justify-center"><Star className="w-5 h-5 text-secondary fill-current" /></div>
              ) : (
                <div className={cn("w-6 h-6 rounded-full border-4 border-white shadow-md", step.active ? "bg-secondary" : "bg-surface-container-highest")} />
              )}
              <p className={cn("text-[10px] font-black mt-12 absolute whitespace-nowrap uppercase tracking-widest", step.active ? "text-primary" : "text-outline")}>{step.label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default StudentDashboard;
