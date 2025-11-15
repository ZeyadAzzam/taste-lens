const CTASection = ({ darkMode }) => {
  return (
    <section
      className={`py-20 px-4 transition-colors duration-300 ${
        darkMode
          ? "bg-gradient-to-r from-gray-800 to-gray-900"
          : "bg-gradient-to-r from-gray-900 to-black"
      } text-white`}
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-6">
          Ready to Explore?
        </h2>
        <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
          Join Taste-Lens today and transform your mood into unforgettable
          experiences.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-4 px-12 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg">
            Start Your Journey
          </button>
          <button className="bg-transparent hover:bg-white hover:text-gray-900 text-white font-bold py-4 px-12 rounded-full border-2 border-white transition-all duration-300">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
