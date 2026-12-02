
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">
            TogetherWeCan
          </h2>
          <p className="text-sm leading-7 text-gray-400">
            Together, we can create positive change through community service,
            kindness, and meaningful social development activities.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Quick Links
          </h3>
          <div className="flex flex-col gap-3 text-sm">
            <Link href="/" className="hover:text-green-400 transition">
              Home
            </Link>
            <Link
              href="/upcoming-events"
              className="hover:text-green-400 transition"
            >
              Upcoming Events
            </Link>
            <Link href="/login" className="hover:text-green-400 transition">
              Login
            </Link>
            <Link href="/register" className="hover:text-green-400 transition">
              Register
            </Link>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Contact Us
          </h3>
          <p className="text-sm text-gray-400 mb-3">
            Have an idea or want to contribute?
          </p>
          <p className="text-sm">Together, we make a difference.</p>
        </div>
      </div>

      <div className="border-t border-gray-800 py-5 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} TogetherWeCan. All rights reserved.
      </div>
    </footer>
  );
}
