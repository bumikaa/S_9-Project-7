import { Link, useLocation } from "react-router-dom";
import "../components/styles.css";
import { useState } from "react";

function Master() {
  const location = useLocation();
  const [message, setMessage] = useState("");

  return (
    <>
      <div className="head">
        <Link to="/" state={{ course: message }}>Main</Link>
        <Link to="/home" state={{ course: message }}>Home</Link>
        <Link to="/about" state={{ course: message }}>About</Link>
        <Link to="/contact" state={{ course: message }}>Contact</Link>

        <h1>This is the main page u know!!!!</h1>
      </div>

      <p>I'm belongs to --- {location.state?.course || "No data received"}</p>

      <input
        placeholder="Enter Message"
        style={{
          width: 400,
          height: 100,
          padding: 10,
          color: "blue",
          backgroundColor: "pink",
          fontSize: 20,
        }}
        value={message}
        onChange={(e) => {
          setMessage(e.target.value);
          localStorage.setItem("msg", e.target.value);
        }}
      />

      <br /><br />

      <div className="nav-buttons">
        <Link to="/" state={{ course: message }}>
          <button>Main</button>
        </Link>

        <Link to="/home" state={{ course: message }}>
          <button>Home</button>
        </Link>

        <Link to="/about" state={{ course: message }}>
          <button>About</button>
        </Link>

        <Link to="/contact" state={{ course: message }}>
          <button>Contact</button>
        </Link>
      </div>
    </>
  );
}

export default Master;
