
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="w-full bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo + Website Name */}
        <Link href="/" className="flex items-center gap-3">
          <span className="w-12 h-12 bg-green-700 rounded-xl flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="27"
              height="27"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Hand */}
              <path d="M3 12.5 8.5 18a2 2 0 0 0 2.8 0l4.5-4.5a2 2 0 0 0-2.8-2.8L11 12.7" />
              <path d="m3 12.5 2-2 5.5 5.5" />
              <path d="M2 11.5 4 9.5" />

              {/* Heart */}
              <path d="M14 5.5a2.5 2.5 0 0 1 4.5-1.5 2.5 2.5 0 0 1 4.5 1.5c0 2.5-4.5 5-4.5 5s-4.5-2.5-4.5-5Z" />
            </svg>
          </span>

          <span className="text-xl font-semibold text-green-700">
            TogetherWeCan
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="text-gray-700 hover:text-green-700 transition"
          >
            Home
          </Link>

          <Link
            href="/upcoming-events"
            className="text-gray-700 hover:text-green-700 transition"
          >
            Upcoming Events
          </Link>

          <Link
            href="/login"
            className="bg-green-700 text-white px-5 py-2 rounded-lg hover:bg-green-800 transition"
          >
            Login
          </Link>
    
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

