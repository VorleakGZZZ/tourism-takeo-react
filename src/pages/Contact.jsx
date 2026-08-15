import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db, firebaseEnabled } from "../lib/firebase";
import LeafDecor from "../components/LeafDecor";

const infoCards = [
  {
    label: "អុីមែល",
    value: "support@tourismtakeo.com",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      />
    ),
  },
  {
    label: "ទូរស័ព្ទ",
    value: "+855 999 99 999",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
      />
    ),
  },
  {
    label: "ទីតាំង",
    value: "ខេត្តតាកែវ, Cambodia",
    icon: (
      <>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"
        />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </>
    ),
  },
  {
    label: "ពេលឆ្លើយតប",
    value: "< ២៤ ម៉ោង",
    icon: <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />,
  },
];

const initialForm = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!firebaseEnabled) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      await addDoc(collection(db, "messages"), { ...form, createdAt: serverTimestamp() });
      setForm(initialForm);
      setStatus("sent");
    } catch (err) {
      console.error("Failed to send message:", err);
      setStatus("error");
    }
  };

  return (
    <section className="bg-[#061e12]">
      <div className="bayon-regular relative overflow-hidden h-48 md:h-80">
        <div className="absolute inset-0 bg-gradient-to-r from-green-800 to-green-900 z-0"></div>
        <LeafDecor />
        <div className="relative z-20 h-full flex items-center justify-center text-white text-2xl font-bold md:text-5xl">
          ទាក់ទងមកកាន់ក្រុមការងារយើង
        </div>
      </div>

      <div className="py-20 bg-[#061e12] relative overflow-hidden">
        <div className="relative z-10 container mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {infoCards.map((card) => (
              <div
                key={card.label}
                className="bg-[#0a2e1c] border border-[#06733c]/40 rounded-2xl p-6 hover:bg-[#06733c]/30 hover:border-[#06733c] transition"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#06733c] to-[#044524] flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    {card.icon}
                  </svg>
                </div>
                <h4 className="font-bold text-white mb-1">{card.label}</h4>
                <p className="text-green-400 text-sm">{card.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-[#061e12] noto-sans-khmer max-w-4xl mx-auto py-4 pb-16 px-4">
        <form
          onSubmit={handleSubmit}
          className="space-y-4 bg-about px-6 md:px-10 py-10 rounded-2xl text-white"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">ផ្ញើសាររបស់អ្នកមកយើង</h2>

          <div>
            <label className="block text-sm mb-1" htmlFor="name">
              ឈ្មោះ
            </label>
            <input
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full rounded-lg px-4 py-2 bg-[#061e12] border border-[#06733c]/40 focus:border-[#06733c] outline-none text-white"
              placeholder="ឈ្មោះរបស់អ្នក"
            />
          </div>

          <div>
            <label className="block text-sm mb-1" htmlFor="email">
              អុីមែល
            </label>
            <input
              id="email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full rounded-lg px-4 py-2 bg-[#061e12] border border-[#06733c]/40 focus:border-[#06733c] outline-none text-white"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block text-sm mb-1" htmlFor="message">
              សារ
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              value={form.message}
              onChange={handleChange}
              required
              className="w-full rounded-lg px-4 py-2 bg-[#061e12] border border-[#06733c]/40 focus:border-[#06733c] outline-none text-white"
              placeholder="តើយើងអាចជួយអ្វីបានខ្លះ?"
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="bg-yellow-600 hover:bg-yellow-500 disabled:opacity-50 py-2 px-8 rounded-xl block mx-auto font-bold"
          >
            {status === "sending" ? "កំពុងផ្ញើ..." : "ផ្ញើសារ"}
          </button>

          {status === "sent" && (
            <p className="text-green-400 text-center text-sm">សារបានផ្ញើដោយជោគជ័យ! សូមអរគុណ។</p>
          )}
          {status === "error" && !firebaseEnabled && (
            <p className="text-yellow-400 text-center text-sm">
              Firebase មិនទាន់ត្រូវបានកំណត់រចនាសម្ព័ន្ធនៅឡើយ (មើល .env.example)។
            </p>
          )}
          {status === "error" && firebaseEnabled && (
            <p className="text-red-400 text-center text-sm">មានបញ្ហា សូមព្យាយាមម្តងទៀត។</p>
          )}
        </form>
      </div>
    </section>
  );
}
