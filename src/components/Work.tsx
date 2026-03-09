import { useState, useCallback } from "react";
import "./styles/Work.css";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

type Project = {
  title: string;
  category: string;
  tools: string;
  description?: string;
};

const projects: Project[] = [
  {
    title: "Community Web App",
    category: "Community Platform",
    tools: "HTML, CSS, JavaScript, PHP, MySQL",
    description:
      "A community-focused web app with core pages and database-backed features, designed to be simple, responsive, and easy to navigate.",
  },
  {
    title: "AdminHub",
    category: "Admin Dashboard",
    tools: "HTML, CSS, JavaScript, PHP, MySQL",
    description:
      "An admin-style dashboard UI built for managing content and data, with a focus on clean layout, reusable components, and database integration.",
  },
  {
    title: "Portfolio Website",
    category: "Personal Portfolio",
    tools: "React.js, CSS, TypeScript, GSAP, Three.js",
    description:
      "A modern portfolio website showcasing projects and skills with smooth interactions, animations, and a polished UI/UX.",
  },
  {
    title: "SOEE Management Web App",
    category: "Management System",
    tools: "React.js, .NET, C#, MySQL",
    description:
      "A management web application built with React and a .NET/C# backend, designed to handle structured data workflows with a clean UI and reliable database operations.",
  },
  {
    title: "CodeZen",
    category: "Tutorial Website",
    tools: "HTML, CSS, JavaScript, MySQL",
    description:
      "A tutorial-focused website built to organize learning content with a clean structure, responsive pages, and a foundation for database-backed features.",
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="carousel-wrapper">
          {/* Navigation Arrows */}
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          {/* Slides */}
          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>0{index + 1}</h3>
                      </div>
                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">
                          {project.category}
                        </p>
                        <div className="carousel-tools">
                          <span className="tools-label">Tools & Features</span>
                          <p>{project.tools}</p>
                        </div>
                        {project.description && (
                          <p className="carousel-description">
                            {project.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="carousel-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentIndex ? "carousel-dot-active" : ""
                  }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to project ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
