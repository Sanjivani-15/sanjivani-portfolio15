import { motion } from "framer-motion";

function Hero() {
  return (
    <section style={{ paddingTop: "120px", textAlign: "center" }}>
      <motion.h1
        style={{ fontSize: "42px" }}
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Hi, I'm Sanjivani Choudhari
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        Frontend Developer | React.js Developer
      </motion.p>
    </section>
  );
}

export default Hero;