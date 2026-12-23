/**
 * Integration-ish smoke test: the home page renders all main sections together.
 */
import { render, screen } from '@testing-library/react'
import React from 'react'
import Home from '../../pages/index'

describe('Home page integration', () => {
  it('renders hero, featured projects, experience, stack and certification together', () => {
    render(<Home />)
    expect(
      screen.getByRole('heading', { level: 1, name: /alvaro peña/i })
    ).toBeInTheDocument()
    expect(screen.getByText(/Software Engineer/i)).toBeInTheDocument()
    expect(screen.getByText('Usage Desk')).toBeInTheDocument()
    expect(screen.getByText('Shinkansen')).toBeInTheDocument()
    expect(screen.getByText(/Docker · Terraform · GCP · AWS/)).toBeInTheDocument()
    expect(screen.getByText('Associate Cloud Engineer')).toBeInTheDocument()
  })

  it('exposes both projects and contact conversion paths', () => {
    render(<Home />)
    const links = screen.getAllByRole('link')
    expect(links.some(l => l.getAttribute('href') === '/works')).toBe(true)
    expect(
      links.some(l => (l.getAttribute('href') || '').startsWith('mailto:'))
    ).toBe(true)
    expect(
      screen.getByText(/Claude · Codex · Antigravity/)
    ).toBeInTheDocument()
  })
})
