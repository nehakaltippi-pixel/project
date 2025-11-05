const About = () => {
  return (
    <div className="container mx-auto p-6">
      <h2 className="text-3xl font-bold mb-4 text-center text-blue-600">About Us</h2>
      <div className="bg-white p-6 rounded-2xl shadow-lg max-w-3xl mx-auto text-center">
        <img
          src="https://via.placeholder.com/120"
          alt="Profile"
          className="w-24 h-24 rounded-full mx-auto mb-4"
        />
        <h3 className="text-2xl font-semibold text-blue-700">Neha Kaltippi</h3>
        <p className="text-gray-600 mt-2">
          Passionate full-stack developer building modern web applications using React, Node.js, and Tailwind CSS.  
          This website demonstrates routing, UI design, and interactivity.
        </p>
      </div>
    </div>
  );
};

export default About;