import { useEffect, useState } from 'react';
import { doc, getDoc, setDoc, updateDoc, arrayUnion } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';

export function useCourseProgress(courseId, lessonsCount) {
  const { user } = useAuth();
  const [completedLessons, setCompletedLessons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const fetchProgress = async () => {
      const ref = doc(db, 'users', user.uid, 'courseProgress', courseId);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        setCompletedLessons(snap.data().completedLessons || []);
      } else {
        setCompletedLessons([]);
      }
      setLoading(false);
    };
    fetchProgress();
  }, [user, courseId]);

  const markLessonComplete = async (lessonIdx) => {
    if (!user) return;
    const ref = doc(db, 'users', user.uid, 'courseProgress', courseId);
    await setDoc(ref, { completedLessons: arrayUnion(lessonIdx) }, { merge: true });
    setCompletedLessons((prev) => prev.includes(lessonIdx) ? prev : [...prev, lessonIdx]);
  };

  return { completedLessons, markLessonComplete, loading };
}
