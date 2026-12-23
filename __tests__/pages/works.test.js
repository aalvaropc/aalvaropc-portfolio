import { render, screen, fireEvent } from '@testing-library/react'
import React from 'react'

// Force projects visible for this suite.
jest.mock('../../lib/works-visibility', () => ({
  isProjectVisible: () => true,
  HIDE_ALL_PROJECTS: false,
  HIDDEN_PROJECT_IDS: []
}))

jest.mock('../../lib/i18nContext', () => ({
  useI18n: () => ({
    locale: 'es',
    t: (key, fallback) => fallback || key,
    tInterpolate: (key, vars = {}, fallback = '') =>
      String(fallback || key).replaceAll('{count}', vars.count),
    getWorks: () => ({
      title: 'Proyectos',
      projects: [
        {
          id: 'upkeep',
          title: 'Upkeep',
          description: 'PR agent',
          categoryKey: 'ai-agents',
          category: 'Agentes de IA',
          year: '2026',
          thumbnail: '/images/works/upkeep/upkeep_dashboard.png',
          technologies: ['Go']
        },
        {
          id: 'pusaq',
          title: 'Pusaq',
          description: 'Model gateway',
          categoryKey: 'ai-infra',
          category: 'Infraestructura de IA',
          year: '2026',
          thumbnail: '/images/works/pusaq/pusaq_thumb.png',
          technologies: ['Go', 'Redis']
        }
      ]
    })
  })
}))

import Works from '../../pages/works'

describe('Works page (projects visible)', () => {
  it('renders the heading and project cards', () => {
    render(<Works />)
    expect(
      screen.getByRole('heading', { name: /proyectos/i })
    ).toBeInTheDocument()
    expect(screen.getByText('Upkeep')).toBeInTheDocument()
    expect(screen.getByText('Pusaq')).toBeInTheDocument()
  })

  it('links each project to its dynamic detail page', () => {
    render(<Works />)
    const hrefs = screen.getAllByRole('link').map(l => l.getAttribute('href'))
    expect(hrefs).toContain('/works/upkeep')
    expect(hrefs).toContain('/works/pusaq')
  })

  it('filters projects by category', () => {
    render(<Works />)
    fireEvent.click(screen.getByRole('button', { name: 'Agentes de IA' }))
    expect(screen.getByText('Upkeep')).toBeInTheDocument()
    expect(screen.queryByText('Pusaq')).not.toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Todos' }))
    expect(screen.getByText('Pusaq')).toBeInTheDocument()
  })
})
