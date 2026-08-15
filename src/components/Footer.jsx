import { asset } from "../lib/assetPath";
export default function Footer() {
  return (
    <footer className="bg-[#044524] py-12 freehand-regular">
      <div className="container mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 text-white">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <img src={asset("assets/logo.png")} alt="" className="w-12 h-12" />
              <div>
                <h3 className="font-bold text-lg">ទេសចរណ៍ តាកែវ</h3>
                <p className="text-sm text-gray-300">រុករកទេសចរណ៍ខេត្តតាកែវ</p>
              </div>
            </div>
            <p className="text-sm text-gray-300 mb-4">
              ស្វែងរកកន្លែងកម្សាន្ត ប្រវត្តិសាស្ត្រ និងធម្មជាតិដ៏ស្រស់ស្អាតនៅខេត្តតាកែវ។
            </p>
            <p className="text-sm text-gray-200 mb-3">តាមដានយើង:</p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-[#06733c] flex items-center justify-center hover:bg-yellow-500 transition"
              >
                <img src={asset("assets/icons8-facebook-48.png")} alt="Facebook" className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full bg-[#06733c] flex items-center justify-center hover:bg-yellow-500 transition"
              >
                <img src={asset("assets/icons8-youtube-47.png")} alt="YouTube" className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="flex items-center gap-2 font-bold mb-4">
              <span className="w-1 h-5 bg-yellow-500 rounded"></span>
              តំណភ្ជាប់រហ័ស
            </h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>ទំព័រដើម</li>
              <li>តំបន់ទេសចរណ៍</li>
              <li>អំពីយើង</li>
              <li>ទំនាក់ទំនង</li>
            </ul>
          </div>

          <div>
            <h4 className="flex items-center gap-2 font-bold mb-4">
              <span className="w-1 h-5 bg-yellow-500 rounded"></span>
              ជំនួយ
            </h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>សំណួរញឹកញាប់</li>
              <li>ផែនទីគេហទំព័រ</li>
              <li>លក្ខខណ្ឌប្រើប្រាស់</li>
              <li>គោលការណ៍ឯកជនភាព</li>
            </ul>
          </div>

          <div>
            <h4 className="flex items-center gap-2 font-bold mb-4">
              <span className="w-1 h-5 bg-yellow-500 rounded"></span>
              ទំនាក់ទំនង
            </h4>
            <ul className="space-y-4 text-sm text-gray-300">
              <li className="flex items-start gap-2">
                <svg
                  className="w-4 h-4 mt-0.5 text-yellow-500 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <span>support@tourismtakeo.com</span>
              </li>
              <li className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-yellow-500 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <span>+855 99 999 999</span>
              </li>
              <li className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-yellow-500 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"
                  />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>ខេត្តតាកែវ, កម្ពុជា</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-green-800 mt-10 pt-6 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} ទេសចរណ៍ តាកែវ. រក្សាសិទ្ធិគ្រប់យ៉ាង។
        </div>
      </div>
    </footer>
  );
}
