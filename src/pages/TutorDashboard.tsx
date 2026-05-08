import React from 'react';
import { motion } from 'motion/react';
import { IndianRupee, Users, Calendar, CheckSquare, Star, TrendingUp, Clock, MapPin, ChevronRight, Award } from 'lucide-react';
import { cn } from '../lib/utils';

const TutorDashboard = () => {
  return (
    <div className="max-w-7xl mx-auto">
      <header className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-5xl font-black text-primary tracking-tighter mb-2">Tutor Console</h2>
          <p className="text-on-surface-variant text-lg font-medium">Dr. Arjun, you have 4 sessions scheduled for today.</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-surface-container-low px-6 py-3 rounded-2xl flex items-center gap-3 shadow-sm">
            <Star className="w-5 h-5 text-tertiary fill-current" />
            <span className="text-sm font-black text-primary">4.9 Rating</span>
          </div>
          <div className="bg-secondary text-white px-6 py-3 rounded-2xl flex items-center gap-3 shadow-lg shadow-secondary/20">
            <Award className="w-5 h-5" />
            <span className="text-sm font-black uppercase tracking-widest">Senior Expert</span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-10">
        {/* Stats Row */}
        <div className="col-span-12 grid grid-cols-1 md:grid-cols-4 gap-8 mb-4">
          {[
            { label: 'Total Earnings', value: '₹45,200', sub: '+12% this month', icon: IndianRupee, color: 'text-secondary' },
            { label: 'Active Students', value: '12', sub: '2 new inquiries', icon: Users, color: 'text-primary' },
            { label: 'Hours Taught', value: '148h', sub: 'Last 30 days', icon: Clock, color: 'text-tertiary' },
            { label: 'Success Rate', value: '96%', sub: 'Student satisfaction', icon: TrendingUp, color: 'text-secondary' }
          ].map((stat, i) => (
            <div key={i} className="bg-surface-container-lowest p-8 rounded-[2.5rem] shadow-sm border border-outline-variant/10">
              <div className={cn("w-12 h-12 rounded-2xl bg-surface-container flex items-center justify-center mb-6", stat.color)}>
                <stat.icon className="w-6 h-6" />
              </div>
              <p className="text-xs font-black text-on-surface-variant uppercase tracking-widest mb-1">{stat.label}</p>
              <h3 className="text-3xl font-black text-primary mb-2">{stat.value}</h3>
              <p className="text-[10px] font-bold text-outline uppercase tracking-tighter">{stat.sub}</p>
            </div>
          ))}
        </div>

        <div className="col-span-12 lg:col-span-8 space-y-12">
          {/* Today's Schedule */}
          <section>
            <div className="flex justify-between items-end mb-8">
              <h3 className="text-3xl font-black text-primary tracking-tight">Today's Sessions</h3>
              <button className="text-tertiary text-sm font-black uppercase tracking-widest">Full Calendar</button>
            </div>
            <div className="space-y-6">
              {[
                { time: '04:00 PM', student: 'Aryan Mehta', subject: 'Physics • Grade 12', location: 'DLF Phase 5', status: 'Upcoming', color: 'bg-secondary' },
                { time: '06:00 PM', student: 'Ishani Goel', subject: 'Mathematics • Grade 10', location: 'Sushant Lok 1', status: 'Upcoming', color: 'bg-primary' },
                { time: '08:00 PM', student: 'Kabir Singh', subject: 'Physics • Grade 11', location: 'Golf Course Road', status: 'Upcoming', color: 'bg-tertiary' }
              ].map((session, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ x: 10 }}
                  className="bg-surface-container-lowest p-8 rounded-[2.5rem] flex items-center justify-between shadow-sm border border-outline-variant/10"
                >
                  <div className="flex items-center gap-8">
                    <div className="text-center shrink-0">
                      <p className="text-xs font-black text-on-surface-variant uppercase tracking-widest mb-1">Time</p>
                      <p className="text-xl font-black text-primary">{session.time}</p>
                    </div>
                    <div className="w-[2px] h-12 bg-outline-variant/20" />
                    <div>
                      <h4 className="text-xl font-black text-primary mb-1">{session.student}</h4>
                      <p className="text-sm text-on-surface-variant font-bold mb-2">{session.subject}</p>
                      <div className="flex items-center gap-2 text-[10px] font-black text-outline uppercase tracking-widest">
                        <MapPin className="w-3 h-3" />
                        {session.location}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className={cn("px-4 py-1.5 rounded-full text-[10px] font-black text-white uppercase tracking-widest", session.color)}>
                      {session.status}
                    </span>
                    <button className="w-10 h-10 bg-surface-container rounded-xl flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all">
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Student Performance Tracking */}
          <section>
            <h3 className="text-3xl font-black text-primary tracking-tight mb-8">Student Velocity</h3>
            <div className="bg-surface-container-low rounded-[3rem] p-10">
              <div className="space-y-10">
                {[
                  { name: 'Aryan Mehta', progress: 85, color: 'bg-secondary' },
                  { name: 'Ishani Goel', progress: 92, color: 'bg-primary' },
                  { name: 'Kabir Singh', progress: 78, color: 'bg-tertiary' }
                ].map((student, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-center mb-4">
                      <p className="font-black text-primary">{student.name}</p>
                      <span className="text-xs font-black text-on-surface-variant uppercase tracking-widest">{student.progress}% Syllabus Covered</span>
                    </div>
                    <div className="h-3 bg-surface-container-highest rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${student.progress}%` }}
                        transition={{ duration: 1.5, delay: i * 0.2 }}
                        className={cn("h-full rounded-full", student.color)} 
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-10">
          {/* Quick Actions */}
          <section className="bg-surface-container-high rounded-[3rem] p-10">
            <h3 className="text-xl font-black text-primary mb-8 tracking-tight">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Mark Attendance', icon: CheckSquare, color: 'bg-primary text-white' },
                { label: 'Add Report', icon: TrendingUp, color: 'bg-secondary text-white' },
                { label: 'Schedule Demo', icon: Calendar, color: 'bg-tertiary text-white' },
                { label: 'Message All', icon: Users, color: 'bg-surface-container-lowest text-primary border border-outline-variant/20' }
              ].map((action, i) => (
                <button key={i} className={cn("p-6 rounded-3xl flex flex-col items-center gap-4 transition-transform hover:scale-105 active:scale-95 shadow-sm", action.color)}>
                  <action.icon className="w-6 h-6" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-center leading-tight">{action.label}</span>
                </button>
              ))}
            </div>
          </section>

          {/* New Inquiries */}
          <section className="bg-surface-container-low rounded-[3rem] p-10">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-black text-primary tracking-tight">New Inquiries</h3>
              <span className="bg-error text-white text-[10px] font-black px-2 py-1 rounded-md">2 New</span>
            </div>
            <div className="space-y-6">
              {[
                { name: 'Rohan Varma', grade: 'Class 12', area: 'DLF Phase 1', date: '2h ago' },
                { name: 'Sia Malhotra', grade: 'Class 11', area: 'Palam Vihar', date: '5h ago' }
              ].map((inquiry, i) => (
                <div key={i} className="bg-surface-container-lowest p-6 rounded-[2rem] shadow-sm border border-outline-variant/10">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="font-black text-primary">{inquiry.name}</p>
                      <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">{inquiry.grade} • {inquiry.area}</p>
                    </div>
                    <span className="text-[10px] font-bold text-outline">{inquiry.date}</span>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 py-2.5 bg-primary text-white text-[10px] font-black rounded-xl uppercase tracking-widest">Accept</button>
                    <button className="flex-1 py-2.5 bg-surface-container text-on-surface-variant text-[10px] font-black rounded-xl uppercase tracking-widest">Decline</button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Earnings Chart Placeholder */}
          <section className="academic-gradient p-10 rounded-[3rem] text-white shadow-2xl shadow-primary/20">
            <h3 className="text-xl font-black mb-6 tracking-tight">Earnings Velocity</h3>
            <div className="h-32 flex items-end gap-2 mb-6">
              {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                <motion.div 
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ duration: 1, delay: i * 0.1 }}
                  className="flex-1 bg-white/20 rounded-t-lg hover:bg-white/40 transition-colors cursor-pointer relative group"
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-primary text-[10px] font-black px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                    ₹{h * 100}
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="flex justify-between text-[10px] font-black uppercase tracking-widest opacity-60">
              <span>Mon</span>
              <span>Sun</span>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TutorDashboard;
