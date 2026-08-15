import { asset } from "../lib/assetPath";
// Content migrated from the original static site's tourism.html / view1-6.html.
// Each entry powers a card on the Tourism page and its own detail route
// at /tourism/:id (previously view1.html ... view6.html).
//
// `category` powers the Tourism page filter buttons.
// `coordinates` are approximate real-world lat/lng in Takeo province used
// for the Leaflet map pins — adjust these to the exact GPS location of
// each site whenever you have it.

const QUOTE =
  "ប្រធានមន្ទីរទេសចរណ៍ខេត្តតាកែវ លោក ឈូក ប៊ុនថន ថ្លែងនៅក្នុងសន្និសីទសារព័ត៌មាន \u201cស្តីពីវឌ្ឍនភាពមូលដ្ឋានឃុំ សង្កាត់ និងទិសដៅការងារបន្ត\u201d ដែលរៀបចំដោយអង្គភាពអ្នកនាំពាក្យរាជរដ្ឋាភិបាលកម្ពុជា នាព្រឹកថ្ងៃទី ២១ ខែមករា ឆ្នាំ ២០២២ថា នៅទឹកដីខេត្តតាកែវ មានតំបន់ទេសចរណ៍ចំនួន ១០ កន្លែង ដែលមានសក្តានុពល និងកំពុងទាក់ទាញភ្ញៀវទេចរណ៏យ៉ាងខ្លាំង។";

export const CATEGORIES = ["ទាំងអស់", "ប្រាសាទ", "ធម្មជាតិ", "សួនសត្វ", "ប្រវត្តិសាស្ត្រ"];

