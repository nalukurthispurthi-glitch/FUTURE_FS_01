import { motion } from "framer-motion";

function About() {
  return (
    <section
      id="about"
      className="py-24 px-8 max-w-6xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >

        <h2 className="text-5xl font-bold text-center mb-12 text-white">
          About Me
        </h2>

        <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-3xl p-10 shadow-xl">

          <p className="text-slate-300 leading-8 text-lg">
                    Motivated final-year B.Tech Computer Science Engineering student seeking an entry-level opportunity to gain industry experience, contribute effectively to organizational goals, and build a successful career through continuous learning and professional growth.
         </p>

        </div>

      </motion.div>
    </section>
  );
}

export default About;