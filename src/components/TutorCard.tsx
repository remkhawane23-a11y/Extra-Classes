import { Star, ShieldCheck, ArrowRight } from 'lucide-react';
import { Tutor } from '@/types';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

interface TutorCardProps {
  tutor: Tutor;
  className?: string;
  [key: string]: any;
}

export default function TutorCard({ tutor, className }: TutorCardProps) {
  return (
    <div className={cn("group bg-white rounded-2xl border border-slate-100 p-5 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300", className)}>
      <div className="flex gap-5">
        <div className="relative shrink-0">
          <img
            src={tutor.photoUrl}
            alt={tutor.name}
            className="w-20 h-20 rounded-2xl object-cover border-2 border-white shadow-sm"
            referrerPolicy="no-referrer"
          />
          {tutor.isVerified && (
            <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 shadow-sm">
              <ShieldCheck className="w-5 h-5 text-secondary fill-secondary/10" />
            </div>
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start mb-1">
            <h3 className="text-lg font-bold text-slate-900 truncate group-hover:text-primary transition-colors">
              {tutor.name}
            </h3>
            <div className="flex items-center gap-1 bg-accent/10 text-accent px-2 py-0.5 rounded-lg">
              <Star className="w-3 h-3 fill-current" />
              <span className="text-xs font-bold">{tutor.rating}</span>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-1.5 mb-3">
            {tutor.subjects.slice(0, 2).map((subject) => (
              <span key={subject} className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                {subject}
              </span>
            ))}
            {tutor.subjects.length > 2 && (
              <span className="text-[10px] font-bold text-slate-400">+{tutor.subjects.length - 2} more</span>
            )}
          </div>
          
          <p className="text-sm text-slate-600 line-clamp-2 mb-4 leading-relaxed">
            {tutor.bio}
          </p>
        </div>
      </div>

      <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
        <div>
          <span className="text-xl font-extrabold text-slate-900">${tutor.pricePerHour}</span>
          <span className="text-sm text-slate-500 font-medium">/hr</span>
        </div>
        <Link
          to={`/tutors/${tutor.id}`}
          className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:gap-3 transition-all"
        >
          Book Session
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
