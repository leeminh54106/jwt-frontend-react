

const About = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 text-center">
      <h1 className="text-3xl md:text-5xl font-bold mb-4">About Us</h1>
      <p className="max-w-2xl text-gray-600 mb-6">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
        incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.
      </p>
      <a
        href="/"
        className="bg-gray-800 hover:bg-gray-900 text-white font-semibold py-2 px-5 rounded-lg transition"
      >
        Back to Home
      </a>
    </div>
  );
};
export default About;