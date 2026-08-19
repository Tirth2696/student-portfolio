import { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  return (
    <main>
      <section id="contact">
        <span className="section-tag">GET IN TOUCH</span>

        <h2>Contact Me</h2>

        <p>
          Have a project or opportunity? Feel free to send me a message.
        </p>

        <div className="contact-card">

          <div className="contact-form">
            <label>Name</label>

            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <label>Message</label>

            <textarea
              placeholder="Enter your message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              maxLength={500}
            />

            <p className="character-count">
              {message.length}/500 characters
            </p>

            <button type="button">
              Send Message
            </button>
          </div>

          <div className="live-preview">
            <span className="section-tag">LIVE PREVIEW</span>

            <h3>
              {name || "Your Name"}
            </h3>

            <p>
              {message || "Your message will appear here..."}
            </p>
          </div>

        </div>
      </section>
    </main>
  );
}

export default Contact;