
const joinedEvents = [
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
];

export default function JoinedEventsPage() {
  return (
    <main className="flex-1 bg-gray-50 px-6 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Joined Events
          </h1>
          <p className="text-gray-600">
            Explore the community events you have joined.
          </p>
        </div>

        {joinedEvents.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center shadow-sm">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              No Joined Events
            </h2>
            <p className="text-gray-500">
              You have not joined any events yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {joinedEvents.map((event) => (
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

                  <p className="text-gray-600 text-sm">
                    Date: {event.date}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
