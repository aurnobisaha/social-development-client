
const images = [
  {
    image:
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=600",
    title: "Helping Communities",
  },
  {
    image:
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=600",
    title: "Working Together",
  },
  {
    image:
      "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=600",
    title: "Making a Difference",
  },
  {
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600",
    title: "Supporting People",
  },
];

const CommunityGallery = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Community in Action
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Together, we can create meaningful change through small acts of
            kindness and community service.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {images.map((item, index) => (
            <div key={index} className="group overflow-hidden rounded-xl">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-64 object-cover group-hover:scale-105 transition duration-300"
              />
              <h3 className="text-center font-semibold text-gray-800 mt-4">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CommunityGallery;

