function Hero() {
    return (
        <section className="hero" id="home">
            <div className="hero-content">
                <p className="hero-label">
                    IT STUDENT / ASPIRING DEVELOPER
                </p>

                <h1>
                    Hi, I'm <span>Fathur Rahman.</span>
                </h1>

                <h2>
                    Building Digital Experiences.
                </h2>

                <p className="hero-description">
                    Diploma in Information Technology student
                    with an interest in web development,
                    database management and data analytics.
                </p>

                <div className="hero-buttons">
                    <a href="#projects" className="primary-button">
                        View My Work
                    </a>

                    <a href="#contact" className="secondary-button">
                        Contact Me
                    </a>
                </div>
            </div>

            <div className="hero-image">
                <img src="././public/Profile-pic.png" alt="Fathur"/>
            </div>

        </section>
    );
}
export default Hero;
