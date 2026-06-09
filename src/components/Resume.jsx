function Resume() {
  return (
    <section id="resume" className="py-16 px-8">
      <h2 className="text-4xl font-bold text-center mb-8">
        My Resume
      </h2>

      <object
        data="/resume.pdf"
        type="application/pdf"
        width="100%"
        height="900px"
      >
        <p>
          Unable to display PDF.
          <a href="/resume.pdf" target="_blank" rel="noreferrer">
            Open Resume
          </a>
        </p>
      </object>
    </section>
  );
}

export default Resume;