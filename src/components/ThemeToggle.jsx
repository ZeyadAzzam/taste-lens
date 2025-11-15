const ThemeToggle = ({ darkMode, toggleDarkMode }) => {
  return (
    <div className="fixed top-4 right-4 z-50">
      <button
        onClick={toggleDarkMode}
        className={`p-3 rounded-full transition-all duration-300 transform hover:scale-110 ${
          darkMode
            ? "bg-yellow-400 text-gray-900 hover:bg-yellow-300"
            : "bg-purple-600 text-white hover:bg-purple-700"
        }`}
      >
        {darkMode ? "☀️" : "🌙"}
      </button>
    </div>
  );
};

export default ThemeToggle;
