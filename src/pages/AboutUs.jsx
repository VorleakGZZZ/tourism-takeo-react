import { asset } from "../lib/assetPath";
export default function AboutUs() {
  return (
    <section className="bg-[#061e12] text-white py-0 freehand-regular">
      <div className="hero-section relative h-[60vh] md:h-[80vh] overflow-hidden">
        <img src={asset("assets/new-Angkor-Borie.jpg")} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <div className="bg-[#0a2e1c]/60 backdrop-blur-sm flex flex-col items-center text-white py-4 md:py-8 px-6 md:px-12 rounded-xl max-w-[90%] md:max-w-xl space-y-3 text-sm">
            <h1 className="text-white text-2xl sm:text-xl font-bold text-center leading-snug">
              ទេសចរណ៍ដ៏ធម្មជាតិដ៏សម្បូរបែបនៃ ខេត្តតាកែវ
            </h1>
            <p className="text-center text-sm md:text-base leading-relaxed">
              តោះស្វែងរកកន្លែងកម្សាន្តជាមួយយើង!
            </p>
          </div>
        </div>
      </div>

      <div className="bg-[#061e12] py-12 noto-sans-khmer">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-white mx-4 md:mx-10">
          <div className="space-y-3 bg-about px-10 py-10 rounded-2xl hover:bg-[#036231]">
            <h1 className="text-2xl md:text-4xl font-bold mb-2">គោលបំណងនៃការបង្កើតគេហទំព័រនេះ</h1>
            <p className="text-lg md:text-xl">
              ១. ផ្សព្វផ្សាយទេសចរណ៍ខេត្តតាកែវ ណែនាំ និងផ្តល់ព័ត៌មានអំពីទីកន្លែងទេសចរណ៍ដ៏ស្រស់ស្អាតនានា
              ដែលមានសក្តានុពលនៅក្នុងខេត្តតាកែវ ឱ្យបានទូលំទូលាយដល់ភ្ញៀវទេសចរទាំងក្នុង និងក្រៅប្រទេស។
            </p>
            <p className="text-lg md:text-xl">
              ២. លើកកម្ពស់សេដ្ឋកិច្ចមូលដ្ឋាន — ជួយជំរុញឱ្យមានភ្ញៀវទេសចរមកកាន់ខេត្តតាកែវកាន់តែច្រើន
              ដែលនឹងផ្តល់ផលប្រយោជន៍ដល់សហគមន៍ និងអាជីវកម្មក្នុងតំបន់។
            </p>
            <p className="text-lg md:text-xl">
              ៣. អភិរក្ស និងថែរក្សាបេតិកភណ្ឌវប្បធម៌ — ផ្សព្វផ្សាយប្រវត្តិសាស្ត្រ វប្បធម៌ និងប្រពៃណីដ៏មានតម្លៃរបស់ខេត្តតាកែវ
              ដើម្បីឱ្យបានស្គាល់ និងថែរក្សាជំនាន់ក្រោយ។
            </p>
            <p className="text-lg md:text-xl">
              ៤. ផ្តល់ភាពងាយស្រួលក្នុងការស្វែងរកព័ត៌មាន — ជាមជ្ឈមណ្ឌលព័ត៌មានតែមួយកន្លែង
              ដែលអ្នកអាចស្វែងរកព័ត៌មានអំពីទីកន្លែងទេសចរណ៍ ផែនទី និងគន្លឹះមានប្រយោជន៍ផ្សេងៗបានយ៉ាងងាយស្រួល។
            </p>
          </div>

          <div className="mx-0 md:mx-10">
            <iframe
              src="https://www.youtube.com/embed/10CJpiFuInU"
              title="Tourism Takeo introduction video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="border-4 border-[#06733c] rounded-2xl w-full aspect-video"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
