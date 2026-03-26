import React from 'react';
import '../assets/styling/Context.scss';

const Contact = () => {
  const contacts = [
    { icon: 'fa-envelope', type: 'email', value: 'thoeurngsreymealea@gmail.com', link: 'mailto:thoeurngsreymealea@gmail.com' },
    { icon: 'fa-phone-alt', type: 'phone', value: '+855 97 933 0935', link: null },
    { icon: 'fa-map-marker-alt', type: 'address', value: 'Sansom Kosal 1 Village, Sangkat Boeung Tumpun, Khan Meanchey, Phnom Penh, Cambodia', link: null },
    { icon: 'fa-github', type: 'github', value: 'github / sreymealea', link: 'https://github.com/' },
    { icon: 'fa-linkedin', type: 'linkedin', value: 'linkedin.com/in/sreymealea', link: 'https://linkedin.com/' }
  ];

  return (
    <section id="contact" className="section">
      <div className="container">
        <h2>Let's Connect</h2>
        <div className="contact-grid">
          {contacts.map((contact, index) => (
            <div key={index} className="contact-item">
              <i className={`fas ${contact.icon}`}></i>
              {contact.link ? (
                <a href={contact.link} target="_blank" rel="noopener noreferrer">
                  {contact.value}
                </a>
              ) : (
                <span>{contact.value}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;