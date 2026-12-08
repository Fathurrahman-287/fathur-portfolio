
function Projects() {
  const projects = [
    {
      title: "Fisio Fix",
      category: "Web Development",
      description:
        "A web-based clinic appointment booking system developed for a physiotherapy centre.",
      person:"With Partner (2 people)",
      technologies: "PHP, MySQL, Bootstrap"
    },
    {
      title: "Personal Portfolio",
      category: "Frontend Development",
      description:
        "A personal portfolio website showcasing my background, skills and projects.",
        person:"Me",
        technologies: "React.js, Vite, CSS"
    }
  ];

  return (
    <section className="section" id="projects">
      <div className="section-heading">
        <p>MY RECENT WORK</p>
        <h2>Featured Projects</h2>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <span>{project.category}</span>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="project-person">
              Team : {project.person}</div>

            <div className="project-tech">
              {project.technologies}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
