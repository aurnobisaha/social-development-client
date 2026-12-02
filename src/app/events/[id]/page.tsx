
"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";

const events = [
  {
    id: 1,
    title: "Tree Plantation Campaign",
    type: "Environment",
    location: "Sylhet, Bangladesh",
    date: "2027-01-15",
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600",
    description:
      "Join our tree plantation campaign and help make the environment greener. Together, we can create a cleaner and healthier future for our community.",
  },
  {
    id: 2,
    title: "Community Clean-up",
    type: "Community",
    location: "Dhaka, Bangladesh",
    date: "2027-01-20",
    image:
      "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=600",
    description:
      "Take part in our community clean-up campaign. Help keep our surroundings clean and encourage others to protect the environment.",
  },
  {
    id: 3,
    title: "Food Distribution",
    type: "Donation",
    location: "Chittagong, Bangladesh",
    date: "2027-02-05",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600",
    description:
      "Join us in distributing food to people who need support. Your participation can make a meaningful difference.",
  },
  {
    id: 4,
    title: "Winter Clothes Donation",
    type: "Donation",
    location: "Rajshahi, Bangladesh",
    date: "2027-02-12",
    image:
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=600",
    description:
      "Help people stay warm this winter by participating in our winter clothes donation campaign.",
  },
];

export default function EventDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const event = events.find((item) => item.id === Number(id));

  const handleJoin = () => {
    if (!session) {
      router.push("/login");
      return;
    }

    toast.success("You are ready to join this event!");
  };

  if (!event) {
    return (
      <main className="flex-1 flex items-center justify-center bg-gray-50 px-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            Event Not Found
          </h1>
          <p className="text-gray-600">
            Sorry, this event does not exist.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 bg-gray-50 px-6 py-16">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-sm overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-72 md:h-96 object-cover"
        />

        <div className="p-6 md:p-10">
          <span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
            {event.type}
          </span>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-5 mb-6">
            {event.title}
          </h1>

          <div className="space-y-3 mb-8">
            <p className="text-gray-600">
              <span className="font-semibold text-gray-800">Location:</span>{" "}
              {event.location}
            </p>

            <p className="text-gray-600">
              <span className="font-semibold text-gray-800">Date:</span>{" "}
              {event.date}
            </p>
          </div>

          <div className="border-t border-gray-100 pt-6">
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              About This Event
            </h2>

            <p className="text-gray-600 leading-7">
              {event.description}
            </p>
          </div>

          <button
            onClick={handleJoin}
            disabled={isPending}
            className="mt-8 bg-green-700 text-white px-8 py-3 rounded-lg font-medium hover:bg-green-800 transition disabled:opacity-60"
          >
            {isPending ? "Please wait..." : "Join Event"}
          </button>
        </div>
      </div>
    </main>
  );
}
