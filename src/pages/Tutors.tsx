import { useState, useEffect } from 'react';
import { Search, Filter, SlidersHorizontal, MapPin, DollarSign, Star, GraduationCap } from 'lucide-react';
import TutorCard from '@/components/TutorCard';
import { MOCK_TUTORS, SUBJECTS } from '@/constants';
import { cn } from '@/lib/utils';
import { motion } from 'motion/react';
import { firebaseService } from '@/services/firebaseService';
import { Tutor } from '@/types';

export default function Tutors() {
  const [tutors, setTutors] = useState<Tutor[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [priceRange, setPriceRange] = useState(100);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = firebaseService.subscribeToTutors((data) => {
      setTutors(data.length > 0 ? data : MOCK_TUTORS);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const filteredTutors = tutors.filter((tutor) => {
    const matchesSearch = tutor.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         tutor.subjects.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesSubject = selectedSubject === 'All' || tutor.subjects.includes(selectedSubject);
    const matchesPrice = tutor.pricePerHour <= priceRange;
    return matchesSearch && matchesSubject && matchesPrice;
  });

  return (
    <div className="pt-32 pb-20 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-display font-bold text-slate-900 mb-4">Find Your Perfect <span className="text-primary">Tutor</span></h1>
          <p className="text-lg text-slate-600">Browse through our community of certified experts and find the one that fits your learning style.</p>
        </div>

        <div className="grid lg:grid-cols-[300px_1fr] gap-8">
          {/* Filters Sidebar */}
          <aside className="space-y-8">
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
              <div className="flex items-center gap-2 mb-6">
                <SlidersHorizontal className="w-5 h-5 text-primary" />
                <h2 className="font-bold text-slate-900">Filters</h2>
              </div>

              {/* Search */}
              <div className="mb-8">
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Search</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Name or subject..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="mb-8">
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wider">Subject</label>
                <select
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm appearance-none"
                >
                  <option value="All">All Subjects</option>
                  {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              {/* Price Range */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Max Price</label>
                  <span className="text-primary font-bold">${priceRange}/hr</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="100"
                  step="5"
                  value={priceRange}
                  onChange={(e) => setPriceRange(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="flex justify-between mt-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <span>$20</span>
                  <span>$100</span>
                </div>
              </div>

              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedSubject('All');
                  setPriceRange(100);
                }}
                className="w-full py-3 text-sm font-bold text-slate-500 hover:text-primary transition-colors"
              >
                Reset All Filters
              </button>
            </div>

            {/* Why Us Card */}
            <div className="bg-primary rounded-3xl p-6 text-white overflow-hidden relative">
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-8 -mt-8" />
              <h3 className="font-bold mb-4 relative z-10">Why Augustine Extra Classes?</h3>
              <ul className="space-y-4 relative z-10">
                {[
                  { icon: ShieldCheck, text: 'Verified Profiles' },
                  { icon: GraduationCap, text: 'Top Universities' },
                  { icon: Star, text: '4.9/5 Avg Rating' }
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-white/90">
                    <item.icon className="w-4 h-4" />
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Tutors Grid */}
          <main>
            <div className="flex justify-between items-center mb-8">
              <p className="text-slate-500 font-medium">
                Showing <span className="text-slate-900 font-bold">{filteredTutors.length}</span> tutors
              </p>
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-500 font-medium">Sort by:</span>
                <select className="bg-transparent text-sm font-bold text-slate-900 focus:outline-none cursor-pointer">
                  <option>Most Popular</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Top Rated</option>
                </select>
              </div>
            </div>

            {filteredTutors.length > 0 ? (
              <div className="grid sm:grid-cols-2 gap-6">
                {filteredTutors.map((tutor, i) => (
                  <motion.div
                    key={tutor.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <TutorCard tutor={tutor} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-100">
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="w-10 h-10 text-slate-300" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">No tutors found</h3>
                <p className="text-slate-500">Try adjusting your filters or search query to find what you're looking for.</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

function ShieldCheck(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
