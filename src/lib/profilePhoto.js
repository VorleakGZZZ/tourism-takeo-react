import { deleteDoc, doc, onSnapshot, setDoc } from "firebase/firestore";
import { db } from "./firebase";



export function watchProfilePhoto(uid, callback) {
  const ref = doc(db, "profilePhotos", uid);
  return onSnapshot(ref, (snap) => callback(snap.exists() ? snap.data().photoDataUrl : null));
}

export async function saveProfilePhoto(uid, dataUrl) {
  await setDoc(doc(db, "profilePhotos", uid), { photoDataUrl: dataUrl });
}

export async function deleteProfilePhoto(uid) {
  await deleteDoc(doc(db, "profilePhotos", uid));
}
