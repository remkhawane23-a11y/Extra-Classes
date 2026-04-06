import { Star, Users, Clock, ArrowRight } from 'lucide-react';
import { Course } from '@/types';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

interface CourseCardProps {
  course: Course;
  className?: string;
  [key: string]: any;
}

export default function CourseCard({ course, className }: CourseCardProps) {
  return (
    <div className={cn("group bg-white rounded-3xl border border-slate-100 overflow-hidden hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500", className)}>
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={course.thumbnailUrl}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-sm text-primary text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-sm">
            {course.subject}
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-1 text-accent">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-sm font-bold">{course.rating}</span>
          </div>
          <div className="flex items-center gap-1 text-slate-400">
            <Users className="w-4 h-4" />
            <span className="text-sm font-medium">{course.studentCount} students</span>
          </div>
        </div>

        <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors line-clamp-1">
          {course.title}
        </h3>
        
        <p className="text-slate-600 text-sm mb-6 line-clamp-2 leading-relaxed">
          {course.description}
        </p>

        <div className="flex items-center justify-between pt-6 border-t border-slate-50">
          <div className="flex flex-col">
            <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Price</span>
            <span className="text-2xl font-extrabold text-slate-900">${course.price}</span>
          </div>
          <Link
            to={`/courses/${course.id}`}
            className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-900 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-sm"
          >
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
