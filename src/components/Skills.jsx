function Skills() {

  const skills = [
    "HTML",
    "CSS",
    "React",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Git",
    "GitHub"
  ];

  return (
    <section id="skills" className="py-24">

      <h2 className="text-5xl font-bold text-center text-white mb-12">
        Skills
      </h2>

      <div className="flex flex-wrap justify-center gap-5">

        {skills.map((skill) => (
          <div
            key={skill}
            className="
            px-6 py-3
            rounded-xl
            bg-cyan-500/10
            border border-cyan-400/20
            text-cyan-300
            hover:scale-110
            transition-all duration-300
            "
          >
            {skill}
          </div>
        ))}

      </div>

    </section>
  );
}

export default Skills;