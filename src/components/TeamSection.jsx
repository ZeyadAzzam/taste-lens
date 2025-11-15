const TeamSection = ({ darkMode }) => {
  const teamMembers = [
    { name: "Hashem Alrabee", role: "Team Leader & Data Analyst" },
    { name: "Asem Abu Diak", role: "Database Developer" },
    { name: "Heba Mahaftha", role: "Front-End Developer" },
    { name: "Ekhlas AL-khaldy", role: "Back-End Developer" },
  ];

  return (
    <section
      className={`py-16 px-4 max-w-6xl mx-auto rounded-3xl my-8 transition-colors duration-300 ${
        darkMode ? "bg-gray-800" : "bg-gray-100"
      }`}
    >
      <div className="text-center mb-12">
        <h2
          className={`text-3xl md:text-4xl font-bold mb-4 ${
            darkMode ? "text-white" : "text-gray-800"
          }`}
        >
          Our Team
        </h2>
        <div
          className={`w-20 h-1 mx-auto ${
            darkMode ? "bg-purple-400" : "bg-purple-500"
          }`}
        ></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {teamMembers.map((member, index) => (
          <div
            key={index}
            className={`rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 ${
              darkMode
                ? "bg-gray-700 text-white hover:bg-gray-600"
                : "bg-white text-gray-800 hover:bg-gray-50"
            }`}
          >
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-lg">
              {member.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </div>
            <h4 className="font-bold mb-2">{member.name}</h4>
            <p
              className={`text-sm ${
                darkMode ? "text-gray-300" : "text-gray-600"
              }`}
            >
              {member.role}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TeamSection;
