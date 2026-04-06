import { 
  LayoutDashboard, 
  BookOpen, 
  Calendar, 
  MessageSquare, 
  TrendingUp, 
  Settings, 
  LogOut,
  ChevronRight,
  Bell
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';

export default function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
    { icon: BookOpen, label: 'My Courses', href: '/dashboard/courses' },
    { icon: Calendar, label: 'Schedule', href: '/dashboard/schedule' },
    { icon: MessageSquare, label: 'Messages', href: '/dashboard/messages' },
    { icon: TrendingUp, label: 'Progress', href: '/dashboard/progress' },
  ];

  return (
    <aside className="w-72 bg-white border-r border-slate-100 flex flex-col h-screen sticky top-0">
      <div className="p-8">
        <Link to="/" className="flex items-center space-x-2">
          <div className="bg-primary p-2 rounded-xl">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-display font-bold text-slate-900 tracking-tight text-sm">Augustine Extra Classes</span>
        </Link>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {menuItems.map((item) => (
          <Link
            key={item.label}
            to={item.href}
            className={cn(
              "flex items-center justify-between px-4 py-3.5 rounded-2xl text-sm font-bold transition-all group",
              location.pathname === item.href 
                ? "bg-primary/10 text-primary" 
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
            )}
          >
            <div className="flex items-center gap-3">
              <item.icon className={cn("w-5 h-5 transition-colors", location.pathname === item.href ? "text-primary" : "text-slate-400 group-hover:text-slate-600")} />
              {item.label}
            </div>
            {location.pathname === item.href && <div className="w-1.5 h-1.5 rounded-full bg-primary" />}
          </Link>
        ))}
      </nav>

      <div className="p-4 mt-auto">
        <div className="bg-slate-50 rounded-3xl p-4 mb-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900">Pro Plan</p>
              <p className="text-[10px] text-slate-500 font-medium">Expires in 12 days</p>
            </div>
          </div>
          <button className="w-full py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors">
            Renew Now
          </button>
        </div>

        <div className="space-y-1">
          <Link to="/dashboard/settings" className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors">
            <Settings className="w-5 h-5 text-slate-400" />
            Settings
          </Link>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-red-500 hover:bg-red-50 rounded-2xl transition-colors">
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </div>
    </aside>
  );
}

function Award(props: any) {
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
      <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
      <circle cx="12" cy="8" r="6" />
    </svg>
  );
}
