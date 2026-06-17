import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import {
  CheckCircle,
  Zap,
  Layout,
  ChevronRight,
  Star,
  Activity,
  ArrowRight,
  Shield,
  Moon,
  Sun,
} from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const handleCTA = () => {
    if (user) {
      navigate('/dashboard');
    } else {
      navigate('/register');
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <div className="min-h-screen bg-surface text-foreground flex flex-col font-sans overflow-x-hidden relative">
      <div className="absolute top-[-10%] left-[-20%] w-[60vw] h-[60vw] rounded-full bg-primary/10 blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-20%] w-[60vw] h-[60vw] rounded-full bg-accent/10 blur-[150px] pointer-events-none"></div>

      <header className="glass-panel sticky top-0 z-50 bg-surface/85 backdrop-blur-md border-x-0 border-t-0 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => navigate('/')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center font-bold text-white shadow-lg shadow-primary/20">
              T
            </div>
            <span className="font-bold text-2xl tracking-tight text-foreground">
              Task<span className="text-primary">ly</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-muted">
            <a href="#features" className="hover:text-foreground transition">Features</a>
            <a href="#testimonials" className="hover:text-foreground transition">Testimonials</a>
            <a href="#pricing" className="hover:text-foreground transition">Pricing</a>
          </nav>

          <div className="flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl border border-border hover:bg-card-hover text-muted hover:text-foreground transition"
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            {user ? (
              <button
                onClick={() => navigate('/dashboard')}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-accent font-semibold text-sm text-white hover:from-primary-hover hover:to-accent-hover shadow-md shadow-primary/10 transition-all flex items-center space-x-1.5"
              >
                <span>Go to Dashboard</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <>
                <button
                  onClick={() => navigate('/login')}
                  className="px-4 py-2 text-sm font-semibold text-muted hover:text-foreground transition"
                >
                  Log In
                </button>
                <button
                  onClick={() => navigate('/register')}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-accent font-semibold text-sm text-white hover:from-primary-hover hover:to-accent-hover shadow-md shadow-primary/10 transition-all flex items-center space-x-1.5"
                >
                  <span>Sign Up</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <section className="relative pt-20 pb-24 md:pt-28 md:pb-32 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col space-y-6 text-left"
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-card-hover border border-border w-fit">
              <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-pulse"></span>
              <span className="text-xs font-semibold text-muted">SaaS Task Management Platform v1.0</span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-foreground tracking-tight leading-tight">
              Organize your projects <br />
              <span className="gradient-text">effortlessly.</span>
            </h2>
            <p className="text-muted text-lg max-w-xl">
              Track tasks, update status lanes in real-time, analyze performance analytics, and manage productivity with our beautiful, glassmorphic workspace interface.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button
                onClick={handleCTA}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold shadow-lg shadow-primary/20 hover:from-primary-hover hover:to-accent-hover transition flex items-center justify-center space-x-2 group"
              >
                <span>Get Started Free</span>
                <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="#features"
                className="px-8 py-4 rounded-xl bg-card-hover hover:bg-card-hover text-foreground font-semibold border border-border transition flex items-center justify-center"
              >
                Learn More
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center items-center"
          >
            <div className="absolute w-[80%] h-[80%] bg-primary/10 rounded-full blur-[60px] pointer-events-none"></div>
            <div className="w-full max-w-lg glass-panel p-6 rounded-2xl relative border-border overflow-hidden shadow-2xl">
              <div className="flex items-center space-x-2 mb-4 border-b border-border pb-3">
                <span className="w-3 h-3 rounded-full bg-rose-500"></span>
                <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                <span className="text-xs text-subtle ml-4 font-mono">localhost:5173/dashboard</span>
              </div>
              <div className="grid grid-cols-4 gap-4">
                <div className="col-span-1 space-y-2.5">
                  <div className="h-6 w-full rounded bg-card-hover"></div>
                  <div className="h-5 w-[80%] rounded bg-card-hover"></div>
                  <div className="h-5 w-[90%] rounded bg-card-hover"></div>
                  <div className="h-5 w-[70%] rounded bg-primary/20 border border-primary/10"></div>
                </div>
                <div className="col-span-3 space-y-4">
                  <div className="h-20 w-full rounded bg-gradient-to-r from-primary/10 to-accent/10 border border-border p-3 flex flex-col justify-between">
                    <div className="h-4 w-1/2 rounded bg-card-hover"></div>
                    <div className="h-6 w-[80%] rounded bg-card-hover"></div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="h-28 rounded bg-card-hover border border-border p-3 flex flex-col justify-between">
                      <span className="h-3 w-8 bg-amber-500/20 text-amber-400 rounded-full inline-block text-[8px] px-1 font-semibold">PENDING</span>
                      <div className="space-y-1.5">
                        <div className="h-3 w-full rounded bg-card-hover"></div>
                        <div className="h-2.5 w-2/3 rounded bg-card-hover"></div>
                      </div>
                    </div>
                    <div className="h-28 rounded bg-card-hover border border-border p-3 flex flex-col justify-between">
                      <span className="h-3 w-12 bg-sky-500/20 text-sky-400 rounded-full inline-block text-[8px] px-1 font-semibold">IN PROGRESS</span>
                      <div className="space-y-1.5">
                        <div className="h-3 w-full rounded bg-card-hover"></div>
                        <div className="h-2.5 w-1/2 rounded bg-card-hover"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="features" className="py-24 bg-card-hover border-y border-border px-6 relative">
        <div className="max-w-7xl mx-auto text-center space-y-16">
          <div className="space-y-4">
            <span className="text-xs font-bold text-primary uppercase tracking-widest">Core Capabilities</span>
            <h3 className="text-3xl md:text-4xl font-extrabold text-foreground">Streamline work, hit milestones.</h3>
            <p className="text-muted max-w-xl mx-auto text-sm sm:text-base">
              Packed with powerful features to manage work in grid layouts, list formats, or interactive drag-and-drop Kanban boards.
            </p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid md:grid-cols-3 gap-8"
          >
            <motion.div variants={itemVariants} className="glass-panel p-8 rounded-2xl border-border text-left flex flex-col justify-between hover:border-primary/30 transition-all duration-300 relative group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-xl group-hover:bg-primary/10 transition-colors"></div>
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20 text-primary">
                  <Layout className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-foreground">Interactive Workspace</h4>
                <p className="text-muted text-sm">
                  Switch cleanly between Kanban boards, structured table lists, or simple lists. Create and modify details instantly.
                </p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="glass-panel p-8 rounded-2xl border-border text-left flex flex-col justify-between hover:border-accent/30 transition-all duration-300 relative group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-full blur-xl group-hover:bg-accent/10 transition-colors"></div>
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center border border-accent/20 text-accent">
                  <Zap className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-foreground">Real-Time Sync</h4>
                <p className="text-muted text-sm">
                  Powered by WebSockets. Any task creation, updates, deletions, or status lane movements sync instantly across all browser sessions.
                </p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="glass-panel p-8 rounded-2xl border-border text-left flex flex-col justify-between hover:border-secondary/30 transition-all duration-300 relative group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/5 rounded-full blur-xl group-hover:bg-secondary/10 transition-colors"></div>
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center border border-secondary/20 text-secondary">
                  <Activity className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-foreground">Advanced Analytics</h4>
                <p className="text-muted text-sm">
                  Get visual progress updates. Real-time statistics, pie distribution, priority logs, and weekly performance charts at your disposal.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section id="testimonials" className="py-24 px-6 max-w-7xl mx-auto w-full">
        <div className="text-center space-y-16">
          <div className="space-y-4">
            <span className="text-xs font-bold text-accent uppercase tracking-widest">Feedback</span>
            <h3 className="text-3xl md:text-4xl font-extrabold text-foreground">Loved by creators worldwide.</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                text: "Taskly transformed our project flows. The drag & drop Kanban combined with live status changes made task tracking actual fun.",
                author: "Sarah Connor",
                role: "Product Lead, Cyberdyne",
                stars: 5,
              },
              {
                text: "The glassmorphic dashboard looks incredibly premium. Having visual analytics cards and Recharts progress graphs helps keep the team on target.",
                author: "Bruce Wayne",
                role: "Operations Director, Wayne Ent.",
                stars: 5,
              },
              {
                text: "Standout integration with socket.io. I leave two browser sessions open and tasks sync instantly without requiring annoying refreshes.",
                author: "Tony Stark",
                role: "Founder, Stark Industries",
                stars: 5,
              },
            ].map((t, idx) => (
              <div key={idx} className="glass-panel p-8 rounded-2xl border-border text-left flex flex-col justify-between space-y-6 hover:bg-card-hover transition">
                <div className="flex space-x-1">
                  {[...Array(t.stars)].map((_, i) => (
                    <Star key={i} className="w-4.5 h-4.5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted italic text-sm">"{t.text}"</p>
                <div className="border-t border-border pt-4">
                  <p className="text-sm font-semibold text-foreground">{t.author}</p>
                  <p className="text-xs text-primary">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="py-24 bg-card-hover border-t border-border px-6 relative">
        <div className="max-w-7xl mx-auto text-center space-y-16">
          <div className="space-y-4">
            <span className="text-xs font-bold text-secondary uppercase tracking-widest">Pricing Tiers</span>
            <h3 className="text-3xl md:text-4xl font-extrabold text-foreground">Transparent SaaS Pricing</h3>
            <p className="text-muted max-w-xl mx-auto text-sm sm:text-base">
              Get full access to the board, lists, metrics, settings, and socket sync options. Select a plan.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <div className="glass-panel p-8 rounded-2xl border-border text-left flex flex-col justify-between space-y-8 relative hover:border-border transition">
              <div className="space-y-4">
                <h4 className="text-lg font-bold text-foreground">Starter Free</h4>
                <p className="text-muted text-xs">Best for individual task tracking and logs.</p>
                <div className="text-3xl font-extrabold text-foreground">
                  $0 <span className="text-xs font-normal text-subtle">/ forever</span>
                </div>
                <ul className="space-y-3.5 text-xs text-muted border-t border-border pt-6">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    <span>Single-user protected login</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    <span>Complete Task CRUD operations</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    <span>List, Grid, and Kanban board views</span>
                  </li>
                  <li className="flex items-center space-x-2 text-subtle line-through">
                    <Shield className="w-4 h-4" />
                    <span>Real-time WebSocket synchronization</span>
                  </li>
                </ul>
              </div>
              <button
                onClick={handleCTA}
                className="w-full py-3 rounded-xl bg-card-hover hover:bg-card-hover text-foreground font-semibold border border-border transition"
              >
                Join Free
              </button>
            </div>

            <div className="glass-panel p-8 rounded-2xl border-2 border-primary/40 text-left flex flex-col justify-between space-y-8 relative hover:border-primary transition shadow-2xl">
              <span className="absolute top-[-14px] right-6 px-3 py-1 rounded-full bg-primary text-[10px] font-extrabold uppercase tracking-wide text-white">
                RECOMMENDED
              </span>
              <div className="space-y-4">
                <h4 className="text-lg font-bold text-foreground">Premium Pro</h4>
                <p className="text-primary text-xs">Ideal for full power SaaS workspace sync.</p>
                <div className="text-3xl font-extrabold text-foreground">
                  $9 <span className="text-xs font-normal text-muted">/ month</span>
                </div>
                <ul className="space-y-3.5 text-xs text-muted border-t border-primary/20 pt-6">
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span>All Free Tier features</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span>Unlimited Task creation</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span>Real-time WebSocket synchronization</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    <span>Recharts interactive analytics dashboard</span>
                  </li>
                </ul>
              </div>
              <button
                onClick={handleCTA}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-primary to-accent hover:from-primary-hover hover:to-accent-hover text-white font-semibold shadow-lg shadow-primary/20 transition"
              >
                Go Pro Now
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="glass-panel border-x-0 border-b-0 bg-surface py-12 px-6 border-t border-border">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
          <div className="space-y-4 col-span-2">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-accent flex items-center justify-center font-bold text-white shadow-lg shadow-primary/10">
                T
              </div>
              <span className="font-bold text-lg text-foreground">
                Task<span className="text-primary">ly</span>
              </span>
            </div>
            <p className="text-muted text-xs max-w-sm">
              Build projects, align priorities, and track milestones with the ultimate responsive glassmorphic task management workspace.
            </p>
          </div>
          <div>
            <h5 className="font-bold text-xs uppercase tracking-widest text-muted mb-4">Product</h5>
            <ul className="space-y-2 text-xs text-muted">
              <li><a href="#features" className="hover:text-foreground transition">Features</a></li>
              <li><a href="#testimonials" className="hover:text-foreground transition">Testimonials</a></li>
              <li><a href="#pricing" className="hover:text-foreground transition">Pricing</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-xs uppercase tracking-widest text-muted mb-4">Account</h5>
            <ul className="space-y-2 text-xs text-muted">
              <li><button type="button" onClick={() => navigate('/login')} className="hover:text-foreground transition">Log In</button></li>
              <li><button type="button" onClick={() => navigate('/register')} className="hover:text-foreground transition">Create Account</button></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-border mt-10 pt-6 text-center text-xs text-subtle">
          <p>&copy; {new Date().getFullYear()} Taskly Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
