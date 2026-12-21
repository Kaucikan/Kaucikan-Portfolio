"use client";

import { useState } from "react";
import { SOCIAL_LINKS } from "../data/portfolioData";
import { ClockIcon, LocationIcon, MailIcon, PhoneIcon, SendIcon } from "./Icons";

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: ""
};

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ text: "", error: false });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ text: "Sending message...", error: false });

    const payload = new FormData();
    payload.append("name", formData.name);
    payload.append("email", formData.email);
    payload.append("subject", formData.subject);
    payload.append("message", formData.message);

    try {
      const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        body: payload,
        headers: {
          Accept: "application/json"
        }
      });

      if (response.ok) {
        setStatus({
          text: "Message sent successfully — thanks for reaching out!",
          error: false
        });
        setFormData(INITIAL_FORM);
      } else {
        setStatus({
          text: "Failed to send message. Please try again or email gkaucikan@gmail.com.",
          error: true
        });
      }
    } catch {
      setStatus({
        text: "Network error while sending. Please try again or email gkaucikan@gmail.com.",
        error: true
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="glass contact-shell reveal">
          <div className="contact-intro">
            <span className="eyebrow">Let&apos;s Work Together</span>
            <h2 className="section-title">Get In Touch</h2>
            <p>
              I&apos;m open to internships, full-time roles and project collaborations in data
              engineering and full-stack development.
            </p>

            <div className="contact-info-grid">
              <a href={SOCIAL_LINKS.email} className="contact-mini-card">
                <span className="mini-icon">
                  <MailIcon size={15} />
                </span>
                <div>
                  <div className="mini-label">Email</div>
                  <div className="mini-val">{SOCIAL_LINKS.emailDisplay}</div>
                </div>
              </a>

              <a href={SOCIAL_LINKS.phone} className="contact-mini-card">
                <span className="mini-icon">
                  <PhoneIcon />
                </span>
                <div>
                  <div className="mini-label">Phone</div>
                  <div className="mini-val">{SOCIAL_LINKS.phoneDisplay}</div>
                </div>
              </a>

              <div className="contact-mini-card">
                <span className="mini-icon">
                  <LocationIcon size={15} />
                </span>
                <div>
                  <div className="mini-label">Location</div>
                  <div className="mini-val">Hosur, Tamil Nadu</div>
                </div>
              </div>

              <div className="contact-mini-card">
                <span className="mini-icon">
                  <ClockIcon size={15} />
                </span>
                <div>
                  <div className="mini-label">Availability</div>
                  <div className="mini-val status-green">Open to opportunities</div>
                </div>
              </div>
            </div>
          </div>

          <form
            className="contact-form"
            id="contact-form"
            action="https://formspree.io/f/YOUR_FORM_ID"
            method="POST"
            onSubmit={handleSubmit}
          >
            <div className="form-row">
              <input
                className="glass-input"
                type="text"
                name="name"
                placeholder="Your Name"
                aria-label="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                className="glass-input"
                type="email"
                name="email"
                placeholder="Your Email"
                aria-label="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <input
              className="glass-input"
              type="text"
              name="subject"
              placeholder="Subject"
              aria-label="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />
            <textarea
              className="glass-input"
              name="message"
              placeholder="Your Message"
              aria-label="Your Message"
              value={formData.message}
              onChange={handleChange}
              required
            />
            <div className="form-actions">
              <span
                className={`form-status${status.error ? " error" : ""}`}
                id="form-status"
                aria-live="polite"
              >
                {status.text}
              </span>
              <button
                type="submit"
                className="btn-primary-green"
                id="contact-submit-btn"
                disabled={submitting}
              >
                <span>{submitting ? "Sending..." : "Send Message"}</span>
                <SendIcon />
              </button>
            </div>
          </form>

          <div className="globe-panel" aria-hidden="true">
            <svg className="globe-svg" width="170" height="170" viewBox="0 0 180 180" fill="none">
              <circle
                cx="90"
                cy="90"
                r="72"
                fill="rgba(37, 99, 235, 0.05)"
                stroke="#16a34a"
                strokeWidth="1.6"
              />
              <ellipse
                cx="90"
                cy="90"
                rx="34"
                ry="72"
                stroke="rgba(37, 99, 235, 0.42)"
                strokeWidth="1.2"
              />
              <ellipse
                cx="90"
                cy="90"
                rx="58"
                ry="72"
                stroke="rgba(15, 23, 42, 0.16)"
                strokeWidth="1"
              />
              <line
                x1="18"
                y1="90"
                x2="162"
                y2="90"
                stroke="rgba(22, 163, 74, 0.45)"
                strokeWidth="1.2"
              />
              <line
                x1="28"
                y1="54"
                x2="152"
                y2="54"
                stroke="rgba(15, 23, 42, 0.14)"
                strokeWidth="1"
              />
              <line
                x1="28"
                y1="126"
                x2="152"
                y2="126"
                stroke="rgba(15, 23, 42, 0.14)"
                strokeWidth="1"
              />
              <circle cx="114" cy="70" r="5" fill="#16a34a" />
              <circle cx="68" cy="112" r="4.5" fill="#2563eb" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
