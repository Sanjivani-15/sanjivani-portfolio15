import { FaEnvelope, FaLinkedin, FaPhone } from "react-icons/fa";

function Contact() {
  return (
    <section id="contact">
      <h2>Contact Me</h2>

      <div className="card">
        <p><FaEnvelope /> sanjivanichoudhari15@gmail.com</p>
        <p><FaPhone /> +91 8554831863</p>
        <p>
          <FaLinkedin /> 
          <a 
            href="https://www.linkedin.com/in/sanjivani-choudhari-8619401b0"
            target="_blank"
            style={{color:"#38bdf8", marginLeft:"5px"}}
          >
            LinkedIn Profile
          </a>
        </p>
      </div>
    </section>
  );
}

export default Contact;