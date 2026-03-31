import React, { useEffect, useRef, useState } from 'react';
import '../styles/Education.css';
import { education, languages } from '../data';
import '@fortawesome/fontawesome-free/css/all.min.css';

const Education = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCard, setActiveCard] = useState(null);
  const [flippedCard, setFlippedCard] = useState(null);
  const [selectedLanguage, setSelectedLanguage] = useState(null);
  const sectionRef = useRef(null);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Education data with additional details
  const educationDetails = education.map((edu, idx) => ({
    ...edu,
    details: idx === 0 
      ? ["Specialized in Web Technologies", "Advanced JavaScript", "React Development", "Database Management", "Project Leadership"]
      : ["Computer Applications", "Programming Fundamentals", "Web Design Basics", "Software Engineering", "Database Concepts"],
    grade: idx === 0 ? "First Class with Distinction" : "First Class",
    icon: idx === 0 ? "fas fa-graduation-cap" : "fas fa-laptop-code"
  }));

  // Language proficiency data
  const languageDetails = {
    Tamil: { level: "Native", proficiency: 100, flag: "🇮🇳", description: "Fluent in reading, writing, and speaking" },
    English: { level: "Professional", proficiency: 85, flag: "🇬🇧", description: "Professional working proficiency" }
  };

  const handleCardHover = (idx) => {
    setActiveCard(idx);
  };

  const handleCardClick = (idx) => {
    setFlippedCard(flippedCard === idx ? null : idx);
  };

  return (
    <section id="education" ref={sectionRef} className="education-section">
      <div className="container">
        {/* Animated Section Header */}
        <div className={`education-header ${isVisible ? 'animate-header' : ''}`}>
          <div className="header-badge">
            <i className="fas fa-book-open"></i>
            <span>Academic Journey</span>
          </div>
          <h2 className="section-title">Education & Languages</h2>
          <p className="section-subtitle">My academic background and language proficiency</p>
          <div className="header-decoration">
            <div className="decoration-line"></div>
            <div className="decoration-dot"></div>
            <div className="decoration-line"></div>
          </div>
        </div>

        {/* Education Grid with Flip Cards */}
        <div className="edu-grid-enhanced">
          {educationDetails.map((edu, idx) => (
            <div
              key={idx}
              className={`edu-card-enhanced ${isVisible ? 'animate-card' : ''} ${flippedCard === idx ? 'flipped' : ''}`}
              style={{ animationDelay: `${idx * 0.2}s` }}
              onMouseEnter={() => handleCardHover(idx)}
              onMouseLeave={() => setActiveCard(null)}
              onClick={() => handleCardClick(idx)}
            >
              <div className="card-inner">
                {/* Front Side */}
                <div className="card-front">
                  <div className="card-icon-wrapper">
                    <div className="card-icon-bg">
                      <i className={edu.icon}></i>
                    </div>
                  </div>
                  <div className="card-content">
                    <h3 className="edu-degree-enhanced">{edu.degree}</h3>
                    <div className="edu-institution-enhanced">
                      <i className="fas fa-university"></i>
                      <span>{edu.institution}</span>
                    </div>
                    <div className="edu-year-enhanced">
                      <i className="far fa-calendar-alt"></i>
                      <span>{edu.period}</span>
                    </div>
                    <div className="edu-grade">
                      <i className="fas fa-star"></i>
                      <span>{edu.grade}</span>
                    </div>
                  </div>
                  <div className="card-hint">
                    <i className="fas fa-hand-point-right"></i>
                    <span>Click to flip</span>
                  </div>
                </div>
                
                {/* Back Side */}
                <div className="card-back">
                  <div className="back-header">
                    <i className="fas fa-trophy"></i>
                    <h4>Achievements & Highlights</h4>
                  </div>
                  <ul className="back-details">
                    {edu.details.map((detail, i) => (
                      <li key={i}>
                        <i className="fas fa-check-circle"></i>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="back-footer">
                    <i className="fas fa-arrow-left"></i>
                    <span>Tap to flip back</span>
                  </div>
                </div>
              </div>
              
              {/* Glow effect on hover */}
              <div className={`card-glow ${activeCard === idx ? 'active' : ''}`}></div>
            </div>
          ))}
        </div>

        {/* Interactive Languages Section */}
        <div className={`languages-section-enhanced ${isVisible ? 'animate-languages' : ''}`}>
          <div className="languages-header">
            <div className="languages-badge">
              <i className="fas fa-globe"></i>
              <span>Language Skills</span>
            </div>
            <h3 className="languages-title-enhanced">
              <i className="fas fa-comments"></i>
              Languages I Speak
            </h3>
            <p className="languages-subtitle">Communicating across cultures</p>
          </div>
          
          <div className="languages-grid">
            {languages.map((lang, idx) => (
              <div
                key={idx}
                className={`language-card ${selectedLanguage === lang ? 'selected' : ''} ${isVisible ? 'animate-language' : ''}`}
                style={{ animationDelay: `${idx * 0.15}s` }}
                onClick={() => setSelectedLanguage(selectedLanguage === lang ? null : lang)}
              >
                <div className="language-flag">{languageDetails[lang]?.flag || "🌐"}</div>
                <div className="language-info">
                  <h4 className="language-name">{lang}</h4>
                  <div className="language-level">
                    <span className="level-badge" style={{
                      background: lang === "Tamil" ? "linear-gradient(135deg, #f59e0b, #d97706)" : "linear-gradient(135deg, #10b981, #059669)"
                    }}>
                      {languageDetails[lang]?.level || "Fluent"}
                    </span>
                  </div>
                  <div className="language-progress">
                    <div className="progress-bar-bg">
                      <div 
                        className="progress-bar-fill"
                        style={{ 
                          width: selectedLanguage === lang ? `${languageDetails[lang]?.proficiency || 90}%` : '0%',
                          background: lang === "Tamil" ? "linear-gradient(90deg, #f59e0b, #f97316)" : "linear-gradient(90deg, #10b981, #34d399)"
                        }}
                      ></div>
                    </div>
                  </div>
                  <div className={`language-description ${selectedLanguage === lang ? 'show' : ''}`}>
                    <i className="fas fa-info-circle"></i>
                    <span>{languageDetails[lang]?.description || "Fluent in communication"}</span>
                  </div>
                </div>
                <div className="language-stats">
                  <div className="stat-circle">
                    <svg viewBox="0 0 36 36" className="circular-chart">
                      <path className="circle-bg"
                        d="M18 2.0845
                          a 15.9155 15.9155 0 0 1 0 31.831
                          a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <path className="circle"
                        strokeDasharray={`${languageDetails[lang]?.proficiency || 90}, 100`}
                        d="M18 2.0845
                          a 15.9155 15.9155 0 0 1 0 31.831
                          a 15.9155 15.9155 0 0 1 0 -31.831"
                        style={{ stroke: lang === "Tamil" ? "#f59e0b" : "#10b981" }}
                      />
                      <text x="18" y="20.35" className="percentage">
                        {languageDetails[lang]?.proficiency || 90}%
                      </text>
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fun Facts / Stats Section */}
        <div className={`education-stats ${isVisible ? 'animate-stats' : ''}`}>
          <div className="stat-card">
            <div className="stat-icon">
              <i className="fas fa-calendar-check"></i>
            </div>
            <div className="stat-number" data-target="5">5+</div>
            <div className="stat-label">Years of Learning</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <i className="fas fa-certificate"></i>
            </div>
            <div className="stat-number" data-target="8">4+</div>
            <div className="stat-label">Certifications</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <i className="fas fa-code"></i>
            </div>
            <div className="stat-number" data-target="15">15+</div>
            <div className="stat-label">Projects Completed</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">
              <i className="fas fa-users"></i>
            </div>
            <div className="stat-number" data-target="10">5+</div>
            <div className="stat-label">Team Collaborations</div>
          </div>
        </div>
      </div>

      {/* Animated Background Elements */}
      <div className="education-bg">
        <div className="bg-bubble"></div>
        <div className="bg-bubble"></div>
        <div className="bg-bubble"></div>
        <div className="bg-bubble"></div>
        <div className="bg-bubble"></div>
        <div className="bg-wave-bg"></div>
      </div>
    </section>
  );
};

export default Education;