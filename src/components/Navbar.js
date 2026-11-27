import React, { useState } from 'react'
import { AiOutlineMenu, AiOutlineClose } from 'react-icons/ai'
import './Portfolio.css'

function Navbar() {
  const [open, setOpen] = useState(false)
  const links = [
    ['About', 'about'],
    ['Skills', 'skills'],
    ['Education', 'education'],
    ['Experience', 'experience'],
    ['Projects', 'projects'],
    ['Contact', 'contacts']
  ]

  return (
    <nav className="nav">
      <a className="nav-logo" href="#top" aria-label="Sreymealea Thoeurng home">ST<span>.</span></a>
      <button className="nav-toggle" type="button" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
        {open ? <AiOutlineClose /> : <AiOutlineMenu />}
      </button>
      <div className={`nav-links ${open ? 'nav-links-open' : ''}`}>
        {links.map(([label, id]) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </div>
    </nav>
  )
}

export default Navbar
