import "./styles/Education.css";

const Education = () => {
  return (
    <div className="education-section section-container" id="education">
      <div className="education-container">
        <h2>
          My <span>Education</span>
        </h2>

        <div className="education-grid">
          <div className="education-card">
            <div className="education-card-top">
              <h4>10th (2020)</h4>
              <span className="education-score">82%</span>
            </div>
            <h5>Scholars' Den H.S. School</h5>
            <p>Khandwa, Madhya Pradesh</p>
          </div>

          <div className="education-card">
            <div className="education-card-top">
              <h4>12th (2022)</h4>
              <span className="education-score">69%</span>
            </div>
            <h5>Lotus Public School</h5>
            <p>Indore, Madhya Pradesh</p>
          </div>

          <div className="education-card">
            <div className="education-card-top">
              <h4>B.Tech (CSE) (2022–2026)</h4>
              <span className="education-score">6.7 CGPA</span>
            </div>
            <h5>Medi-Caps University</h5>
            <p>Indore, Madhya Pradesh</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Education;