export const attractions = [
  {
    id: "view1",
    slug: "phnom-chisor",
    name: "ភ្នំជីសូរ",
    category: "ប្រាសាទ",
    image: asset("assets/chiso.png"),
    gallery: [asset("assets/chiso.png"), asset("assets/Phnom-Da-Temple.jpg")],
    coordinates: { lat: 11.1197, lng: 104.9236 },
    summary:
      "ភ្នំដា ជារមណីយដ្ឋានវប្បធម៌ ប្រវត្តិសាស្រ្ត និងធម្មជាតិ ភ្នំជីសូ ជាតំបន់ទេសចរណ៍វប្បធម៌ និងធម្មជាតិ ទន្លេបាទី ភ្នំតាម៉ៅ ភ្នំខ្លែង ជារមណីយដ្ឋានវប្បធម៌ និងធម្មជាតិ ភ្នំជីរពេជ្រ ជាតំបន់រមណីយដ្ឋានទេសចរណ៍",
    detail: QUOTE,
  },
  {
    id: "view2",
    slug: "angkor-borei",
    name: "អង្គរបុរី",
    category: "ប្រវត្តិសាស្ត្រ",
    image: asset("assets/new-Angkor-Borie.jpg"),
    gallery: [asset("assets/new-Angkor-Borie.jpg"), asset("assets/chiso.png")],
    coordinates: { lat: 10.9667, lng: 104.9667 },
    summary:
      "តំបន់ទេសចរណ៍ទាំងនោះរួមមាន៖ ភ្នំដា ជារមណីយដ្ឋានវប្បធម៌ ប្រវត្តិសាស្រ្ត និងធម្មជាតិ ភ្នំជីសូ ជាតំបន់ទេសចរណ៍វប្បធម៌ និងធម្មជាតិ ទន្លេបាទី ភ្នំតាម៉ៅ ភ្នំខ្លែង ជារមណីយដ្ឋានវប្បធម៌ និងធម្មជាតិ ភ្នំជីរពេជ្រ ជាតំបន់រមណីយដ្ឋានទេសចរណ៍",
    detail: QUOTE,
  },
  {
    id: "view3",
    slug: "phnom-toch-kiri",
    name: "ភ្នំពុទ្ធគិរី",
    category: "ប្រាសាទ",
    image: asset("assets/God.jpg"),
    gallery: [asset("assets/God.jpg"), asset("assets/Phnom-Da-Temple.jpg")],
    coordinates: { lat: 10.99, lng: 104.78 },
    summary:
      "តំបន់ទេសចរណ៍ទាំងនោះរួមមាន៖ ភ្នំដា ជារមណីយដ្ឋានវប្បធម៌ ប្រវត្តិសាស្រ្ត និងធម្មជាតិ ភ្នំជីសូ ជាតំបន់ទេសចរណ៍វប្បធម៌ និងធម្មជាតិ ទន្លេបាទី ភ្នំតាម៉ៅ ភ្នំខ្លែង ជារមណីយដ្ឋានវប្បធម៌ និងធម្មជាតិ ភ្នំជីរពេជ្រ ជាតំបន់រមណីយដ្ឋានទេសចរណ៍",
    detail: QUOTE,
  },
  {
    id: "view4",
    slug: "kampol-pich",
    name: "កំពូលពេជ្រ",
    category: "ធម្មជាតិ",
    image: asset("assets/Top-daimond.jpg"),
    gallery: [asset("assets/Top-daimond.jpg"), asset("assets/chiso.png")],
    coordinates: { lat: 10.85, lng: 104.62 },
    summary:
      "តំបន់ទេសចរណ៍ទាំងនោះរួមមាន៖ ភ្នំដា ជារមណីយដ្ឋានវប្បធម៌ ប្រវត្តិសាស្រ្ត និងធម្មជាតិ ភ្នំជីសូ ជាតំបន់ទេសចរណ៍វប្បធម៌ និងធម្មជាតិ ទន្លេបាទី ភ្នំតាម៉ៅ ភ្នំខ្លែង ជារមណីយដ្ឋានវប្បធម៌ និងធម្មជាតិ ភ្នំជីរពេជ្រ ជាតំបន់រមណីយដ្ឋានទេសចរណ៍",
    detail: QUOTE,
  },
  {
    id: "view5",
    slug: "phnom-ta-mao",
    name: "ភ្នំតាម៉ៅ",
    category: "សួនសត្វ",
    image: asset("assets/Tamou-zoo.jpg"),
    gallery: [asset("assets/Tamou-zoo.jpg"), asset("assets/Phnom-Da-Temple.jpg")],
    coordinates: { lat: 11.15, lng: 104.82 },
    summary:
      "តំបន់ទេសចរណ៍ទាំងនោះរួមមាន៖ ភ្នំដា ជារមណីយដ្ឋានវប្បធម៌ ប្រវត្តិសាស្រ្ត និងធម្មជាតិ ភ្នំជីសូ ជាតំបន់ទេសចរណ៍វប្បធម៌ និងធម្មជាតិ ទន្លេបាទី ភ្នំតាម៉ៅ ភ្នំខ្លែង ជារមណីយដ្ឋានវប្បធម៌ និងធម្មជាតិ ភ្នំជីរពេជ្រ ជាតំបន់រមណីយដ្ឋានទេសចរណ៍",
    detail: QUOTE,
  },
  {
    id: "view6",
    slug: "phnom-da-temple",
    name: "ប្រាសាទភ្នំដា",
    category: "ប្រាសាទ",
    image: asset("assets/Phnom-Da-Temple.jpg"),
    gallery: [asset("assets/Phnom-Da-Temple.jpg"), asset("assets/chiso.png")],
    coordinates: { lat: 10.9833, lng: 104.95 },
    summary:
      "តំបន់ទេសចរណ៍ទាំងនោះរួមមាន៖ ភ្នំដា ជារមណីយដ្ឋានវប្បធម៌ ប្រវត្តិសាស្រ្ត និងធម្មជាតិ ភ្នំជីសូ ជាតំបន់ទេសចរណ៍វប្បធម៌ និងធម្មជាតិ ទន្លេបាទី ភ្នំតាម៉ៅ ភ្នំខ្លែង ជារមណីយដ្ឋានវប្បធម៌ និងធម្មជាតិ ភ្នំជីរពេជ្រ ជាតំបន់រមណីយដ្ឋានទេសចរណ៍",
    detail: QUOTE,
  },
];

export const getAttractionById = (id) => attractions.find((a) => a.id === id);
