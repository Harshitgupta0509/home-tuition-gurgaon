import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  CheckSquare, 
  IndianRupee, 
  Bell, 
  Award,
  Menu,
  X,
  ChevronRight,
  LogOut,
  User,
  Star,
  BookOpen
} from 'lucide-react';
import { cn } from './lib/utils';

// Pages
import LandingPage from './pages/LandingPage';
import RegistrationPage from './pages/RegistrationPage';
import StudentDashboard from './pages/StudentDashboard';
import TutorDashboard from './pages/TutorDashboard';
import Logo from './components/Logo';

const Sidebar = () => {
  const location = useLocation();
  const isTutor = location.pathname.includes('tutor');
  
  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: isTutor ? '/tutor-dashboard' : '/student-dashboard' },
    { icon: Users, label: isTutor ? 'My Students' : 'My Tutors', path: '#' },
    { icon: Calendar, label: 'Calendar', path: '#' },
    { icon: CheckSquare, label: 'Class Tracker', path: '#' },
    { icon: IndianRupee, label: 'Earnings', path: '#' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-surface-container-low border-r border-outline-variant/10 p-6 flex flex-col z-50">
      <div className="mb-10 scale-75 -ml-8 origin-left">
        <Logo />
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.label}
            to={item.path}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group",
              location.pathname === item.path 
                ? "bg-surface-container-lowest text-secondary shadow-sm translate-x-1" 
                : "text-on-surface-variant hover:bg-surface-container-high hover:text-primary"
            )}
          >
            <item.icon className={cn(
              "w-5 h-5 transition-transform duration-300 group-hover:scale-110",
              location.pathname === item.path ? "text-secondary" : "text-outline"
            )} />
            <span className="text-sm font-bold">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="mt-auto space-y-6">
        <div className="academic-gradient rounded-2xl p-4 text-white relative overflow-hidden group">
          <div className="relative z-10">
            <p className="text-[10px] font-bold opacity-70 uppercase tracking-widest mb-1">Next Step</p>
            <p className="text-sm font-bold mb-3 leading-tight">Prepare for your mock SAT session.</p>
            <button className="w-full py-2 bg-secondary text-white text-[10px] font-black rounded-lg hover:bg-secondary-container hover:text-on-secondary-container transition-all">
              Schedule Demo
            </button>
          </div>
          <motion.div 
            className="absolute -bottom-4 -right-4 w-16 h-16 bg-white/10 rounded-full blur-xl"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
        </div>

        <div className="flex items-center gap-3 px-2">
          <div className="relative">
            <img 
              src={isTutor ? "https://picsum.photos/seed/tutor/100/100" : "https://picsum.photos/seed/student/100/100"} 
              alt="Profile" 
              className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-secondary border-2 border-white rounded-full" />
          </div>
          <div>
            <p className="text-sm font-black text-primary">{isTutor ? 'Dr. Arjun Singh' : 'Aryan Mehta'}</p>
            <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-tighter">
              {isTutor ? 'Senior Physics Expert' : 'Grade 12 • Science'}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 glass border-b border-outline-variant/10">
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
        <Link to="/">
          <Logo />
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          {['Find Tutors', 'How it Works', 'Our Philosophy', 'Gurgaon Locations'].map((item) => (
            <a key={item} href="#" className="text-sm font-bold text-on-surface-variant hover:text-primary transition-colors relative group">
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Link to="/student-dashboard" className="text-sm font-bold text-on-surface-variant hover:text-primary px-4 py-2">Login</Link>
          <button className="bg-secondary text-white px-6 py-2.5 rounded-full font-black text-sm hover:bg-secondary-container hover:text-on-secondary-container transition-all active:scale-95 shadow-lg shadow-secondary/20">
            Join as Tutor
          </button>
        </div>
      </div>
    </nav>
  );
};

const Layout = ({ children, showSidebar = false }: { children: React.ReactNode, showSidebar?: boolean }) => {
  return (
    <div className="min-h-screen">
      {!showSidebar && <Navbar />}
      {showSidebar && <Sidebar />}
      <main className={cn(showSidebar ? "ml-64 p-8" : "pt-20")}>
        <AnimatePresence mode="wait">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout><LandingPage /></Layout>} />
        <Route path="/register" element={<Layout><RegistrationPage /></Layout>} />
        <Route path="/student-dashboard" element={<Layout showSidebar><StudentDashboard /></Layout>} />
        <Route path="/tutor-dashboard" element={<Layout showSidebar><TutorDashboard /></Layout>} />
      </Routes>
    </Router>
  );
}
