import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h1>Sanjivani</h1>
      <div className="links">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#education">Education</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;