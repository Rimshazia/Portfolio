import { motion, useReducedMotion } from 'framer-motion';

const list = {
  hidden: {},
  show: { transition: { delayChildren: 0.3, staggerChildren: 0.55 } },
};
const bubble = {
  hidden: { opacity: 0, y: 6 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

// Decorative phone screen, shown while the project has no screenshot.
export default function ChatMockup() {
  const reduce = useReducedMotion();

  return (
    <div className="chat-mockup" aria-hidden="true">
      <div className="phone">
        <div className="phone-bar">
          <span className="bot-avatar">
            <span />
            <span />
          </span>
          Chatbot
        </div>
        <motion.div
          className="phone-chat"
          variants={list}
          initial={reduce ? false : 'hidden'}
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
        >
          <motion.p className="bubble bubble-bot" variants={bubble}>
            Hi! How can I help you today?
          </motion.p>
          <motion.p className="bubble bubble-user" variants={bubble}>
            What can you do?
          </motion.p>
          <motion.div className="bubble bubble-bot typing" variants={bubble}>
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                animate={reduce ? undefined : { opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
                transition={{ duration: 0.9, delay: i * 0.15, repeat: Infinity }}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
