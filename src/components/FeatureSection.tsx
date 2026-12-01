
const features = [
  {
    icon: "🌱",
    title: "Tree Plantation",
    description:
      "Help make our environment greener by joining tree plantation events in your community.",
  },
  {
    icon: "🧹",
    title: "Community Cleanup",
    description:
      "Work together to keep your neighborhood clean, safe, and beautiful.",
  },
  {
    icon: "❤️",
    title: "Donation Drives",
    description:
      "Support people in need by participating in community donation campaigns.",
  },
];

const FeatureSection = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-green-700 font-semibold mb-3">
            WHAT WE DO
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Make a Difference Together
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover different ways to contribute to your community
            and create positive changes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white border border-gray-200 rounded-2xl p-8 text-center hover:shadow-lg transition"
            >
              <div className="text-5xl mb-5">{feature.icon}</div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
