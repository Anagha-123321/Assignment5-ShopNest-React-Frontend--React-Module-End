
function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been received.");
    e.target.reset();
  };

  return (
    <div className="contact-page">
      <h1>Contact Us</h1>

      <p>
        Have questions? We'd love to hear from you.
        Send us a message!
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          required
        />

        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          required
        />

        <label>Subject</label>
        <input
          type="text"
          placeholder="Enter subject"
          required
        />

        <label>Message</label>
        <textarea
          placeholder="Write your message..."
          rows="5"
          required
        />

        <button type="submit" className="submit-btn">
          Send Message
        </button>
      </form>
    </div>
  );
}

export default Contact;
