import ContactForm from '../components/ContactForm';
import './Contact.css';

const INFO = [
  { label: 'Email', value: 'nazib.riasat@gmail.com', href: 'mailto:nazib.riasat@gmail.com', icon: '✉️' },
  { label: 'GitHub', value: 'github.com/nazib-riasat', href: 'https://github.com/nazib-riasat', icon: '🐙' },
  { label: 'University', value: 'North South University', href: null, icon: '🎓' },
  { label: 'Location', value: 'Dhaka, Bangladesh', href: null, icon: '📍' },
];

export default function Contact() {
  return (
    <div className="contact-page">
      <div className="contact-header">
        <div className="container">
          <h1 className="section-title animate-fade-in-up">Get in Touch</h1>
          <p className="section-subtitle animate-fade-in-up delay-1">Open to collaborations, opportunities, and conversations</p>
        </div>
      </div>

      <div className="container contact-body">
        <div className="contact-grid">
          {/* Info */}
          <div className="contact-info animate-fade-in-up">
            <h2 className="info-heading">Contact Information</h2>
            <div className="info-list">
              {INFO.map(item => (
                <div key={item.label} className="info-item card">
                  <span className="info-icon">{item.icon}</span>
                  <div>
                    <span className="info-label">{item.label}</span>
                    {item.href
                      ? <a href={item.href} className="info-value link" target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{item.value}</a>
                      : <span className="info-value">{item.value}</span>
                    }
                  </div>
                </div>
              ))}
            </div>

            <div className="contact-tips card">
              <h3>Before you write</h3>
              <ul>
                <li>Mention your goal — collaboration, opportunity, or question.</li>
                <li>Include context so I can give a helpful response.</li>
                <li>Add your preferred follow-up method if not email.</li>
              </ul>
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-wrap card animate-fade-in-up delay-1">
            <h2 className="info-heading">Send a Message</h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
