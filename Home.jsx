import { useState } from "react";

const Home = () => {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Complete React project", description: "Finish portfolio website" },
    { id: 2, title: "Study Networking", description: "Prepare for exam" },
    { id: 3, title: "Exercise", description: "Do 30 mins workout" },
  ]);

  return (
    <div className="container mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6 text-center text-blue-600">My To-Do List</h2>
      <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
        {tasks.map((task) => (
          <div key={task.id} className="bg-white p-4 shadow-lg rounded-xl border hover:scale-105 transition">
            <h3 className="text-xl font-semibold text-blue-700 mb-2">{task.title}</h3>
            <p className="text-gray-600">{task.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;