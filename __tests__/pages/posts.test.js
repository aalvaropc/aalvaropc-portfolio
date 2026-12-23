import { render, screen } from '@testing-library/react'
import React from 'react'

jest.mock('../../lib/i18nContext', () => ({
  useI18n: () => ({
    locale: 'es',
    t: (key, fallback) => fallback || key,
    getPosts: () => ({
      title: 'Publicaciones',
      articles: [
        {
          id: 'GrupoEstadistica',
          title: 'Grupo de Estadística',
          description: 'Study group',
          thumbnail: '/images/posts/estadistica/portada-diapo.png',
          date: '2023-11-20',
          readTime: '15 min',
          tags: ['Python']
        },
        {
          id: 'ArqBasadaEventos',
          title: 'Arquitectura Basada en Eventos',
          description: 'Event-driven talk',
          thumbnail: '/images/posts/wlp/EdaWlp.png',
          date: '2024-01-15',
          readTime: '12 min',
          tags: ['AWS']
        }
      ]
    })
  })
}))

import Posts from '../../pages/posts'

describe('Posts page', () => {
  it('renders the heading and post cards', () => {
    render(<Posts />)
    expect(
      screen.getByRole('heading', { name: /publicaciones/i })
    ).toBeInTheDocument()
    expect(screen.getByText('Grupo de Estadística')).toBeInTheDocument()
    expect(
      screen.getByText('Arquitectura Basada en Eventos')
    ).toBeInTheDocument()
  })

  it('links each post to its detail page', () => {
    render(<Posts />)
    const hrefs = screen.getAllByRole('link').map(l => l.getAttribute('href'))
    expect(hrefs).toContain('/posts/GrupoEstadistica')
    expect(hrefs).toContain('/posts/ArqBasadaEventos')
  })
})
