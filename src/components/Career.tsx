import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container" id="experience">
      <div className="career-container">
        <h2>
          My <span>Experience</span>
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Inhouse Intern</h4>
                <h5>AWS Academy • Medi-Caps University</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Completed a 1-month internship (June 2025 – July 2025) focused on AWS
              Academy learning and hands-on practice with cloud fundamentals and services.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Project Intern</h4>
                <h5>DOIT&amp;C • Rajasthan Government</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Completed a 4-month internship at DOIT&amp;C (Department of Information
              Technology &amp; Communication), Jaipur, working in a government organization
              environment and contributing to project-based development.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
