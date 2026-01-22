import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import "../components/contact.css";
import profile from "../assets/rose.jpg";

function Contact() {
  const location = useLocation();
  const [sent, setSent] = useState(false);

  return (
    <>
      {/* Header */}
      <div className="head">
        <nav className="nav">
          <Link to="/">Main</Link>
          <Link to="/home">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <h1>This is Contact Page</h1>
      </div>

      {/* Contact Section */}
      <div className="contact-container">
        <div className="contact-card">

          {/* Photo */}
          <div className="photo-section">
            <img src={profile} alt="Profile" />
          </div>

          {/* Info */}
          <div className="info-section">
            <p>I'm belongs to --- {location.state?.course}</p>
            <p><span>ID Number:</span> 2500030593</p>
            <p><span>Name:</span> BUMIKAA V</p>
            <p><span>Phone:</span> 8072582602</p>
            <p><span>Email:</span> bumikaa2007@gmail.com</p>
            <p><span>Address:</span> Vijayawada , Andhra Pradesh</p>
            <p><span>Department:</span> CSE</p>
            <p><span>College:</span> KL UNIVERSITY</p>
          </div>

          {/* Message Box */}
          <div className="contact-card message-card">
            <h2>Send a Message</h2>

            <input type="text" placeholder="Your Name" />
            <input type="email" placeholder="Your Email" />
            <textarea placeholder="Your Message"></textarea>

            <button onClick={() => setSent(true)}>
              {sent ? "Message Sent ✓" : "Send Message"}
            </button>
          </div>

        </div>
      </div>
    </>
  );
}

export default Contact;
