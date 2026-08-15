import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function SignIn() {
  const { signIn, firebaseEnabled } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await signIn(form.email, form.password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(mapAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="bg-[#061e12] min-h-[70vh] flex items-center justify-center px-4 py-16 noto-sans-khmer">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-4 bg-[#093a21] px-6 md:px-10 py-10 rounded-2xl text-white"
      >
        <h1 className="text-2xl md:text-3xl font-bold text-center mb-2">ចូលគណនី</h1>

        {!firebaseEnabled && (
          <p className="text-yellow-400 text-sm text-center">
            Firebase មិនទាន់ត្រូវបានកំណត់រចនាសម្ព័ន្ធនៅឡើយ (មើល .env.example)
          </p>
        )}

        <div>
          <label className="block text-sm mb-1" htmlFor="email">
            អុីមែល
          </label>
          <input
            id="email"
            type="email"
            name="email"
            required
            value={form.email}
            onChange={handleChange}
            className="w-full rounded-lg px-4 py-2 bg-[#061e12] border border-[#06733c]/40 focus:border-[#06733c] outline-none"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label className="block text-sm mb-1" htmlFor="password">
            ពាក្យសម្ងាត់
          </label>
          <input
            id="password"
            type="password"
            name="password"
            required
            value={form.password}
            onChange={handleChange}
            className="w-full rounded-lg px-4 py-2 bg-[#061e12] border border-[#06733c]/40 focus:border-[#06733c] outline-none"
            placeholder="••••••••"
          />
        </div>

        <div className="text-right text-sm">
          <Link to="/forgot-password" className="text-green-400 hover:text-yellow-400">
            ភ្លេចពាក្យសម្ងាត់?
          </Link>
        </div>

        {error && <p className="text-red-400 text-sm text-center">{error}</p>}

        <button
          type="submit"
          disabled={busy}
          className="bg-yellow-600 hover:bg-yellow-500 disabled:opacity-50 py-2 px-8 rounded-xl block mx-auto font-bold"
        >
          {busy ? "កំពុងចូល..." : "ចូលគណនី"}
        </button>

        <p className="text-center text-sm text-gray-300">
          មិនទាន់មានគណនី?{" "}
          <Link to="/signup" className="text-green-400 hover:text-yellow-400 font-bold">
            បង្កើតគណនី
          </Link>
        </p>
      </form>
    </section>
  );
}

export function mapAuthError(err) {
  const code = err?.code || "";
  const map = {
    "auth/invalid-email": "អុីមែលមិនត្រឹមត្រូវ",
    "auth/user-not-found": "រកមិនឃើញគណនីនេះទេ",
    "auth/wrong-password": "ពាក្យសម្ងាត់មិនត្រឹមត្រូវ",
    "auth/invalid-credential": "អុីមែល ឬពាក្យសម្ងាត់មិនត្រឹមត្រូវ",
    "auth/email-already-in-use": "អុីមែលនេះត្រូវបានប្រើរួចហើយ",
    "auth/weak-password": "ពាក្យសម្ងាត់ខ្សោយពេក (យ៉ាងតិច ៦ តួអក្សរ)",
    "auth/too-many-requests": "ព្យាយាមច្រើនដងពេក សូមរង់ចាំបន្តិច",
  };
  return map[code] || err?.message || "មានបញ្ហា សូមព្យាយាមម្តងទៀត";
}
