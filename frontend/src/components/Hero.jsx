import { motion } from "framer-motion";

function Hero() {
  return (
    <div className="relative text-center py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 min-h-screen overflow-hidden">
      
      {/* Animated Background Shapes */}
      <motion.div
        className="absolute top-10 left-10 w-60 h-60 bg-purple-300/30 rounded-full"
        animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity, repeatType: "loop" }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-72 h-72 bg-pink-300/30 rounded-full"
        animate={{ y: [0, 40, 0], x: [0, -30, 0] }}
        transition={{ duration: 10, repeat: Infinity, repeatType: "loop" }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 w-40 h-40 bg-blue-300/30 rounded-full"
        animate={{ y: [0, -20, 0], x: [0, 15, 0] }}
        transition={{ duration: 12, repeat: Infinity, repeatType: "loop" }}
      />

      {/* Hero Content */}
      <motion.h1
        className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-gray-800 relative z-10"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        Hi, I'm Developer 👋
      </motion.h1>

      <motion.p
        className="mt-4 text-lg sm:text-xl md:text-2xl text-gray-700 relative z-10"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
       Full stack developer (Software Engineer)
      </motion.p>

      {/* Buttons */}
      <motion.div
        className="mt-8 flex flex-col sm:flex-row justify-center gap-4 relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, staggerChildren: 0.2 }}
      >
        {/* Download CV */}
        <motion.a
          href="/cv.pdf"
          download
          className="bg-white text-blue-600 font-semibold px-6 py-3 rounded-full shadow-md hover:bg-blue-600 hover:text-white transition"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          Download CV
        </motion.a>

        {/* WhatsApp */}
        <motion.a
          href="https://wa.me/923XXXXXXXXX"
          target="_blank"
          className="bg-white text-green-500 font-semibold px-6 py-3 rounded-full shadow-md hover:bg-green-500 hover:text-white transition"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          WhatsApp
        </motion.a>
       
      </motion.div>
    </div>
  );
}

export default Hero;
