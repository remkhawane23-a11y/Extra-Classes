import { useState, useEffect } from 'react';
import { ArrowRight, Star, BookOpen, Clock, Award, Zap } from 'lucide-react';
import Hero from '@/components/Hero';
import TutorCard from '@/components/TutorCard';
import CourseCard from '@/components/CourseCard';
import Pricing from '@/components/Pricing';
import { MOCK_TUTORS, MOCK_COURSES, SUBJECTS } from '@/constants';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { firebaseService } from '@/services/firebaseService';
import { Tutor, Course } from '@/types';

export default function Home() {
  const [tutors, setTutors] = useState<Tutor[]>([]);
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Subscribe to real-time updates
    const unsubscribeTutors = firebaseService.subscribeToTutors((data) => {
      setTutors(data.length > 0 ? data : MOCK_TUTORS);
      setLoading(false);
    });

    const unsubscribeCourses = firebaseService.subscribeToCourses((data) => {
      setCourses(data.length > 0 ? data : MOCK_COURSES);
    });

    return () => {
      unsubscribeTutors();
      unsubscribeCourses();
    };
  }, []);
  return (
    <div className="bg-white">
      <Hero />

      {/* Trust Bar */}
      <div className="py-12 border-y border-slate-100 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-bold text-slate-400 uppercase tracking-widest mb-8">
            Trusted by students from top institutions
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale">
            {['Harvard', 'Stanford', 'Oxford', 'MIT', 'Cambridge'].map((uni) => (
              <span key={uni} className="text-2xl font-display font-black text-slate-900">{uni}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-display font-bold text-slate-900 mb-4">
              Everything You Need to <span className="text-primary">Succeed</span>
            </h2>
            <p className="text-lg text-slate-600">
              Our platform is built to provide the most effective learning experience for students of all levels.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: 'Instant Booking',
                desc: 'Find and book a tutor in less than 2 minutes with our real-time availability system.',
                color: 'bg-blue-50 text-blue-600',
              },
              {
                icon: Award,
                title: 'Verified Experts',
                desc: 'Every tutor undergoes a rigorous background check and academic verification process.',
                color: 'bg-emerald-50 text-emerald-600',
              },
              {
                icon: Clock,
                title: 'Flexible Learning',
                desc: 'Learn at your own pace with recorded sessions and 24/7 access to study materials.',
                color: 'bg-amber-50 text-amber-600',
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl bg-white border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all group"
              >
                <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform", feature.color)}>
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tutor Highlights */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-display font-bold text-slate-900 mb-4">
                Learn from the <span className="text-primary">Best</span>
              </h2>
              <p className="text-lg text-slate-600">
                Our top-rated tutors are ready to help you achieve your academic goals.
              </p>
            </div>
            <Link to="/tutors" className="text-primary font-bold hover:underline flex items-center gap-2">
              View all tutors <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {tutors.slice(0, 3).map((tutor) => (
              <TutorCard key={tutor.id} tutor={tutor} />
            ))}
          </div>
        </div>
      </section>

      {/* Subjects Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-display font-bold text-slate-900 mb-4">
              Explore <span className="text-primary">Subjects</span>
            </h2>
            <p className="text-lg text-slate-600">
              From core academics to creative arts, we have experts in every field.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {SUBJECTS.map((subject) => (
              <Link
                key={subject}
                to={`/subjects/${subject.toLowerCase()}`}
                className="p-6 rounded-2xl bg-white border border-slate-100 text-center hover:border-primary hover:text-primary hover:shadow-lg transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/10 transition-colors">
                  <BookOpen className="w-6 h-6 text-slate-400 group-hover:text-primary" />
                </div>
                <span className="font-bold text-slate-700 group-hover:text-primary">{subject}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Course Highlights */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/10 blur-[120px] -z-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-display font-bold mb-4">
                Popular <span className="text-primary">Courses</span>
              </h2>
              <p className="text-lg text-slate-400">
                Self-paced courses designed by industry experts and top educators.
              </p>
            </div>
            <Link to="/courses" className="text-primary font-bold hover:underline flex items-center gap-2">
              Explore all courses <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {courses.slice(0, 2).map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      <Pricing />

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-6xl font-display font-extrabold mb-8">
                Ready to Start Your Learning Journey?
              </h2>
              <p className="text-xl text-white/80 mb-12 leading-relaxed">
                Join thousands of students who are already improving their grades and building their future with Augustine Extra Classes.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link
                  to="/signup"
                  className="px-10 py-5 rounded-full bg-white text-primary font-bold text-lg hover:bg-slate-50 transition-all shadow-xl active:scale-95"
                >
                  Create Free Account
                </Link>
                <Link
                  to="/tutors"
                  className="px-10 py-5 rounded-full bg-primary-hover text-white font-bold text-lg border-2 border-white/20 hover:border-white transition-all active:scale-95"
                >
                  Browse Tutors
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
