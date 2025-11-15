const ObjectivesSection = ({ darkMode }) => {
  const objectives = [
    "Utilize AI to analyze your mood and preferences for tailored suggestions",
    "Enhance your experience through continuous learning from your feedback",
    "Support local businesses by connecting them with interested customers",
    "Integrate real-time, location-based technology for accurate recommendations",
    "Build a self-improving recommendation system that gets smarter over time",
    "Combine technology and creativity for positive social impact",
  ];

  return (
    <section
      className={`py-16 px-4 max-w-6xl mx-auto rounded-3xl shadow-lg my-8 transition-colors duration-300 ${
        darkMode ? "bg-gray-800" : "bg-white"
      }`}
    >
      <div className="text-center mb-12">
        <h2
          className={`text-3xl md:text-4xl font-bold mb-4 ${
            darkMode ? "text-white" : "text-gray-800"
          }`}
        >
          Our Objectives
        </h2>
        <div
          className={`w-20 h-1 mx-auto ${
            darkMode ? "bg-blue-400" : "bg-blue-500"
          }`}
        ></div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {objectives.map((objective, index) => (
          <div
            key={index}
            className={`p-6 rounded-xl border transition-all duration-300 ${
              darkMode
                ? "bg-gray-700 border-gray-600 text-gray-200 hover:bg-gray-600"
                : "bg-gradient-to-br from-blue-50 to-purple-50 border-blue-100 text-gray-700 hover:shadow-lg"
            }`}
          >
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center mt-1">
                <span className="text-white text-sm">✓</span>
              </div>
              <p className="font-medium">{objective}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ObjectivesSection;
