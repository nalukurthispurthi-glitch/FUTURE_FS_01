import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhone,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="py-24 px-6 flex justify-center items-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="
          max-w-4xl
          w-full
          backdrop-blur-lg
          bg-white/5
          border
          border-white/10
          rounded-3xl
          p-10
          shadow-2xl
        "
      >
        <h2 className="text-5xl font-bold text-center mb-4 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          Contact Me
        </h2>

        <p className="text-center text-slate-400 mb-10">
          I'm open to internships, freelance projects, and
          collaboration opportunities.
        </p>

        <div className="grid md:grid-cols-2 gap-6">

          {/* Email */}
          <motion.a
            whileHover={{ scale: 1.05 }}
            href="mailto:nalukurthispurthi@gmail.com"
            className="
              flex items-center gap-4
              p-5
              rounded-2xl
              bg-slate-800/50
              border border-slate-700
              hover:border-cyan-400
              transition
            "
          >
            <FaEnvelope className="text-3xl text-cyan-400" />
            <div>
              <h3 className="font-semibold">Email</h3>
              <p className="text-slate-400">
                nalukurthispurthi@gmail.com
              </p>
            </div>
          </motion.a>

          {/* Phone */}
          <motion.a
            whileHover={{ scale: 1.05 }}
            href="tel:+918125882444"
            className="
              flex items-center gap-4
              p-5
              rounded-2xl
              bg-slate-800/50
              border border-slate-700
              hover:border-green-400
              transition
            "
          >
            <FaPhone className="text-3xl text-green-400" />
            <div>
              <h3 className="font-semibold">Phone</h3>
              <p className="text-slate-400">
                +91 81258 82444
              </p>
            </div>
          </motion.a>

          {/* LinkedIn */}
          <motion.a
            whileHover={{ scale: 1.05 }}
            href="https://www.linkedin.com/in/spurthi-nalukurthi-2a7b8538a"
            target="_blank"
            rel="noreferrer"
            className="
              flex items-center gap-4
              p-5
              rounded-2xl
              bg-slate-800/50
              border border-slate-700
              hover:border-blue-400
              transition
            "
          >
            <FaLinkedin className="text-3xl text-blue-500" />
            <div>
              <h3 className="font-semibold">LinkedIn</h3>
              <p className="text-slate-400">
                View Profile
              </p>
            </div>
          </motion.a>

          {/* GitHub */}
          <motion.a
            whileHover={{ scale: 1.05 }}
            href="https://github.com/nalukurthispurthi-glitch"
            target="_blank"
            rel="noreferrer"
            className="
              flex items-center gap-4
              p-5
              rounded-2xl
              bg-slate-800/50
              border border-slate-700
              hover:border-purple-400
              transition
            "
          >
            <FaGithub className="text-3xl text-purple-400" />
            <div>
              <h3 className="font-semibold">GitHub</h3>
              <p className="text-slate-400">
                View Repositories
              </p>
            </div>
          </motion.a>

        </div>
      </motion.div>
    </section>
  );
}

export default Contact;