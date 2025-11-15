const HeroSection = ({ darkMode }) => {
  return (
    <header
      className={`py-20 px-4 transition-colors duration-300 ${
        darkMode
          ? "bg-gradient-to-r from-gray-800 to-purple-900"
          : "bg-gradient-to-r from-purple-600 to-pink-600"
      } text-white`}
    >
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Welcome to <span className="text-yellow-300">Taste-Lens</span>
        </h1>
        <p className="text-xl md:text-2xl opacity-90 mb-8">
          Discover Your Next Perfect Experience, Powered by AI
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            className={`font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 ${
              darkMode
                ? "bg-white text-purple-600 hover:bg-gray-100"
                : "bg-white text-purple-600 hover:bg-gray-100"
            }`}
          >
            Get Started
          </button>
          <button className="bg-transparent hover:bg-white hover:text-purple-600 text-white font-bold py-3 px-8 rounded-full border-2 border-white transition-all duration-300">
            Watch Demo
          </button>
        </div>
      </div>
    </header>
  );
};

export default HeroSection;
