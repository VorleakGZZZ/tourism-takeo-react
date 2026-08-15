import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
} from "firebase/firestore";
import { db } from "./firebase";



export const bookmarkId = (uid, attractionId) => `${uid}_${attractionId}`;

export function watchBookmark(uid, attractionId, callback) {
  const ref = doc(db, "bookmarks", bookmarkId(uid, attractionId));
  return onSnapshot(ref, (snap) => callback(snap.exists()));
}

export async function setBookmarked(uid, attraction, bookmarked) {
  const ref = doc(db, "bookmarks", bookmarkId(uid, attraction.id));
  if (bookmarked) {
    await setDoc(ref, {
      uid,
      attractionId: attraction.id,
      attractionName: attraction.name,
      createdAt: serverTimestamp(),
    });
  } else {
    await deleteDoc(ref);
  }
}

export function watchUserBookmarks(uid, callback) {
  const q = query(collection(db, "bookmarks"), where("uid", "==", uid));
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map((d) => d.data()));
  });
}

// Reviews 

export function watchReviews(attractionId, callback) {
  const q = query(
    collection(db, "reviews"),
    where("attractionId", "==", attractionId),
    orderBy("createdAt", "desc")
  );
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
  });
}

export async function addReview(attraction, uid, userName, rating, text) {
  await addDoc(collection(db, "reviews"), {
    attractionId: attraction.id,
    attractionName: attraction.name,
    uid,
    userName: userName || "អ្នកទស្សនា",
    rating,
    text,
    createdAt: serverTimestamp(),
  });
}
