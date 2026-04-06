export interface Tutor {
  id: string;
  name: string;
  photoUrl: string;
  rating: number;
  reviewCount: number;
  subjects: string[];
  pricePerHour: number;
  bio: string;
  isVerified: boolean;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  tutorId: string;
  subject: string;
  price: number;
  rating: number;
  studentCount: number;
  thumbnailUrl: string;
}

export type UserRole = 'student' | 'parent' | 'tutor' | 'admin';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  photoURL?: string;
  bio?: string;
  subjects?: string[]; // For tutors
  createdAt: string;
}
