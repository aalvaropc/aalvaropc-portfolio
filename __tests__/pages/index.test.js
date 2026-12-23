import { render, screen } from '@testing-library/react'
import React from 'react'
import Home from '../../pages/index'

describe('Home page', () => {
  it('renders the name, Software Engineer role and omits the removed headline', () => {
    render(<Home />)
    expect(
      screen.getByRole('heading', { level: 1, name: /alvaro peña/i })
    ).toBeInTheDocument()
    expect(screen.getByText('Software Engineer')).toBeInTheDocument()
    expect(
      screen.queryByText(/Backend, Sistemas Distribuidos & AI Engineering/i)
    ).not.toBeInTheDocument()
  })

  it('uses projects as the primary tech-blue CTA', () => {
    render(<Home />)
    const links = screen.getAllByRole('link')
    const primary = links.find(
      l => l.getAttribute('href') === '/works' && l.className.includes('bg-brand')
    )
    expect(primary).toBeTruthy()
  })

  it('showcases the 3 newest featured projects WITH images and links to all 10', () => {
    render(<Home />)
    expect(screen.getByText('Usage Desk')).toBeInTheDocument()
    expect(screen.getByText('Trick or Test')).toBeInTheDocument()
    expect(screen.getByText('Session Desk')).toBeInTheDocument()
    expect(screen.getByText(/Ver todos \(10\)/i)).toBeInTheDocument()

    // Every project rendered on the home page shows a visual thumbnail
    const projectImages = screen
      .getAllByRole('img')
      .filter(img => (img.getAttribute('src') || '').includes('/images/works/'))
    expect(projectImages.length).toBe(3)
  })

  it('includes Claude, Codex and Antigravity and omits NVIDIA Nemotron', () => {
    render(<Home />)
    expect(
      screen.getByText(/Claude · Codex · Antigravity/)
    ).toBeInTheDocument()
    expect(screen.queryByText(/nemotron/i)).not.toBeInTheDocument()
  })

  it('renders real section headings', () => {
    render(<Home />)
    const h2s = screen.getAllByRole('heading', { level: 2 })
    expect(h2s.length).toBeGreaterThanOrEqual(5)
  })

  it('renders the atmospheric tech wave canvas', () => {
    const { container } = render(<Home />)
    expect(container.querySelector('canvas')).toBeInTheDocument()
  })

  it('lists experience companies with role descriptions', () => {
    render(<Home />)
    expect(screen.getByText('Shinkansen')).toBeInTheDocument()
    expect(screen.getByText('Guinea Mobile')).toBeInTheDocument()
    expect(screen.getByText('NTT Data')).toBeInTheDocument()
    expect(screen.getByText('Proveedy')).toBeInTheDocument()
    expect(
      screen.getByText(/microservicios en Go y Python/i)
    ).toBeInTheDocument()
  })

  it('shows the technology stack and GCP certification', () => {
    render(<Home />)
    expect(
      screen.getByText(/Go · Python · Elixir · TypeScript/)
    ).toBeInTheDocument()
    expect(
      screen.getByText(/Docker · Terraform · GCP · AWS/)
    ).toBeInTheDocument()
    expect(screen.getByText('Associate Cloud Engineer')).toBeInTheDocument()
  })

  it('exposes a contact email link and copy button', () => {
    render(<Home />)
    const mailtos = screen
      .getAllByRole('link')
      .filter(l => (l.getAttribute('href') || '').startsWith('mailto:'))
    expect(mailtos.length).toBeGreaterThan(0)
    expect(mailtos[0]).toHaveAttribute('href', 'mailto:aalvaropc@gmail.com')
    expect(
      screen.getByRole('button', { name: /copiar correo/i })
    ).toBeInTheDocument()
  })
})
