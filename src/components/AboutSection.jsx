import React from "react";

const AboutSection = ({ darkMode }) => {
  return (
    <section className="py-16 px-4 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2
          className={`text-3xl md:text-4xl font-bold mb-4 ${
            darkMode ? "text-white" : "text-gray-800"
          }`}
        >
          About Taste-Lens
        </h2>
        <div
          className={`w-20 h-1 mx-auto ${
            darkMode ? "bg-yellow-400" : "bg-pink-500"
          }`}
        ></div>
      </div>

      <div
        className={`rounded-2xl shadow-xl p-8 md:p-12 transition-colors duration-300 ${
          darkMode ? "bg-gray-800 text-gray-200" : "bg-white text-gray-700"
        }`}
      >
        <p className="text-lg mb-6 leading-relaxed">
          Taste-Lens is an intelligent{" "}
          <span
            className={`font-semibold ${
              darkMode ? "text-yellow-300" : "text-purple-600"
            }`}
          >
            cross-platform application (mobile and web)
          </span>{" "}
          powered by Artificial Intelligence (AI). It helps you discover food
          and entertainment experiences that perfectly match your{" "}
          <span
            className={`font-semibold ${
              darkMode ? "text-yellow-300" : "text-purple-600"
            }`}
          >
            mood, preferences, and location
          </span>
          .
        </p>
        <p className="text-lg leading-relaxed">
          Our goal is to bring technology closer to human emotions, offering{" "}
          <span
            className={`font-semibold ${
              darkMode ? "text-yellow-300" : "text-purple-600"
            }`}
          >
            personalized, adaptive, and context-aware recommendations
          </span>{" "}
          that evolve with you.
        </p>
      </div>
    </section>
  );
};

export default AboutSection;
