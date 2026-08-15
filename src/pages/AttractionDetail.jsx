import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { doc, increment, onSnapshot, setDoc } from "firebase/firestore";
import { db, firebaseEnabled } from "../lib/firebase";
import { useAuth } from "../context/AuthContext";
import { addReview, setBookmarked, watchBookmark, watchReviews } from "../lib/community";
import { getAttractionById } from "../data/attractions";
import AttractionsMap from "../components/AttractionsMap";
import StarRating from "../components/StarRating";

const HeartIcon = ({ filled }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth="1.8"
    className="w-5 h-5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
    />
  </svg>
);

export default function AttractionDetail() {
  const { id } = useParams();
  const place = getAttractionById(id);
  const { user } = useAuth();

  const [views, setViews] = useState(null);
  const [bookmarked, setBookmarkedState] = useState(false);
  const [bookmarkBusy, setBookmarkBusy] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [reviewForm, setReviewForm] = useState({ rating: 5, text: "" });
  const [reviewStatus, setReviewStatus] = useState("idle");


  useEffect(() => {
    if (!firebaseEnabled || !place) return;

    const ref = doc(db, "attractionViews", place.id);
    setDoc(ref, { count: increment(1), name: place.name }, { merge: true }).catch((err) =>
      console.error("Failed to record view:", err)
    );

    const unsubscribe = onSnapshot(
      ref,
      (snap) => setViews(snap.exists() ? snap.data().count : null),
      (err) => console.error("Failed to read views:", err)
    );

    return () => unsubscribe();
  }, [place]);

  // Live bookmark state for the signed-in user.
  useEffect(() => {
    if (!firebaseEnabled || !place || !user) {
      setBookmarkedState(false);
      return;
    }
    return watchBookmark(user.uid, place.id, setBookmarkedState);
  }, [place, user]);

  // Live reviews for this attraction.
  useEffect(() => {
    if (!firebaseEnabled || !place) return;
    return watchReviews(place.id, setReviews);
  }, [place]);

  if (!place) {
    return (
      <section className="bg-[#c3e0d2] min-h-[60vh] flex flex-col items-center justify-center gap-4 py-20">
        <p className="text-[#0a2e1c] text-xl font-bold">រកមិនឃើញទំព័រនេះទេ</p>
        <Link to="/tourism" className="bg-yellow-600 hover:bg-yellow-500 py-2 px-6 rounded-xl text-white">
          ត្រឡប់ទៅតំបន់ទេសចរណ៍
        </Link>
      </section>
    );
  }

  const averageRating = reviews.length
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    : 0;

  const handleToggleBookmark = async () => {
    if (!user || bookmarkBusy) return;
    setBookmarkBusy(true);
    try {
      await setBookmarked(user.uid, place, !bookmarked);
    } catch (err) {
      console.error("Failed to toggle bookmark:", err);
    } finally {
      setBookmarkBusy(false);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user || !reviewForm.text.trim()) return;
    setReviewStatus("sending");
    try {
      await addReview(place, user.uid, user.displayName || user.email, reviewForm.rating, reviewForm.text.trim());
      setReviewForm({ rating: 5, text: "" });
      setReviewStatus("sent");
    } catch (err) {
      console.error("Failed to submit review:", err);
      setReviewStatus("error");
    }
  };

  return (
    <section className="bg-[#c3e0d2]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 py-6 items-start">
        <div className="py-10 ml-6">
          <div className="flex items-center justify-center md:justify-between gap-4 my-10">
            <h1 className="text-2xl md:text-3xl font-bold text-[#0a2e1c] leading-snug">
              <span>{place.name}</span>
            </h1>

            {firebaseEnabled && user && (
              <button
                onClick={handleToggleBookmark}
                disabled={bookmarkBusy}
                aria-label={bookmarked ? "លុបចេញពីចំណាំ" : "រក្សាទុកជាចំណាំ"}
                className={`hidden md:flex items-center gap-1 px-3 py-2 rounded-full border transition ${
                  bookmarked
                    ? "bg-red-500 border-red-500 text-white"
                    : "bg-white border-gray-300 text-red-500 hover:bg-red-50"
                }`}
              >
                <HeartIcon filled={bookmarked} />
                <span className="text-xs font-bold">{bookmarked ? "បានចំណាំ" : "ចំណាំ"}</span>
              </button>
            )}
          </div>

          {firebaseEnabled && user && (
            <button
              onClick={handleToggleBookmark}
              disabled={bookmarkBusy}
              className={`md:hidden flex items-center gap-1 mx-auto mb-4 px-3 py-2 rounded-full border transition ${
                bookmarked
                  ? "bg-red-500 border-red-500 text-white"
                  : "bg-white border-gray-300 text-red-500 hover:bg-red-50"
              }`}
            >
              <HeartIcon filled={bookmarked} />
              <span className="text-xs font-bold">{bookmarked ? "បានចំណាំ" : "ចំណាំ"}</span>
            </button>
          )}

          {reviews.length > 0 && (
            <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
              <StarRating value={averageRating} />
              <span className="text-sm text-gray-600">
                {averageRating.toFixed(1)} ({reviews.length} មតិ)
              </span>
            </div>
          )}

          <p className="text-sm md:text-base text-gray-700 leading-relaxed">{place.detail}</p>

          {firebaseEnabled && (
            <p className="text-xs text-gray-500 mt-4 md:text-left">
              {views !== null ? `ចំនួនអ្នកទស្សនា: ${views}` : "កំពុងផ្ទុក..."}
            </p>
          )}

          {firebaseEnabled && !user && (
            <p className="text-xs text-gray-500 mt-2">
              <Link to="/signin" className="text-[#06733c] underline font-bold">
                ចូលគណនី
              </Link>{" "}
              ដើម្បីរក្សាទុកជាចំណាំ និងសរសេរមតិ
            </p>
          )}
        </div>

        <div className="bg-mobile grid grid-cols-2 px-10 py-10 gap-4 mx-4 md:mx-10 my-0 mb-5 rounded-tl-[50px] rounded-br-[50px] overflow-hidden ring-0 md:ring-2 md:ring-green-600">
          <div className="col-span-2 relative h-64 rounded-2xl overflow-hidden">
            <img src={place.gallery[0]} alt={place.name} className="absolute inset-0 w-full h-full object-cover" />
          </div>
          <div className="relative h-40 rounded-2xl overflow-hidden">
            <img src={place.gallery[0]} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </div>
          <div className="relative h-40 rounded-2xl overflow-hidden">
            <img src={place.gallery[1]} alt="" className="absolute inset-0 w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {place.coordinates && (
        <div className="max-w-4xl mx-auto px-4 md:px-10 pb-10">
          <h2 className="text-lg md:text-xl font-bold text-[#0a2e1c] mb-3">ទីតាំងលើផែនទី</h2>
          <AttractionsMap places={[place]} height="300px" />
        </div>
      )}

      {firebaseEnabled && (
        <div className="max-w-4xl mx-auto px-4 md:px-10 pb-16">
          <h2 className="text-lg md:text-xl font-bold text-[#0a2e1c] mb-4">មតិយោបល់</h2>

          {user ? (
            <form onSubmit={handleReviewSubmit} className="bg-white/70 rounded-2xl p-4 md:p-6 mb-6 space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-700">វាយតម្លៃ:</span>
                <StarRating
                  value={reviewForm.rating}
                  onChange={(rating) => setReviewForm((f) => ({ ...f, rating }))}
                />
              </div>
              <textarea
                value={reviewForm.text}
                onChange={(e) => setReviewForm((f) => ({ ...f, text: e.target.value }))}
                required
                rows={3}
                placeholder="សរសេរមតិយោបល់របស់អ្នក..."
                className="w-full rounded-lg px-4 py-2 bg-white border border-gray-300 focus:border-[#06733c] outline-none text-gray-800"
              />
              <button
                type="submit"
                disabled={reviewStatus === "sending"}
                className="bg-yellow-600 hover:bg-yellow-500 disabled:opacity-50 py-2 px-6 rounded-xl text-white font-bold text-sm"
              >
                {reviewStatus === "sending" ? "កំពុងផ្ញើ..." : "ផ្ញើមតិ"}
              </button>
              {reviewStatus === "error" && (
                <p className="text-red-600 text-xs">មានបញ្ហា សូមព្យាយាមម្តងទៀត</p>
              )}
            </form>
          ) : (
            <p className="text-sm text-gray-600 mb-6">
              <Link to="/signin" className="text-[#06733c] underline font-bold">
                ចូលគណនី
              </Link>{" "}
              ដើម្បីសរសេរមតិយោបល់
            </p>
          )}

          {reviews.length === 0 ? (
            <p className="text-sm text-gray-500">មិនទាន់មានមតិយោបល់នៅឡើយទេ។ សូមក្លាយជាអ្នកដំបូង!</p>
          ) : (
            <ul className="space-y-4">
              {reviews.map((review) => (
                <li key={review.id} className="bg-white/70 rounded-2xl p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-[#0a2e1c] text-sm">{review.userName}</span>
                    <StarRating value={review.rating} />
                  </div>
                  <p className="text-sm text-gray-700">{review.text}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}
