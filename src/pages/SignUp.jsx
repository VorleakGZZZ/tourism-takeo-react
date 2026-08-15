import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { mapAuthError } from "./SignIn";

export default function SignUp() {
  const { signUp, firebaseEnabled } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirm) {
      setError("ពាក្យសម្ងាត់មិនដូចគ្នាទេ");
      return;
    }

    setBusy(true);
    try {
      await signUp(form.email, form.password, form.name);
      navigate("/", { replace: true });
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
        <h1 className="text-2xl md:text-3xl font-bold text-center mb-2">បង្កើតគណនី</h1>

        {!firebaseEnabled && (
          <p className="text-yellow-400 text-sm text-center">
            Firebase មិនទាន់ត្រូវបានកំណត់រចនាសម្ព័ន្ធនៅឡើយ (មើល .env.example)
          </p>
        )}

        <div>
          <label className="block text-sm mb-1" htmlFor="name">
            ឈ្មោះ
          </label>
          <input
            id="name"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            className="w-full rounded-lg px-4 py-2 bg-[#061e12] border border-[#06733c]/40 focus:border-[#06733c] outline-none"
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
            minLength={6}
            value={form.password}
            onChange={handleChange}
            className="w-full rounded-lg px-4 py-2 bg-[#061e12] border border-[#06733c]/40 focus:border-[#06733c] outline-none"
            placeholder="យ៉ាងតិច ៦ តួអក្សរ"
          />
        </div>

        <div>
          <label className="block text-sm mb-1" htmlFor="confirm">
            បញ្ជាក់ពាក្យសម្ងាត់
          </label>
          <input
            id="confirm"
            type="password"
            name="confirm"
            required
            value={form.confirm}
            onChange={handleChange}
            className="w-full rounded-lg px-4 py-2 bg-[#061e12] border border-[#06733c]/40 focus:border-[#06733c] outline-none"
            placeholder="••••••••"
          />
        </div>

        {error && <p className="text-red-400 text-sm text-center">{error}</p>}

        <button
          type="submit"
          disabled={busy}
          className="bg-yellow-600 hover:bg-yellow-500 disabled:opacity-50 py-2 px-8 rounded-xl block mx-auto font-bold"
        >
          {busy ? "កំពុងបង្កើត..." : "បង្កើតគណនី"}
        </button>

        <p className="text-center text-sm text-gray-300">
          មានគណនីរួចហើយ?{" "}
          <Link to="/signin" className="text-green-400 hover:text-yellow-400 font-bold">
            ចូលគណនី
          </Link>
        </p>
      </form>
    </section>
  );
}
