import { render } from '@testing-library/react'
import React from 'react'
import TechWave from '../../components/tech-wave'

describe('TechWave', () => {
  it('renders a decorative aria-hidden canvas', () => {
    const { container } = render(<TechWave />)
    const wrapper = container.firstChild
    expect(wrapper).toHaveAttribute('aria-hidden', 'true')
    expect(container.querySelector('canvas')).toBeInTheDocument()
  })
})
