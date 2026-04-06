import { Tutor, Course } from './types';

export const SUBJECTS = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'English',
  'History',
  'Computer Science',
  'Economics',
  'Spanish',
  'Music'
];

export const MOCK_TUTORS: Tutor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Jenkins',
    photoUrl: 'https://picsum.photos/seed/sarah/200/200',
    rating: 4.9,
    reviewCount: 124,
    subjects: ['Mathematics', 'Physics'],
    pricePerHour: 45,
    bio: 'PhD in Applied Mathematics with 10+ years of teaching experience.',
    isVerified: true,
  },
  {
    id: '2',
    name: 'James Wilson',
    photoUrl: 'https://picsum.photos/seed/james/200/200',
    rating: 4.8,
    reviewCount: 89,
    subjects: ['English', 'History'],
    pricePerHour: 35,
    bio: 'Oxford graduate specializing in creative writing and modern history.',
    isVerified: true,
  },
  {
    id: '3',
    name: 'Elena Rodriguez',
    photoUrl: 'https://picsum.photos/seed/elena/200/200',
    rating: 5.0,
    reviewCount: 56,
    subjects: ['Spanish', 'Biology'],
    pricePerHour: 40,
    bio: 'Bilingual educator focused on making science accessible and fun.',
    isVerified: true,
  }
];

export const MOCK_COURSES: Course[] = [
  {
    id: 'c1',
    title: 'Advanced Calculus Mastery',
    description: 'Master the fundamentals of calculus with practical examples and exercises.',
    tutorId: '1',
    subject: 'Mathematics',
    price: 199,
    rating: 4.9,
    studentCount: 1240,
    thumbnailUrl: 'https://picsum.photos/seed/calc/400/250',
  },
  {
    id: 'c2',
    title: 'Creative Writing Workshop',
    description: 'Unlock your creative potential and learn the art of storytelling.',
    tutorId: '2',
    subject: 'English',
    price: 149,
    rating: 4.7,
    studentCount: 850,
    thumbnailUrl: 'https://picsum.photos/seed/write/400/250',
  }
];
