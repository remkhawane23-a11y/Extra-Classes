import { Search, BookOpen, Video, Calendar, Award, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function HowItWorks() {
  const steps = [
    {
      icon: Search,
      title: 'Find Your Perfect Match',
      desc: 'Browse through our curated list of expert tutors. Filter by subject, price, rating, and availability to find someone who fits your learning style.',
      color: 'bg-blue-50 text-blue-600',
    },
    {
      icon: Calendar,
      title: 'Book a Session',
      desc: 'Choose a time that works for you. Our real-time calendar integration makes booking seamless and hassle-free.',
      color: 'bg-emerald-50 text-emerald-600',
    },
    {
      icon: Video,
      title: 'Learn in Real-Time',
      desc: 'Join your session in our interactive virtual classroom. Use whiteboard, screen sharing, and high-quality video to learn effectively.',
      color: 'bg-amber-50 text-amber-600',
    },
    {
      icon: Award,
      title: 'Achieve Your Goals',
      desc: 'Track your progress, complete assignments, and get certificates. Watch your grades and confidence soar.',
      color: 'bg-purple-50 text-purple-600',
    },
  ];

  return (
    <div className="pt-32 pb-20">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6"
          >
            <BookOpen className="w-4 h-4" />
            <span>Simple 4-Step Process</span>
          </motion.div>
          <h1 className="text-5xl font-display font-extrabold text-slate-900 mb-6 leading-tight">
            How Augustine Extra Classes <span className="text-primary">Works</span>
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            We've simplified the tutoring experience to help you focus on what matters most: learning and growing.
          </p>
        </div>
      </section>

      {/* Steps Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-32">
        <div className="space-y-24">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={cn(
                "flex flex-col lg:items-center gap-12",
                i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              )}
            >
              <div className="flex-1">
                <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-current/10", step.color)}>
                  <step.icon className="w-8 h-8" />
                </div>
                <h2 className="text-3xl font-display font-bold text-slate-900 mb-6">
                  <span className="text-primary mr-2">0{i + 1}.</span>
                  {step.title}
                </h2>
                <p className="text-lg text-slate-600 leading-relaxed mb-8">
                  {step.desc}
                </p>
                <ul className="space-y-4">
                  {[1, 2, 3].map((j) => (
                    <li key={j} className="flex items-center gap-3 text-slate-700 font-medium">
                      <CheckCircle2 className="w-5 h-5 text-secondary" />
                      <span>Key benefit or feature point {j}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex-1">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/5 rounded-[2.5rem] rotate-3 -z-10" />
                  <img
                    src={`https://picsum.photos/seed/step${i}/800/600`}
                    alt={step.title}
                    className="rounded-[2.5rem] shadow-2xl border-8 border-white"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl font-display font-extrabold mb-8">
              Start Your Journey Today
            </h2>
            <p className="text-xl text-slate-400 mb-12">
              Join 1k+ students who are already learning with Augustine Extra Classes.
            </p>
            <Link
              to="/signup"
              className="inline-flex items-center justify-center px-10 py-5 rounded-full bg-primary text-white font-bold text-lg hover:bg-primary-hover transition-all shadow-xl shadow-primary/25 active:scale-95 group"
            >
              Get Started Now
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
