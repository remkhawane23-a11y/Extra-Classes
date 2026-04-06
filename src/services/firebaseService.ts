import { 
  collection, 
  getDocs, 
  getDoc, 
  doc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  where, 
  onSnapshot,
  serverTimestamp,
  Timestamp
} from 'firebase/firestore';
import { db, auth, handleFirestoreError, OperationType } from '../firebase';
import { Tutor, Course, UserProfile } from '../types';

export const firebaseService = {
  // User Profiles
  async getUserProfile(uid: string): Promise<UserProfile | null> {
    const path = `users/${uid}`;
    try {
      const docRef = doc(db, 'users', uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        return {
          ...data,
          createdAt: data.createdAt instanceof Timestamp ? data.createdAt.toDate().toISOString() : data.createdAt
        } as UserProfile;
      }
      return null;
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, path);
      return null;
    }
  },

  async createUserProfile(profile: Omit<UserProfile, 'createdAt'>): Promise<void> {
    const path = `users/${profile.uid}`;
    try {
      const docRef = doc(db, 'users', profile.uid);
      await addDoc(collection(db, 'users'), {
        ...profile,
        createdAt: serverTimestamp()
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  },

  // Tutors
  async getTutors(): Promise<Tutor[]> {
    const path = 'users';
    try {
      const q = query(collection(db, 'users'), where('role', '==', 'tutor'));
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          name: data.displayName,
          photoUrl: data.photoURL || 'https://picsum.photos/seed/default/200/200',
          rating: data.rating || 0,
          reviewCount: data.reviewCount || 0,
          subjects: data.subjects || [],
          pricePerHour: data.pricePerHour || 0,
          bio: data.bio || '',
          isVerified: data.isVerified || false
        } as Tutor;
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
      return [];
    }
  },

  // Courses
  async getCourses(): Promise<Course[]> {
    const path = 'courses';
    try {
      const querySnapshot = await getDocs(collection(db, 'courses'));
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Course[];
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
      return [];
    }
  },

  // Real-time listeners
  subscribeToTutors(callback: (tutors: Tutor[]) => void) {
    const path = 'users';
    const q = query(collection(db, 'users'), where('role', '==', 'tutor'));
    return onSnapshot(q, (snapshot) => {
      const tutors = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          name: data.displayName,
          photoUrl: data.photoURL || 'https://picsum.photos/seed/default/200/200',
          rating: data.rating || 0,
          reviewCount: data.reviewCount || 0,
          subjects: data.subjects || [],
          pricePerHour: data.pricePerHour || 0,
          bio: data.bio || '',
          isVerified: data.isVerified || false
        } as Tutor;
      });
      callback(tutors);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    });
  },

  subscribeToCourses(callback: (courses: Course[]) => void) {
    const path = 'courses';
    return onSnapshot(collection(db, 'courses'), (snapshot) => {
      const courses = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Course[];
      callback(courses);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    });
  }
};
