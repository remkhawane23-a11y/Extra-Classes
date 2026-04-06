import { SUBJECTS } from '@/constants';
import { Link } from 'react-router-dom';
import { BookOpen, Calculator, Atom, Beaker, Globe, Music, Code, Landmark, Languages, Palette } from 'lucide-react';
import { cn } from '@/lib/utils';

const subjectIcons: Record<string, any> = {
  'Mathematics': Calculator,
  'Physics': Atom,
  'Chemistry': Beaker,
  'Biology': Atom,
  'English': BookOpen,
  'History': Landmark,
  'Computer Science': Code,
  'Economics': Globe,
  'Spanish': Languages,
  'Music': Music,
};

export default function SubjectGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
      {SUBJECTS.map((subject) => {
        const Icon = subjectIcons[subject] || BookOpen;
        return (
          <Link
            key={subject}
            to={`/subjects/${subject.toLowerCase()}`}
            className="group p-8 rounded-3xl bg-white border border-slate-100 text-center hover:border-primary hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300"
          >
            <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/10 transition-colors">
              <Icon className="w-8 h-8 text-slate-400 group-hover:text-primary transition-colors" />
            </div>
            <h3 className="font-bold text-slate-900 group-hover:text-primary transition-colors">{subject}</h3>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-2">120+ Tutors</p>
          </Link>
        );
      })}
    </div>
  );
}
