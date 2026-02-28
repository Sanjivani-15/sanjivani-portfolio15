import { motion } from "framer-motion";

function Skills() {
  return (
    <section id="skills">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Technical Skills
      </motion.h2>

      <motion.div
        className="card"
        initial={{ x: -100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h3>Frontend</h3>
        <p>React.js, HTML, CSS, JavaScript, Bootstrap, Material UI</p>
      </motion.div>

      <motion.div
        className="card"
        initial={{ x: 100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h3>Backend</h3>
        <p>MongoDB, MySQL, RESTful APIs</p>
      </motion.div>
    </section>
  );
}

export default Skills;