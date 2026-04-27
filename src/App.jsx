import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <nav className="navbar">
        <div className="container">
          <h1 className="logo">My Portfolio</h1>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      <section id="home" className="hero">
        <div className="container">
          <h1>Welcome to My Portfolio</h1>
          <p>I'm a passionate developer creating amazing web experiences</p>
          <button className="cta-btn">Get Started</button>
        </div>
      </section>

      <section id="about" className="about">
        <div className="container">
          <h2>About Me</h2>
          <p>
            I'm a full-stack developer with expertise in modern web technologies.
            I love building responsive and user-friendly applications.
          </p>
        </div>
      </section>

      <section id="projects" className="projects">
        <div className="container">
          <h2>My Projects</h2>
          <div className="project-grid">
            <div className="project-card">
              <h3>Project One</h3>
              <p>A modern web application built with React and Node.js</p>
            </div>
            <div className="project-card">
              <h3>Project Two</h3>
              <p>A real-time chat application with Socket.io</p>
            </div>
            <div className="project-card">
              <h3>Project Three</h3>
              <p>An e-commerce platform with payment integration</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 My Portfolio. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}

export default App
