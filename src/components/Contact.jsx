function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="section-heading">
        <p className="eyebrow">Contact</p>
        <h2>Let’s connect</h2>
        <p>I am always open to collaboration, internships, and new opportunities in AI and web development.</p>
      </div>
      <div className="contact-grid">
        <div className="contact-card">
          <h3>Email</h3>
          <a href="mailto:kandarpvyas@example.com">kandarpvyas@example.com</a>
        </div>
        <div className="contact-card">
          <h3>GitHub</h3>
          <a href="https://github.com" target="_blank" rel="noreferrer">
            github.com
          </a>
        </div>
        <div className="contact-card">
          <h3>LinkedIn</h3>
          <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
            linkedin.com
          </a>
        </div>
        <div className="contact-card">
          <h3>Location</h3>
          <p>Gujarat, India</p>
        </div>
      </div>
    </section>
  );
}

export default Contact;
