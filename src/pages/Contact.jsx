import { useState } from "react";

function Contact() {

  // Store the form submission message
  const [submitted, setSubmitted] = useState(false);

  // Handle form submission
  function handleSubmit(e) {
    e.preventDefault();

    setSubmitted(true);

    // Clear the form after submission
    e.target.reset();
  }

  return (
    <div className="content-page">

      <section className="page-heading">
        <p className="small-heading">WE WOULD LOVE TO HEAR FROM YOU</p>
        <h1>Contact Us</h1>

        <p>
          Have a question or suggestion? Send us a message
          using the form below.
        </p>
      </section>

      <section className="contact-section">

        <form className="contact-form" onSubmit={handleSubmit}>

          <div className="form-group">
            <label htmlFor="name">Name</label>

            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>

            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>

            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Write your message here..."
              required
            ></textarea>
          </div>

          <button type="submit" className="submit-button">
            Send Message
          </button>

          {/* Display confirmation after submission */}
          {submitted && (
            <p className="success-message" role="status">
              Your message has been submitted successfully!
            </p>
          )}

        </form>

      </section>

    </div>
  );
}

export default Contact;
