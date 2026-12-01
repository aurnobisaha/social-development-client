
const events = [
  {
    id: 1,
    title: "Tree Plantation Campaign",
    type: "Environment",
    location: "Sylhet, Bangladesh",
    date: "2027-01-15",
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600",
  },
  {
    id: 2,
    title: "Community Clean-up",
    type: "Community",
    location: "Dhaka, Bangladesh",
    date: "2027-01-20",
    image:
      "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=600",
  },
  {
    id: 3,
    title: "Food Distribution",
    type: "Donation",
    location: "Chittagong, Bangladesh",
    date: "2027-02-05",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600",
  },
  {
    id: 4,
    title: "Winter Clothes Donation",
    type: "Donation",
    location: "Rajshahi, Bangladesh",
    date: "2027-02-12",
    image:
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=600",
  },
];

export default function UpcomingEventsPage() {
  return (
    <main className="flex-1 bg-gray-50 px-6 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Upcoming Events
          </h1>
          <p className="text-gray-600">
            Explore upcoming community events and become a part of positive change.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition"
            >
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-52 object-cover"
              />

              <div className="p-5">
                <span className="text-sm text-green-700 font-medium">
                  {event.type}
                </span>

                <h2 className="text-xl font-bold text-gray-900 mt-2 mb-3">
                  {event.title}
                </h2>

                <p className="text-gray-600 text-sm mb-2">
                  Location: {event.location}
                </p>

                <p className="text-gray-600 text-sm mb-5">
                  Date: {event.date}
                </p>

                <a
                  href={`/events/${event.id}`}
                  className="inline-block bg-green-700 text-white px-5 py-2 rounded-lg hover:bg-green-800 transition"
                >
                  View Event
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
