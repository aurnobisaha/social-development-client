
"use client";

import { useState } from "react";
import toast from "react-hot-toast";

export default function CreateEventPage() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const eventDate = new Date(formData.get("date") as string);

    if (eventDate <= new Date()) {
      toast.error("Please select a future date.");
      return;
    }

    setLoading(true);

    // Backend will be connected later
    console.log("Event Details:", Object.fromEntries(formData));

    toast.success("Event form submitted successfully!");
    form.reset();
    setLoading(false);
  };

  return (
    <main className="flex-1 bg-gray-50 px-6 py-16">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Create an Event
          </h1>
          <p className="text-gray-600">
            Organize a community event and make a positive difference.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-2xl shadow-sm space-y-6"
        >
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Event Title
            </label>
            <input
              type="text"
              name="title"
              placeholder="Enter event title"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-700"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Description
            </label>
            <textarea
              name="description"
              rows={4}
              placeholder="Describe your event..."
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-700"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Event Type
            </label>
            <select
              name="type"
              required
              defaultValue=""
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-700"
            >
              <option value="" disabled>
                Select event type
              </option>
              <option value="Environment">Environment</option>
              <option value="Community">Community</option>
              <option value="Donation">Donation</option>
              <option value="Education">Education</option>
              <option value="Health">Health</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Thumbnail Image URL
            </label>
            <input
              type="url"
              name="image"
              placeholder="https://example.com/image.jpg"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-700"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Location
            </label>
            <input
              type="text"
              name="location"
              placeholder="Enter event location"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-700"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Event Date
            </label>
            <input
              type="date"
              name="date"
              min={new Date().toISOString().split("T")[0]}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-green-700"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-700 text-white font-semibold py-3 rounded-lg hover:bg-green-800 transition disabled:opacity-60"
          >
            {loading ? "Creating..." : "Create Event"}
          </button>
        </form>
      </div>
    </main>
  );
}
