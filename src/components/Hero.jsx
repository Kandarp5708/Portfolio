import SocialLinks from './SocialLinks';

function Hero({ name }) {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <p className="eyebrow">Portfolio</p>
        <h1>{name}</h1>
        <h2>AI &amp; Machine Learning Student</h2>
        <p className="hero-tagline">
          Building intelligent applications using AI, Machine Learning, and Full-Stack Development.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects">
            View Projects
          </a>
          <a className="btn btn-secondary" href="#contact">
            Contact Me
          </a>
        </div>
        <SocialLinks />
      </div>
    </section>
  );
}

export default Hero;
