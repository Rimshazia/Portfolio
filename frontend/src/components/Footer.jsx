import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h3
          className="text-xl sm:text-2xl font-semibold mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          Connect with me
        </motion.h3>

        {/* Icons */}
        <motion.div className="flex justify-center gap-8 mb-6 text-3xl">
          <motion.a
            href="www.linkedin.com"
            target="_blank"
            className="text-blue-600"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaLinkedin />
          </motion.a>

          <motion.a
            href="https://github.com"
            target="_blank"
            className="text-gray-200"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaGithub />
          </motion.a>

          <motion.a
            href="https://www.instagram.com"
            target="_blank"
            className="text-pink-500"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaInstagram />
          </motion.a>

          <motion.a
            href="mailto:XYZ@gmail.com"
            className="text-red-500"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.95 }}
          >
            <HiOutlineMail />
          </motion.a>
        </motion.div>

        <motion.p
          className="text-gray-400 text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          © 2025 Developer. All rights reserved.
        </motion.p>
      </div>
    </footer>
  );
}

export default Footer;
