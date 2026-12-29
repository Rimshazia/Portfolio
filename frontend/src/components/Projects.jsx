import { motion } from "framer-motion";

function Projects() {
  const projects = [   // name should be plural to match map
    {
      name: "Portfolio Website",
      description: "My personal portfolio built with React and Tailwind CSS.",
      link: "#" // deploy ke baad live link
    },
    {
      name: "Gym Website",
      description: "Responsive design with various features",
      link: "#"
    },
    {
      name: "Book store",
      description: "Simple book app with React hooks and localStorage.",
      link: "#"
    },
    {
      name: "English Language Learning App",
      description: "Weather forecasting app using API integration. Final year project",
      link: "#"
    }
  ];

  return (
    <div className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-50 to-pink-50">
      {/* Section Title */}
      <motion.h2
        className="text-3xl sm:text-4xl font-bold text-gray-800 text-center mb-12"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        My Projects
      </motion.h2>

      {/* Projects Grid */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {projects.map((project, index) => (
          <motion.a
            key={index}
            href={project.link}
            target="_blank"
            className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl hover:scale-105 transition-transform block"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { delay: index * 0.2 } }
            }}
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{project.name}</h3>
            <p className="text-gray-600">{project.description}</p>
          </motion.a>
        ))}
      </motion.div>
    </div>
  );
}

export default Projects;
