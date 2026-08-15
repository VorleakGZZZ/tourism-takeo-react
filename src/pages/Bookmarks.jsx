import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { watchUserBookmarks } from "../lib/community";
import { attractions } from "../data/attractions";

export default function Bookmarks() {
  const { user, loading, firebaseEnabled } = useAuth();
  const [bookmarkIds, setBookmarkIds] = useState(null);

  useEffect(() => {
    if (!firebaseEnabled || !user) return;
    return watchUserBookmarks(user.uid, (docs) => {
      setBookmarkIds(docs.map((d) => d.attractionId));
    });
  }, [user, firebaseEnabled]);

  if (!firebaseEnabled) {
    return (
      <section className="bg-[#061e12] min-h-[60vh] flex items-center justify-center text-white px-4">
        <p className="text-yellow-400 text-center">
          Firebase មិនទាន់ត្រូវបានកំណត់រចនាសម្ព័ន្ធនៅឡើយ (មើល .env.example)
        </p>
      </section>
    );
  }

  if (loading) {
    return (
      <section className="bg-[#061e12] min-h-[60vh] flex items-center justify-center text-white">
        <p>កំពុងផ្ទុក...</p>
      </section>
    );
  }

  if (!user) return <Navigate to="/signin" replace />;

  const saved = bookmarkIds ? attractions.filter((a) => bookmarkIds.includes(a.id)) : [];

  return (
    <section className="bg-[#061e12] min-h-[70vh] text-white py-16 px-4">
      <div className="container mx-auto">
        <h1 className="text-2xl md:text-4xl font-bold text-center mb-12">ទីតាំងដែលបានចំណាំ</h1>

        {bookmarkIds === null ? (
          <p className="text-center text-gray-300">កំពុងផ្ទុក...</p>
        ) : saved.length === 0 ? (
          <p className="text-center text-gray-300">
            អ្នកមិនទាន់ចំណាំកន្លែងណាមួយនៅឡើយទេ។{" "}
            <Link to="/tourism" className="text-green-400 hover:text-yellow-400 font-bold underline">
              ស្វែងរកទីតាំងទេសចរណ៍
            </Link>
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            {saved.map((place) => (
              <Link
                key={place.id}
                to={`/tourism/${place.id}`}
                className="bg-[#033b1f] hover:bg-[#045029] p-2 rounded-xl transition block"
              >
                <img src={place.image} alt={place.name} className="w-full object-cover rounded-2xl py-2" />
                <h3 className="font-bold">{place.name}</h3>
                <p className="text-sm text-gray-300">{place.summary}</p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
