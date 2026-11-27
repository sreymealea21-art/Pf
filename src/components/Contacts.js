import React from 'react'
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi'
import { contactsData } from '../data/contactsData'
import './Portfolio.css'

function Contacts() {
  return (
    <section className="section contacts" id="contacts">
      <div className="contact-panel">
        <div>
          <p className="eyebrow"><span /> Let's work together</p>
          <h2>Have a project in mind?</h2>
        </div>
        <div className="contact-details">
          <a href={`mailto:${contactsData.email}`}><FiMail /> {contactsData.email}</a>
          {contactsData.phone.map((phone, index) => (
            <a key={index} href={`tel:${phone}`}>
              <FiPhone /> {phone}
            </a>
          ))}
          <p><FiMapPin /> {contactsData.address}</p>
        </div>
      </div>
    </section>
  )
}

export default Contacts
