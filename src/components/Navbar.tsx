
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";

const Navbar = () => {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const handleLogout = async () => {
    try {
      await authClient.signOut();
      toast.success("Logout successful!");

      setTimeout(() => {
        router.push("/login");
        router.refresh();
      }, 1000);
    } catch {
      toast.error("Logout failed. Please try again.");
    }
  };

  const user = session?.user;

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
              <path d="M3 12.5 8.5 18a2 2 0 0 0 2.8 0l4.5-4.5a2 2 0 0 0-2.8-2.8L11 12.7" />
              <path d="m3 12.5 2-2 5.5 5.5" />
              <path d="M2 11.5 4 9.5" />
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

          {/* Upcoming Events - Public Page */}
          <Link
            href="/upcoming-events"
            className="text-gray-700 hover:text-green-700 transition"
          >
            Upcoming Events
          </Link>

          {!isPending && (
            user ? (
              <div className="relative group">
                <button
                  type="button"
                  title={user.name}
                  className="flex items-center gap-2"
                >
                  {user.image ? (
                    <img
                      src={user.image}
                      alt="Profile"
                      className="w-11 h-11 rounded-full object-cover border-2 border-green-700"
                    />
                  ) : (
                    <span className="w-11 h-11 rounded-full bg-green-700 text-white flex items-center justify-center font-semibold text-lg">
                      {user.name?.charAt(0).toUpperCase()}
                    </span>
                  )}
                </button>

                {/* Profile Dropdown */}
                <div className="absolute right-0 top-full pt-2 w-56 hidden group-hover:block z-50">
                  <div className="bg-white rounded-xl shadow-lg border border-gray-100 py-3">
                    <p className="px-4 py-2 font-semibold text-gray-800">
                      {user.name}
                    </p>

                    <div className="border-t border-gray-100 my-2" />

                    <Link
                      href="/create-event"
                      className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-700"
                    >
                      Create Event
                    </Link>

                    <Link
                      href="/manage-events"
                      className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-700"
                    >
                      Manage Events
                    </Link>

                    <Link
                      href="/joined-events"
                      className="block px-4 py-2 text-gray-700 hover:bg-green-50 hover:text-green-700"
                    >
                      Joined Events
                    </Link>

                    <div className="border-t border-gray-100 my-2" />

                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <Link
                href="/login"
                className="bg-green-700 text-white px-5 py-2 rounded-lg hover:bg-green-800 transition"
              >
                Login
              </Link>
            )
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;



