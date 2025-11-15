const Footer = ({ darkMode }) => {
  return (
    <footer
      className={`py-12 px-4 transition-colors duration-300 ${
        darkMode ? "bg-gray-800 text-white" : "bg-gray-900 text-white"
      }`}
    >
      <div className="max-w-6xl mx-auto text-center">
        <p className="opacity-75 text-lg">
          © 2025 Taste-Lens Team. Faculty of Information Technology and Computer
          Science.
        </p>
        <p className="opacity-60 mt-2">
          Building the future of personalized recommendations with AI
        </p>
      </div>
    </footer>
  );
};

export default Footer;
