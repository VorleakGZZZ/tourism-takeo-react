import { Link } from "react-router-dom";
import { attractions } from "../data/attractions";
import HeroSlideshow from "../components/HeroSlideshow";
import { asset } from "../lib/assetPath";

const heroImages = [
  asset("assets/new-Angkor-Borie.jpg"),
  asset("assets/bg-home1.jpg"),
  asset("assets/bg-home2.jpg"),
  asset("assets/bg-home3.jpg"),
  asset("assets/chiso.png"),
];

const ArrowIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
    <path
      fillRule="evenodd"
      d="M16.72 7.72a.75.75 0 0 1 1.06 0l3.75 3.75a.75.75 0 0 1 0 1.06l-3.75 3.75a.75.75 0 1 1-1.06-1.06l2.47-2.47H3a.75.75 0 0 1 0-1.5h16.19l-2.47-2.47a.75.75 0 0 1 0-1.06Z"
      clipRule="evenodd"
    />
  </svg>
);

export default function Home() {
  const featured = attractions.slice(0, 3);

  return (
    <section className="bg-[#061e12] text-white py-0">
      <div className="hero-section relative h-[60vh] md:h-[80vh] overflow-hidden">
        <HeroSlideshow images={heroImages} />
        <div className="absolute inset-0 bg-black/20"></div>

        <div className="absolute inset-0 flex items-center justify-center md:justify-start px-4 z-10">
          <div className="bg-[#0a2e1c]/60 backdrop-blur-sm flex flex-col items-center text-white py-4 md:py-8 px-6 md:px-12 rounded-xl max-w-[90%] md:max-w-xl space-y-3">
            <h1 className="text-white text-2xl font-bold text-center leading-snug">
              ស្វាគមន៍មកកាន់ទេសចរណ៍ ខេត្តតាកែវ
            </h1>
            <p className="text-center text-sm md:text-base leading-relaxed">
              តោះស្វែងរកកន្លែងកម្សាន្តជាមួយយើង!
            </p>
          </div>
        </div>
      </div>

      <div className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-xl md:text-4xl font-bold text-center mb-12 text-white">
            តំបន់ទេសចរណ៍នៃខេត្តតាកែវ
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 text-white max-w-6xl mx-auto px-4 sm:px-10 lg:px-8">
          {featured.map((place) => (
            <div key={place.id} className="bg-[#033b1f] hover:bg-[#045029] p-2 rounded-xl transition">
              <img src={place.image} alt={place.name} className="w-full object-cover rounded-2xl py-2" />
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
      </div>
    </section>
  );
}
