import { useState } from 'react';
import Button from './Button';
import Alert from './Alert';
import './ContactForm.css';

const INITIAL = { name: '', email: '', subject: '', message: '' };
const INITIAL_ERRORS = { name: '', email: '', message: '' };

function validate(fields) {
  const errors = { ...INITIAL_ERRORS };
  if (!fields.name.trim()) errors.name = 'Name is required.';
  else if (fields.name.trim().length < 2) errors.name = 'Name must be at least 2 characters.';
  if (!fields.email.trim()) errors.email = 'Email is required.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) errors.email = 'Enter a valid email address.';
  if (!fields.message.trim()) errors.message = 'Message is required.';
  else if (fields.message.trim().length < 10) errors.message = 'Message must be at least 10 characters.';
  return errors;
}

export default function ContactForm() {
  const [fields, setFields] = useState(INITIAL);
  const [errors, setErrors] = useState(INITIAL_ERRORS);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields(prev => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const newErrors = validate({ ...fields, [name]: value });
      setErrors(prev => ({ ...prev, [name]: newErrors[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    const newErrors = validate(fields);
    setErrors(prev => ({ ...prev, [name]: newErrors[name] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allTouched = { name: true, email: true, message: true };
    setTouched(allTouched);
    const newErrors = validate(fields);
    setErrors(newErrors);
    const hasErrors = Object.values(newErrors).some(Boolean);
    if (hasErrors) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFields(INITIAL);
      setTouched({});
      setErrors(INITIAL_ERRORS);
    }, 1200);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFields(INITIAL);
    setErrors(INITIAL_ERRORS);
    setTouched({});
  };

  if (submitted) {
    return (
      <div className="form-success animate-fade-in-up">
        <div className="form-success-icon">🎉</div>
        <h3>Message Sent!</h3>
        <p>Thanks for reaching out. I'll get back to you soon.</p>
        <Button variant="outline" onClick={handleReset}>Send Another Message</Button>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <div className="form-group">
          <label className="form-label" htmlFor="name">Full Name *</label>
          <input
            id="name" name="name" type="text"
            className={`form-input ${touched.name && errors.name ? 'error' : ''}`}
            value={fields.name}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Nazib Riasat"
            autoComplete="name"
          />
          {touched.name && errors.name && <span className="form-error">{errors.name}</span>}
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="email">Email Address *</label>
          <input
            id="email" name="email" type="email"
            className={`form-input ${touched.email && errors.email ? 'error' : ''}`}
            value={fields.email}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="name@example.com"
            autoComplete="email"
          />
          {touched.email && errors.email && <span className="form-error">{errors.email}</span>}
        </div>
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="subject">Subject</label>
        <input
          id="subject" name="subject" type="text"
          className="form-input"
          value={fields.subject}
          onChange={handleChange}
          placeholder="Collaboration opportunity, question..."
        />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="message">Message *</label>
        <textarea
          id="message" name="message"
          className={`form-textarea ${touched.message && errors.message ? 'error' : ''}`}
          value={fields.message}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="How can I help you? (min. 10 characters)"
          rows={5}
        />
        <div className="form-footer-row">
          {touched.message && errors.message
            ? <span className="form-error">{errors.message}</span>
            : <span />}
          <span className="char-count" style={{ color: fields.message.length < 10 ? '#ef4444' : 'var(--text-secondary)' }}>
            {fields.message.length} chars
          </span>
        </div>
      </div>

      <div className="form-actions">
        <Button type="submit" variant="primary" disabled={loading}>
          {loading ? '⏳ Sending…' : '✉️ Send Message'}
        </Button>
        <Button type="button" variant="ghost" onClick={handleReset}>Clear</Button>
      </div>
    </form>
  );
}
