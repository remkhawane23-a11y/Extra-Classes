import SubjectGrid from '@/components/SubjectGrid';
import { motion } from 'motion/react';

export default function Subjects() {
  return (
    <div className="pt-32 pb-20 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-display font-extrabold text-slate-900 mb-6"
          >
            Explore <span className="text-primary">Subjects</span>
          </motion.h1>
          <p className="text-xl text-slate-600">
            From core academic subjects to specialized skills, find the perfect tutor for your needs.
          </p>
        </div>

        <SubjectGrid />

        {/* Categories */}
        <div className="mt-24 grid md:grid-cols-2 gap-8">
          <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <h2 className="text-2xl font-display font-bold text-slate-900 mb-6">Academic Excellence</h2>
            <p className="text-slate-600 mb-8 leading-relaxed">
              Master core subjects like Mathematics, Physics, and English with tutors from top universities. Perfect for school and university students.
            </p>
            <ul className="space-y-4">
              {['Exam Preparation', 'Homework Help', 'Concept Mastery'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-slate-700 font-bold">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-slate-900 p-10 rounded-[2.5rem] text-white">
            <h2 className="text-2xl font-display font-bold mb-6">Creative & Technical Skills</h2>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Learn coding, music, art, and languages from industry professionals and native speakers. Build skills for the future.
            </p>
            <ul className="space-y-4">
              {['Project-Based Learning', 'Portfolio Building', 'Practical Skills'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-slate-300 font-bold">
                  <div className="w-2 h-2 rounded-full bg-secondary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
