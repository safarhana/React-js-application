import React, { useState } from 'react';
import Header from './components/Header';
import StudentProfile from './components/StudentProfile';
import Footer from './components/Footer';

function App() {
  const studentData = {
    name: 'Farhana Nur Mim',
    id: 'STU-2026-994',
    department: 'Computer Science & Engineering',
    email: 'farhana.mim@eduportal.com',
    avatar: '/avatar.png',
    isActive: true,
    skills: ['JavaScript', 'React', 'HTML', 'CSS', 'Git', 'Node.js', 'TailwindCSS'],
  };

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log('--- Form Submitted Successfully ---');
    console.log('Student Name:', formData.name);
    console.log('Student Email:', formData.email);
    console.log('Message:', formData.message);
    console.log('----------------------------------');

    setIsSubmitted(true);

    setFormData({
      name: '',
      email: '',
      message: '',
    });

    setTimeout(() => {
      setIsSubmitted(false);
    }, 4000);
  };

  return (
    <>
      <Header />

      <main className="container main-content">
        <section aria-label="Student Profile">
          <StudentProfile student={studentData} />
        </section>

        <section aria-label="Contact Form" className="form-card glass-panel">
          <h2 className="form-title">Contact Student</h2>
          <p className="form-subtitle">Send a message directly to the student portal.</p>

          {isSubmitted && (
            <div className="form-alert">
              ✓ Message logged to the console successfully!
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name" className="form-label">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                className="form-control"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-control"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message" className="form-label">Message</label>
              <textarea
                id="message"
                name="message"
                className="form-control"
                placeholder="Type your message here..."
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary form-submit-btn">
              Send Message
            </button>
          </form>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;
