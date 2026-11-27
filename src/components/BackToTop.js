import React, { useEffect, useState } from 'react'
import { FiArrowUp } from 'react-icons/fi'
import './Portfolio.css'

function BackToTop() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return visible ? <a className="back-top" href="#top" aria-label="Back to top"><FiArrowUp /></a> : null
}

export default BackToTop
