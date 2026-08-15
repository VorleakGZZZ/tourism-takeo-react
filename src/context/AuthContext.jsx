import { createContext, useContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile as firebaseUpdateProfile,
} from "firebase/auth";
import { auth, firebaseEnabled } from "../lib/firebase";
import { watchProfilePhoto } from "../lib/profilePhoto";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(firebaseEnabled);
  const [photoURL, setPhotoURL] = useState(null);

  useEffect(() => {
    if (!firebaseEnabled) {
      setLoading(false);
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  
  useEffect(() => {
    if (!firebaseEnabled || !user) {
      setPhotoURL(null);
      return;
    }
    const unsubscribe = watchProfilePhoto(user.uid, setPhotoURL);
    return () => unsubscribe();
  }, [user?.uid]);

  const requireFirebase = () => {
    if (!firebaseEnabled) {
      throw new Error("Firebase មិនទាន់ត្រូវបានកំណត់រចនាសម្ព័ន្ធនៅឡើយ (មើល .env.example)");
    }
  };

  const signUp = async (email, password, displayName) => {
    requireFirebase();
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    if (displayName) {
      await firebaseUpdateProfile(cred.user, { displayName });
      setUser({ ...cred.user, displayName });
    }
    return cred.user;
  };

  const signIn = async (email, password) => {
    requireFirebase();
    const cred = await signInWithEmailAndPassword(auth, email, password);
    return cred.user;
  };

  const signOut = async () => {
    requireFirebase();
    await firebaseSignOut(auth);
  };

  const resetPassword = async (email) => {
    requireFirebase();
    await sendPasswordResetEmail(auth, email);
  };

  const updateUserProfile = async (updates) => {
    requireFirebase();
    if (!auth.currentUser) throw new Error("មិនទាន់ចូលគណនីទេ");
    await firebaseUpdateProfile(auth.currentUser, updates);
    // updateProfile mutates auth.currentUser in place but doesn't
    // re-trigger onAuthStateChanged, so refresh local state manually.
    setUser({ ...auth.currentUser });
  };

  const value = {
    user,
    loading,
    photoURL,
    firebaseEnabled,
    signUp,
    signIn,
    signOut,
    resetPassword,
    updateUserProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
