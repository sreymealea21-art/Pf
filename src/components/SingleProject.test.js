import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import SingleProject from './SingleProject'

const project = {
  id: 1,
  name: 'Job Portal Website',
  desc: 'A project description',
  tags: ['React'],
  videoUrl: 'https://youtu.be/YdiVr6KCiDE',
  videoType: 'youtube'
}

test('opens the project demo video and closes it with Escape', () => {
  render(<SingleProject {...project} />)

  fireEvent.click(screen.getByRole('button', { name: /watch demo/i }))
  expect(screen.getByRole('dialog', { name: /job portal website demo video/i })).toBeInTheDocument()
  expect(screen.getByTitle(/job portal website demo video/i)).toHaveAttribute(
    'src',
    'https://www.youtube-nocookie.com/embed/YdiVr6KCiDE?autoplay=1'
  )

  fireEvent.keyDown(window, { key: 'Escape' })
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
})
