import React, { useEffect } from "react";
import "./Home.css";
import Navbar from "../components/Navbar";
import profileImg from "../images/img3.jpg";

const Home = () => {

  // ===== SCROLL ANIMATION LOGIC =====
  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.15 }
    );

    reveals.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
    <Navbar />
    <div className="portfolio noise-bg" id="home">
      {/* HERO / INTRO */}
      <section className="hero hero-flex reveal">
        {/* LEFT TEXT */}
        <div className="hero-text">
          <h1 className="hello">
            HELLO<span>!</span>
          </h1>

          <p className="intro">
            My name is <b>Abhinanda</b>. I am a freelance <b>Web & Mobile App Developer</b>.
            I build modern, responsive websites and high-performance mobile apps using
            React and React Native. I focus on clean UI, smooth user experience, and
            scalable code. I enjoy turning ideas into real, working products and helping
            clients grow their business through technology.
          </p>

          <div className="contactRow">
            <span>abhinandav6@gmail.com</span>
            <span>+91 6383401080</span>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="hero-image">
          <div className="image-ring">
            <img src={profileImg} alt="Abhinanda" />
          </div>
        </div>
      </section>

      {/* INFO GRID */}
      <section className="grid"  id="skills">
        <div className="card reveal">
          <h3>Experience</h3>
          <ul>
            <li>
              <b>Freelance Developer</b> <br /> 2024 – Present
            </li>
            <li>
              Built multiple client websites and mobile apps using React & Firebase
            </li>
            <li>
              UI development, bug fixing, performance optimization
            </li>
          </ul>
        </div>

        <div className="card reveal">
          <h3>Projects</h3>
          <ul>
            <li>Smart Waste Management App (React Native + Firebase)</li>
            <li>Accident Report Web System (React + MongoDB)</li>
            <li>Startup Portfolio Websites (React + MongoDB)</li>
            <li>Admin Dashboards & Forms</li>
          </ul>
        </div>

        <div className="card reveal">
          <h3>Skills</h3>
          <p className="card-desc">
    Technologies I use to build fast, scalable and reliable web and mobile
    applications.
  </p>
          <ul className="skills">
            <li>React.js</li>
            <li>React Native</li>
            <li>JavaScript</li>
            <li>HTML / CSS</li>
            <li>Firebase</li>
            <li>MongoDB</li>
          </ul>
        </div>

        <div className="card reveal">
          <h3>Tools</h3>
          <p className="card-desc">
    Development tools that help me design, build, test and deploy projects
    efficiently.
  </p>
          <ul className="skills">
            <li>VS Code</li>
            <li>Git & GitHub</li>
            <li>Expo</li>
            <li>Figma (UI)</li>
          </ul>
        </div>
      </section>

      {/* ================= CONTACT SECTION ================= */}

      <section className="contact-section reveal" id="contact">
        <h2 className="contact-title">Let’s Work Together</h2>
        <p className="contact-sub">
          Have a project in mind or want to collaborate?  
          Feel free to reach out — I usually reply fast 🚀
        </p>

        <div className="contact-box reveal">
          {/* CONTACT INFO */}
          <div className="contact-info">
            <p><b>Email:</b> abhinandav6@gmail.com</p>
            <p><b>Phone:</b> +91 6383401080</p>
            <p>
              <b>LinkedIn:</b>{" "}
              <a
                href="https://www.linkedin.com/in/abhinanda-v-955a10339"
                target="_blank"
                rel="noreferrer"
              >
                View Profile
              </a>
            </p>
          </div>

          {/* CONTACT FORM */}
          <form className="contact-form">
            <input type="text" placeholder="Your Name" />
            <input type="email" placeholder="Your Email" />
            <textarea placeholder="Your Message"></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </section>
    </div>
    
  </>
  );
};

export default Home;
