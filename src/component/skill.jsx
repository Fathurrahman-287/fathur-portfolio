
function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React.js",
    "Python",
    "PHP",
    "Power BI",
    "Git & GitHub"
  ];

  return (
    <section className="section" id="skills">
      <div className="section-heading">
        <p>WHAT I CAN DO</p>
        <h2>Technical Skills</h2>
      </div>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
