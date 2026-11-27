import React, { useEffect, useState } from 'react'
import { FiArrowUpRight, FiPlay, FiX } from 'react-icons/fi'
import { FaBriefcase, FaBookOpen, FaCalendarAlt, FaBrain, FaEye, FaCommentDots } from 'react-icons/fa'
import './Portfolio.css'

const projectIcons = [
  FaBriefcase,
  FaBookOpen,
  FaCalendarAlt,
  FaBrain,
  FaEye,
  FaCommentDots
]

function getEmbedUrl(url, type) {
  if (type !== 'youtube') return null

  try {
    const parsedUrl = new URL(url)
    let videoId = ''

    if (parsedUrl.hostname === 'youtu.be') {
      videoId = parsedUrl.pathname.slice(1)
    } else if (parsedUrl.hostname.endsWith('youtube.com')) {
      videoId = parsedUrl.pathname === '/watch'
        ? parsedUrl.searchParams.get('v')
        : parsedUrl.pathname.startsWith('/embed/')
          ? parsedUrl.pathname.split('/')[2]
          : ''
    }

    return videoId ? `https://www.youtube-nocookie.com/embed/${videoId}` : null
  } catch {
    return null
  }
}

function SingleProject({ id, name, desc, tags, code, demo, videoUrl, videoType, category }) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const embedUrl = videoUrl ? getEmbedUrl(videoUrl, videoType) : null
  const Icon = projectIcons[(id - 1) % projectIcons.length]
  const links = [
    { href: code, label: 'Source code' },
    { href: demo, label: 'Live demo' }
  ].filter(link => link.href)

  useEffect(() => {
    if (!isModalOpen) return undefined

    const closeOnEscape = event => {
      if (event.key === 'Escape') setIsModalOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [isModalOpen])

  return (
    <article className="project-card">
      <div className="project-card-top">
        <div className="project-icon"><Icon aria-hidden="true" /></div>
        <span className="project-number">{String(id).padStart(2, '0')}</span>
      </div>
      {category && <p className="project-category">{category}</p>}
      <h3>{name}</h3>
      <p className="project-description">{desc}</p>
      <div className="tag-row">
        {tags.map(tag => <span key={tag}>{tag}</span>)}
      </div>
      <div className="project-actions">
        {embedUrl && (
          <button type="button" className="project-link project-video-button" onClick={() => setIsModalOpen(true)}>
            <FiPlay aria-hidden="true" /> Watch demo
          </button>
        )}
        {links.map(link => (
          <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="project-link">
            {link.label} <FiArrowUpRight aria-hidden="true" />
          </a>
        ))}
      </div>
      {isModalOpen && embedUrl && (
        <div
          className="video-modal"
          role="presentation"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="video-modal-content"
            role="dialog"
            aria-modal="true"
            aria-label={`${name} demo video`}
            onClick={event => event.stopPropagation()}
          >
            <button
              type="button"
              className="video-modal-close"
              onClick={() => setIsModalOpen(false)}
              aria-label="Close demo video"
            >
              <FiX aria-hidden="true" />
            </button>
            <div className="video-container">
              <iframe
                src={`${embedUrl}?autoplay=1`}
                title={`${name} demo video`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </article>
  )
}

export default SingleProject
