import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="bg-[#061e12] text-white min-h-[60vh] flex flex-col items-center justify-center gap-4 py-20">
      <h1 className="text-3xl font-bold">404 — រកមិនឃើញទំព័រ</h1>
      <Link to="/" className="bg-yellow-600 hover:bg-yellow-500 py-2 px-6 rounded-xl">
        ត្រឡប់ទៅទំព័រដើម
      </Link>
    </section>
  );
}
