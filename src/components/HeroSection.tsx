
import Link from "next/link";

const HeroSection = () => {
  return (
    <section className="bg-green-50 px-6 py-24">
      <div className="max-w-7xl mx-auto text-center">
        <span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
          Together for a Better Tomorrow
        </span>

        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
          Small Actions,
          <span className="text-green-700"> Big Changes</span>
        </h1>

        <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-8">
          Join hands with your community to make a positive impact.
          Participate in local events, help people, and build a better
          tomorrow together.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/upcoming-events"
            className="bg-green-700 text-white px-7 py-3 rounded-lg font-medium hover:bg-green-800 transition"
          >
            Explore Events
          </Link>

          <Link
            href="/register"
            className="border border-green-700 text-green-700 px-7 py-3 rounded-lg font-medium hover:bg-green-100 transition"
          >
            Join Our Community
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
