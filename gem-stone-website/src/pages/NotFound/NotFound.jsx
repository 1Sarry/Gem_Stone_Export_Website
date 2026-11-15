import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-[#0a0f1d] px-6 py-20">
      <div className="text-center max-w-lg">
        <p className="text-[#E0A96D] text-sm font-semibold uppercase tracking-[0.25em] mb-4">
          Page Not Found
        </p>

        <h1 className="text-8xl sm:text-9xl font-serif font-bold text-white mb-6">
          404
        </h1>

        <h2 className="text-2xl font-serif font-semibold text-white mb-4">
          This Page Doesn't Exist
        </h2>

        <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-8">
          The page you're looking for may have been moved, removed, or is
          temporarily unavailable.
        </p>

        <Link
          to="/"
          className="inline-block bg-gradient-to-r from-[#E0A96D] to-[#c78b4e] text-[#0a0f1d] font-semibold text-sm px-8 py-3.5 rounded-xl hover:scale-105 transition-transform"
        >
          Return to Homepage
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
