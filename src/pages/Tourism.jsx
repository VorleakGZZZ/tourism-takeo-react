import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { attractions, CATEGORIES } from "../data/attractions";
import LeafDecor from "../components/LeafDecor";
import AttractionsMap from "../components/AttractionsMap";
import { asset } from "../lib/assetPath";

const ArrowIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
    <path
      fillRule="evenodd"
      d="M16.72 7.72a.75.75 0 0 1 1.06 0l3.75 3.75a.75.75 0 0 1 0 1.06l-3.75 3.75a.75.75 0 1 1-1.06-1.06l2.47-2.47H3a.75.75 0 0 1 0-1.5h16.19l-2.47-2.47a.75.75 0 0 1 0-1.06Z"
      clipRule="evenodd"
    />
  </svg>
);

const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
    <circle cx="11" cy="11" r="7" />
    <path strokeLinecap="round" d="m20 20-3-3" />
  </svg>
);

export default function Tourism() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("ទាំងអស់");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return attractions.filter((place) => {
      const matchesCategory = category === "ទាំងអស់" || place.category === category;
      const matchesQuery =
        !q || place.name.toLowerCase().includes(q) || place.summary.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <section className="bg-[#061e12] text-white py-0">
      <div className="hero-section relative h-[60vh] md:h-[80vh] overflow-hidden">
        <img src={asset("assets/new-Angkor-Borie.jpg")} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 flex items-center justify-center md:justify-start px-4">
          <div className="bg-[#0a2e1c]/60 backdrop-blur-sm flex flex-col items-center text-white py-4 md:py-8 px-6 md:px-12 rounded-xl max-w-[90%] md:max-w-xl space-y-3 text-sm">
            <h1 className="text-white text-2xl sm:text-xl font-bold text-center leading-snug">
              ស្វាគមន៍មកកាន់ទេសចរណ៍ ខេត្តតាកែវ
            </h1>
            <p className="text-center text-sm md:text-base leading-relaxed">
              តោះស្វែងរកកន្លែងកម្សាន្តជាមួយយើង!
            </p>
          </div>
        </div>
      </div>

      <div className="py-16 relative overflow-hidden">
        <LeafDecor />

        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-xl md:text-4xl font-bold text-center mb-8 text-white">
            តំបន់ទេសចរណ៍នៃខេត្តតាកែវ
          </h2>

          <div className="max-w-2xl mx-auto mb-6">
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                <SearchIcon />
              </span>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ស្វែងរកទីតាំង..."
                className="w-full rounded-full pl-11 pr-4 py-3 bg-[#0a2e1c] border border-[#06733c]/50 focus:border-[#06733c] outline-none text-white placeholder:text-gray-400"
              />
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-bold transition border ${
                  category === cat
                    ? "bg-yellow-600 border-yellow-600 text-white"
                    : "bg-transparent border-[#06733c]/50 text-gray-200 hover:bg-[#06733c]/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="text-center text-gray-300 relative z-10">រកមិនឃើញលទ្ធផលដែលត្រូវនឹងការស្វែងរករបស់អ្នកទេ</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 text-white max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {filtered.map((place) => (
              <div key={place.id} className="bg-[#033b1f] hover:bg-[#045029] p-2 rounded-xl transition">
                <img src={place.image} alt={place.name} className="w-full object-cover rounded-2xl py-2" />
                <span className="inline-block text-xs bg-[#06733c] px-3 py-1 rounded-full mb-1">
                  {place.category}
                </span>
                <h3 className="font-bold">{place.name}</h3>
                <p>{place.summary}</p>
                <Link to={`/tourism/${place.id}`}>
                  <button className="bg-yellow-600 hover:bg-yellow-500 py-2 px-6 rounded-xl block w-fit ml-auto">
                    <ArrowIcon />
                  </button>
                </Link>
              </div>
            ))}
          </div>
        )}

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mt-16">
          <h2 className="text-xl md:text-3xl font-bold text-center mb-6 text-white">ផែនទីទីតាំងទេសចរណ៍</h2>
          <AttractionsMap places={attractions} />
        </div>
      </div>
    </section>
  );
}