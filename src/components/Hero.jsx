import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden">

      {/* Background Glow Effects */}
      <div className="absolute inset-0 -z-10">

        <div className="absolute top-20 left-20 w-96 h-96 bg-cyan-500 opacity-20 blur-3xl rounded-full animate-pulse"></div>

        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500 opacity-20 blur-3xl rounded-full animate-pulse"></div>

        <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-blue-500 opacity-10 blur-3xl rounded-full"></div>

      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="uppercase tracking-[8px] text-cyan-400 mb-4"
      >
        Welcome To My Portfolio
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: -80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="
          text-6xl md:text-8xl
          font-extrabold
          bg-gradient-to-r
          from-cyan-400
          via-purple-400
          to-pink-400
          bg-clip-text
          text-transparent
        "
      >
        SPURTHI
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-2xl md:text-3xl text-slate-300 mt-6"
      >
         Web Developer
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="
          max-w-2xl
          text-slate-400
          text-lg
          mt-6
        "
      >
        Building modern web applications with
        React, Node.js, MongoDB and Tailwind CSS.
        Passionate about creating responsive and
        user-friendly digital experiences.
      </motion.p>

      {/* Buttons */}
      <div className="flex flex-wrap justify-center gap-4 mt-10">

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="
            px-8 py-3
            rounded-xl
            bg-gradient-to-r
            from-cyan-500
            to-purple-500
            text-white
            hover:scale-105
            transition
          "
        >
          View Resume
        </a>

        <a
          href="https://github.com/nalukurthispurthi-glitch"
          target="_blank"
          rel="noreferrer"
          className="
            px-8 py-3
            rounded-xl
            border border-cyan-400
            text-cyan-400
            hover:bg-cyan-400
            hover:text-black
            transition
          "
        >
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/spurthi-nalukurthi-2a7b8538a"
          target="_blank"
          rel="noreferrer"
          className="
            px-8 py-3
            rounded-xl
            border border-purple-400
            text-purple-400
            hover:bg-purple-400
            hover:text-black
            transition
          "
        >
          LinkedIn
        </a>

      </div>

      {/* Tech Stack Floating Tags */}
      <div className="flex flex-wrap justify-center gap-4 mt-12">

        {[
          "React",
          "Python",
          "Node.js",
          "MongoDB",
          "Tailwind",
          "GitHub",
        ].map((tech) => (
          <span
            key={tech}
            className="
              px-4 py-2
              rounded-full
              bg-white/5
              border border-white/10
              text-slate-300
              backdrop-blur-md
              hover:scale-110
              transition
            "
          >
            {tech}
          </span>
        ))}

      </div>

    </section>
  );
}

export default Hero;