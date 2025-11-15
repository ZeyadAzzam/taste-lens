const AudienceSection = ({ darkMode }) => {
  const audiences = [
    {
      title: "Young Adults & Explorers",
      description: "Ages 18-40 who love trying new food and activities",
      icon: "🎯",
      lightColor: "from-blue-500 to-blue-600",
      darkColor: "from-blue-600 to-blue-700",
    },
    {
      title: "The Indecisive",
      description: "For those who can't decide where to eat or what to do",
      icon: "🤔",
      lightColor: "from-purple-500 to-purple-600",
      darkColor: "from-purple-600 to-purple-700",
    },
    {
      title: "Tourists",
      description: "Seeking smart, personalized local guides",
      icon: "🧳",
      lightColor: "from-green-500 to-green-600",
      darkColor: "from-green-600 to-green-700",
    },
    {
      title: "Local Businesses",
      description: "Restaurants and venues looking to increase visibility",
      icon: "🏪",
      lightColor: "from-orange-500 to-orange-600",
      darkColor: "from-orange-600 to-orange-700",
    },
  ];

  return (
    <section className="py-16 px-4 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2
          className={`text-3xl md:text-4xl font-bold mb-4 ${
            darkMode ? "text-white" : "text-gray-800"
          }`}
        >
          Who Is It For?
        </h2>
        <div
          className={`w-20 h-1 mx-auto ${
            darkMode ? "bg-green-400" : "bg-green-500"
          }`}
        ></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {audiences.map((audience, index) => (
          <div
            key={index}
            className={`bg-gradient-to-br ${
              darkMode ? audience.darkColor : audience.lightColor
            } text-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2`}
          >
            <div className="text-3xl mb-4">{audience.icon}</div>
            <h4 className="text-xl font-bold mb-3">{audience.title}</h4>
            <p className="opacity-90">{audience.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AudienceSection;
