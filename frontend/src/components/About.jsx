import { motion } from "framer-motion";

function About() {
  const skills = [
    "React",
    "Tailwind CSS",
    "JavaScript",
    "HTML",
    "CSS",
    "Git & GitHub",
    "Mongo db",
    "Nodejs"
  ];

  return (
    <div className="py-24 px-4 sm:px-6 lg:px-8 bg-white/90 relative">
      {/* Section Title */}
      <motion.h2
        className="text-3xl sm:text-4xl font-bold text-gray-800 text-center mb-8"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        About Me
      </motion.h2>

      {/* Summary */}
      <motion.p
        className="max-w-3xl mx-auto text-gray-700 text-center text-lg sm:text-xl mb-12"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        Hi! I'm Rimsha, a passionate Full stack Developer specializing in React and Tailwind CSS. I love creating interactive, responsive, and modern web applications. My goal is to deliver professional and visually appealing interfaces that users enjoy.
      </motion.p>

      {/* Skills */}
      <motion.div
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            className="bg-blue-50/80 text-blue-800 font-semibold py-3 px-4 rounded-xl shadow-md hover:shadow-xl hover:scale-105 transition-transform text-center"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { delay: index * 0.1 } }
            }}
          >
            {skill}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export default About;
