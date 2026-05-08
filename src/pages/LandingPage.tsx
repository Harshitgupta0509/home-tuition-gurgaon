import React from 'react';
import { motion } from 'motion/react';
import { Star, ArrowRight, ShieldCheck, UserSearch, Home, Quote, Globe, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';
import Logo from '../components/Logo';

const LandingPage = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-block py-1 px-4 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-black mb-6 tracking-widest uppercase"
            >
              Premium Tuition in Gurgaon
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-primary text-5xl lg:text-7xl font-black leading-[1.05] tracking-tighter mb-8"
            >
              Redefining <span className="text-secondary italic">Private</span> Education in Gurgaon
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-on-surface-variant text-lg lg:text-xl max-w-xl mb-10 leading-relaxed font-medium"
            >
              The Academic Atelier: A curated ecosystem matching high-caliber educators with students seeking personalized learning environments. We set the gold standard for private home education.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link to="/register" className="bg-secondary text-white px-8 py-4 rounded-2xl font-black text-lg transition-all hover:bg-secondary-container hover:text-on-secondary-container shadow-xl shadow-secondary/20 text-center">
                Find Your Expert Tutor
              </Link>
              <div className="flex gap-2">
                <Link to="/student-dashboard" className="bg-surface-container-lowest border border-outline-variant/30 text-primary px-6 py-4 rounded-2xl font-black transition-all hover:bg-surface-container-high text-center">
                  Students
                </Link>
                <Link to="/tutor-dashboard" className="bg-surface-container-lowest border border-outline-variant/30 text-primary px-6 py-4 rounded-2xl font-black transition-all hover:bg-surface-container-high text-center">
                  Educators
                </Link>
              </div>
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative w-full aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white bg-surface-container">
              <img 
                src="https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?q=80&w=800&auto=format&fit=crop" 
                alt="Indian tutor teaching student at home" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/5" />
            </div>
            
            <motion.div 
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-2xl border border-outline-variant/10 flex items-center gap-4 hidden sm:flex"
            >
              <div className="w-12 h-12 bg-tertiary-fixed rounded-2xl flex items-center justify-center">
                <Star className="w-6 h-6 text-on-tertiary-fixed fill-current" />
              </div>
              <div>
                <p className="text-sm font-black text-primary uppercase">Gold Standard</p>
                <p className="text-xs text-on-surface-variant font-bold">500+ Vetted Educators</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
        
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary-fixed/20 -skew-x-12 translate-x-20 z-0" />
      </section>

      {/* Features Bento Grid */}
      <section className="py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-primary text-4xl lg:text-5xl font-black tracking-tighter mb-6">Why Choose the Academic Atelier?</h2>
              <p className="text-on-surface-variant text-lg font-medium">We move beyond simple tutoring to create a personalized academic roadmap for every student in the Gurgaon district.</p>
            </div>
            <button className="text-tertiary font-black flex items-center gap-2 hover:gap-4 transition-all group">
              Our Philosophy <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: ShieldCheck, title: 'Verified Tutors', desc: 'Every tutor undergoes a rigorous 5-step background and academic proficiency check to ensure the highest quality mentorship.', bg: 'bg-surface-container' },
              { icon: UserSearch, title: 'Personalized Learning', desc: 'Lesson plans are custom-built around the student\'s unique cognitive style, strengths, and specific academic goals.', bg: 'bg-surface-container-low border border-outline-variant/10' },
              { icon: Home, title: 'In-home Convenience', desc: 'No more commuting. Our tutors come to you, creating a safe and focused learning environment within your home.', bg: 'bg-surface-container-highest' }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className={cn("rounded-[2.5rem] p-12 flex flex-col items-start transition-all duration-500", feature.bg)}
              >
                <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-10">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-black text-primary mb-6">{feature.title}</h3>
                <p className="text-on-surface-variant leading-relaxed font-medium">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-20">
            <h2 className="text-primary text-4xl lg:text-5xl font-black tracking-tighter mb-6">Voices of Achievement</h2>
            <p className="text-on-surface-variant text-lg font-medium">Hear from the parents and students who have transformed their grades.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              { 
                name: 'Aryan Sharma', 
                role: 'Grade 12 Student, DLF Phase 5', 
                quote: 'The personalized approach really made a difference. Aryan\'s confidence in Mathematics grew within just a few weeks of starting his sessions.',
                img: 'https://picsum.photos/seed/student1/200/200'
              },
              { 
                name: 'Ananya Iyer', 
                role: 'Parent, Palam Vihar', 
                quote: 'Finding a verified tutor in Gurgaon was so easy. Ananya actually looks forward to her science classes now. The quality of teaching is exceptional.',
                img: 'https://picsum.photos/seed/parent1/200/200'
              }
            ].map((t, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.02 }}
                className="bg-surface-container-lowest p-12 rounded-[3rem] relative overflow-hidden shadow-sm"
              >
                <Quote className="absolute top-8 right-8 w-20 h-20 text-primary/5 -rotate-12" />
                <div className="flex gap-1 mb-8">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 text-tertiary fill-current" />)}
                </div>
                <p className="text-xl italic text-on-surface-variant mb-10 leading-relaxed font-medium">"{t.quote}"</p>
                <div className="flex items-center gap-4">
                  <img src={t.img} alt={t.name} className="w-14 h-14 rounded-2xl object-cover border-2 border-surface" referrerPolicy="no-referrer" />
                  <div>
                    <p className="font-black text-primary">{t.name}</p>
                    <p className="text-sm text-on-surface-variant font-bold">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-8">
          <div className="academic-gradient rounded-[4rem] p-16 md:p-24 text-center relative overflow-hidden shadow-2xl">
            <div className="relative z-10">
              <h2 className="text-white text-4xl md:text-6xl font-black tracking-tighter mb-8">Ready to Elevate Your Academic Journey?</h2>
              <p className="text-primary-fixed-dim text-lg md:text-xl mb-12 max-w-2xl mx-auto font-medium">Join the hundreds of families in Gurgaon who trust our expert home tutors for personalized, result-oriented learning.</p>
              <div className="flex flex-col sm:flex-row justify-center gap-6">
                <Link to="/register" className="bg-secondary text-white px-12 py-5 rounded-2xl font-black text-xl hover:bg-secondary-container hover:text-on-secondary-container transition-all shadow-2xl shadow-black/20">
                  Register as Student Now
                </Link>
                <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-12 py-5 rounded-2xl font-black text-xl hover:bg-white/20 transition-all">
                  Contact Academic Advisor
                </button>
              </div>
            </div>
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-secondary-fixed/10 rounded-full blur-3xl" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-surface-container-low border-t border-outline-variant/10 py-24">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="md:col-span-1 flex flex-col items-start gap-6">
            <Logo />
            <p className="text-on-surface-variant text-sm leading-relaxed font-medium">Redefining private education through curated academic mentorship and localized excellence across the Gurgaon residential hubs.</p>
          </div>
          <div>
            <h5 className="font-black text-primary mb-8 uppercase tracking-widest text-xs">Quick Links</h5>
            <ul className="space-y-4">
              {['Find Tutors', 'How it Works', 'Tutor Guidelines', 'Safety in Gurgaon'].map(link => (
                <li key={link}><a href="#" className="text-on-surface-variant hover:text-primary transition-all font-bold text-sm">{link}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h5 className="font-black text-primary mb-8 uppercase tracking-widest text-xs">Support</h5>
            <ul className="space-y-4">
              {['Contact Support', 'Privacy Policy', 'Terms of Service'].map(link => (
                <li key={link}><a href="#" className="text-on-surface-variant hover:text-primary transition-all font-bold text-sm">{link}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h5 className="font-black text-primary mb-8 uppercase tracking-widest text-xs">Coverage</h5>
            <p className="text-on-surface-variant text-xs mb-6 italic font-medium">Providing expert home tutors in:</p>
            <div className="flex flex-wrap gap-2">
              {['DLF Phase 1-5', 'Sushant Lok', 'Palam Vihar', 'Golf Course Road'].map(area => (
                <span key={area} className="px-3 py-1.5 bg-surface-container-lowest text-on-surface-variant text-[10px] font-black rounded-lg border border-outline-variant/20">{area}</span>
              ))}
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-8 mt-24 pt-12 border-t border-outline-variant/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-outline text-xs font-bold">© 2024 Home Tuition Gurgaon. The Academic Atelier.</p>
          <div className="flex gap-8">
            <a href="#" className="text-outline hover:text-primary transition-colors"><Globe className="w-5 h-5" /></a>
            <a href="#" className="text-outline hover:text-primary transition-colors"><GraduationCap className="w-5 h-5" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
