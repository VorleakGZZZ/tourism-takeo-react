import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { mapAuthError } from "./SignIn";

export default function ForgotPassword() {
  const { resetPassword, firebaseEnabled } = useAuth();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); 
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      await resetPassword(email);
      setStatus("sent");
    } catch (err) {
      setError(mapAuthError(err));
      setStatus("error");
    }
  };

  return (
    <section className="bg-[#061e12] min-h-[70vh] flex items-center justify-center px-4 py-16 noto-sans-khmer">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-4 bg-[#093a21] px-6 md:px-10 py-10 rounded-2xl text-white"
      >
        <h1 className="text-2xl md:text-3xl font-bold text-center mb-2">កំណត់ពាក្យសម្ងាត់ឡើងវិញ</h1>
        <p className="text-sm text-gray-300 text-center">
          បញ្ចូលអុីមែលរបស់អ្នក ហើយយើងនឹងផ្ញើតំណភ្ជាប់សម្រាប់កំណត់ពាក្យសម្ងាត់ថ្មី។
        </p>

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
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg px-4 py-2 bg-[#061e12] border border-[#06733c]/40 focus:border-[#06733c] outline-none"
            placeholder="you@example.com"
          />
        </div>

        {status === "sent" && (
          <p className="text-green-400 text-sm text-center">
            បានផ្ញើតំណភ្ជាប់ទៅអុីមែលរបស់អ្នកហើយ! សូមពិនិត្យប្រអប់សំបុត្ររបស់អ្នក។
          </p>
        )}
        {status === "error" && <p className="text-red-400 text-sm text-center">{error}</p>}

        <button
          type="submit"
          disabled={status === "sending"}
          className="bg-yellow-600 hover:bg-yellow-500 disabled:opacity-50 py-2 px-8 rounded-xl block mx-auto font-bold"
        >
          {status === "sending" ? "កំពុងផ្ញើ..." : "ផ្ញើតំណភ្ជាប់"}
        </button>

        <p className="text-center text-sm text-gray-300">
          <Link to="/signin" className="text-green-400 hover:text-yellow-400 font-bold">
            ត្រឡប់ទៅចូលគណនី
          </Link>
        </p>
      </form>
    </section>
  );
}
