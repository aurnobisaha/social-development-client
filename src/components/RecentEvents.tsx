
import Link from "next/link";

const events = [
  {
    id: 1,
    title: "Community Tree Plantation",
    type: "Plantation",
    location: "Sylhet, Bangladesh",
    date: "2027-01-15",
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600",
  },
  {
    id: 2,
    title: "Neighborhood Cleanup Drive",
    type: "Cleanup",
    location: "Dhaka, Bangladesh",
    date: "2027-01-20",
    image:
      "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=600",
  },
  {
    id: 3,
    title: "Winter Clothes Donation",
    type: "Donation",
    location: "Chattogram, Bangladesh",
    date: "2027-01-25",
    image:
      "https://images.unsplash.com/photo-1489493512598-d08130f49bea?w=600",
  },
  {
    id: 4,
    title: "Community Garden Project",
    type: "Plantation",
    location: "Rajshahi, Bangladesh",
    date: "2027-02-05",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600",
  },
  {
    id: 5,
    title: "Riverbank Cleanup",
    type: "Cleanup",
    location: "Sylhet, Bangladesh",
    date: "2027-02-10",
    image:
      "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=600",
  },
  {
    id: 6,
    title: "Food Distribution Program",
    type: "Donation",
    location: "Dhaka, Bangladesh",
    date: "2027-02-15",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600",
  },
];

const RecentEvents = () => {
  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <p className="text-green-700 font-semibold mb-3">
            UPCOMING EVENTS
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Join Our Recent Events
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore upcoming community events and become a part of
            positive change.
          </p>
        </div>

        {/* Event Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition"
            >
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-52 object-cover"
              />

              <div className="p-6">
                <span className="inline-block bg-green-100 text-green-700 text-sm px-3 py-1 rounded-full mb-3">
                  {event.type}
                </span>

                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {event.title}
                </h3>

                <p className="text-gray-600 text-sm mb-2">
                  📍 {event.location}
                </p>

                <p className="text-gray-600 text-sm mb-5">
                  📅 {event.date}
                </p>

                <Link
                  href={`/events/${event.id}`}
                  className="inline-block text-green-700 font-semibold hover:text-green-900 transition"
                >
                  View Details →
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link
            href="/upcoming-events"
            className="inline-block bg-green-700 text-white px-7 py-3 rounded-lg font-medium hover:bg-green-800 transition"
          >
            View All Events
          </Link>
        </div>
      </div>
    </section>
  );
};

export default RecentEvents;
