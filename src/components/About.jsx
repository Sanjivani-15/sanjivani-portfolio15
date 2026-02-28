import { motion } from "framer-motion";

function About() {
  return (
    <section id="about">
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        About Me
      </motion.h2>

      <motion.div
        className="card"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <p>
          Motivated and detail-oriented IT professional with expertise in web development.
          Experienced in creating interactive dashboards and responsive web applications.
          Skilled in React.js, RESTful APIs, MongoDB, and MySQL.
        </p>
      </motion.div>
    </section>
  );
}

export default About;