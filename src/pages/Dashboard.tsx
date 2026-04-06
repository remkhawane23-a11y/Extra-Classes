import { Bell, Search, Calendar, Clock, ArrowRight, Star, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';
import Sidebar from '@/components/Sidebar';
import { MOCK_COURSES } from '@/constants';

export default function Dashboard() {
  return (
    <div className="flex bg-slate-50 min-h-screen">
      <Sidebar />
      
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto">
        {/* Header */}
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-3xl font-display font-bold text-slate-900 mb-2">Welcome back, Alex! 👋</h1>
            <p className="text-slate-500 font-medium">You have 2 sessions scheduled for today.</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search courses..."
                className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 w-64 text-sm"
              />
            </div>
            <button className="w-11 h-11 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-slate-600 hover:text-primary hover:border-primary transition-all relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="w-11 h-11 rounded-xl overflow-hidden border-2 border-white shadow-sm">
              <img src="https://picsum.photos/seed/alex/100/100" alt="User" />
            </div>
          </div>
        </header>

        <div className="grid lg:grid-cols-[1fr_350px] gap-10">
          <div className="space-y-10">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { label: 'Hours Learned', value: '42.5', icon: Clock, color: 'text-blue-600 bg-blue-50' },
                { label: 'Courses Done', value: '12', icon: BookOpen, color: 'text-emerald-600 bg-emerald-50' },
                { label: 'Avg. Score', value: '94%', icon: Star, color: 'text-amber-600 bg-amber-50' },
              ].map((stat, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                  <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center mb-4", stat.color)}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-1">{stat.label}</p>
                  <p className="text-3xl font-display font-black text-slate-900">{stat.value}</p>
                </div>
              ))}
            </div>

            {/* Upcoming Sessions */}
            <section>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-slate-900">Upcoming Sessions</h2>
                <button className="text-sm font-bold text-primary hover:underline">View Calendar</button>
              </div>
              <div className="space-y-4">
                {[
                  { title: 'Advanced Calculus', tutor: 'Dr. Sarah Jenkins', time: '14:00 - 15:00', date: 'Today' },
                  { title: 'Physics Fundamentals', tutor: 'Prof. Michael Chen', time: '10:30 - 11:30', date: 'Tomorrow' },
                ].map((session, i) => (
                  <div key={i} className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between group hover:border-primary transition-colors">
                    <div className="flex items-center gap-5">
                      <div className="w-14 h-14 rounded-2xl bg-slate-50 flex flex-col items-center justify-center text-slate-600">
                        <span className="text-[10px] font-bold uppercase tracking-tighter">{session.date}</span>
                        <Calendar className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 mb-1">{session.title}</h3>
                        <p className="text-sm text-slate-500 font-medium">with {session.tutor} • {session.time}</p>
                      </div>
                    </div>
                    <button className="px-6 py-2.5 bg-slate-900 text-white text-sm font-bold rounded-xl hover:bg-primary transition-all">
                      Join Room
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* Recommended Courses */}
            <section>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-slate-900">Recommended for You</h2>
                <button className="text-sm font-bold text-primary hover:underline">Explore More</button>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                {MOCK_COURSES.map((course) => (
                  <div key={course.id} className="bg-white rounded-3xl border border-slate-100 overflow-hidden group">
                    <div className="aspect-video overflow-hidden">
                      <img src={course.thumbnailUrl} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-5">
                      <h3 className="font-bold text-slate-900 mb-2 line-clamp-1">{course.title}</h3>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 text-accent">
                          <Star className="w-4 h-4 fill-current" />
                          <span className="text-sm font-bold">{course.rating}</span>
                        </div>
                        <button className="text-primary">
                          <ArrowRight className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-8">
            {/* Progress Card */}
            <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl rounded-full -mr-16 -mt-16" />
              <h3 className="text-lg font-bold mb-6 relative z-10">Weekly Progress</h3>
              <div className="space-y-6 relative z-10">
                {[
                  { label: 'Mathematics', progress: 75, color: 'bg-blue-500' },
                  { label: 'Physics', progress: 45, color: 'bg-emerald-500' },
                  { label: 'English', progress: 90, color: 'bg-amber-500' },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-xs font-bold mb-2 uppercase tracking-wider">
                      <span className="text-slate-400">{item.label}</span>
                      <span>{item.progress}%</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.progress}%` }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className={cn("h-full rounded-full", item.color)}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-8 py-3 bg-white/10 hover:bg-white/20 rounded-2xl text-sm font-bold transition-all">
                View Full Report
              </button>
            </div>

            {/* Recent Messages */}
            <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-6">Recent Messages</h3>
              <div className="space-y-6">
                {[
                  { name: 'Dr. Sarah Jenkins', msg: 'Great job on the calculus homework!', time: '2m ago' },
                  { name: 'James Wilson', msg: 'Can we reschedule our session?', time: '1h ago' },
                  { name: 'Support Team', msg: 'Your payment was successful.', time: '3h ago' },
                ].map((chat, i) => (
                  <div key={i} className="flex gap-4 items-start group cursor-pointer">
                    <div className="w-10 h-10 rounded-full overflow-hidden shrink-0">
                      <img src={`https://picsum.photos/seed/chat${i}/100/100`} alt={chat.name} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-0.5">
                        <p className="text-sm font-bold text-slate-900 truncate">{chat.name}</p>
                        <span className="text-[10px] font-bold text-slate-400 uppercase">{chat.time}</span>
                      </div>
                      <p className="text-xs text-slate-500 truncate group-hover:text-slate-700 transition-colors">{chat.msg}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-8 py-3 text-sm font-bold text-primary hover:underline">
                Open Messages
              </button>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
