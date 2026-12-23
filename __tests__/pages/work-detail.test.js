import { render, screen, fireEvent } from '@testing-library/react'
import React from 'react'
import WorkDetailPage, {
  getStaticPaths,
  getStaticProps
} from '../../pages/works/[slug]'

describe('Work detail dynamic page', () => {
  it('generates static paths for all 10 portfolio projects', async () => {
    const result = await getStaticPaths()
    const slugs = result.paths.map(p => p.params.slug)
    expect(result.fallback).toBe(false)
    expect(slugs).toEqual(
      expect.arrayContaining([
        'usage-desk',
        'trick-or-test',
        'session-desk',
        'commitpool',
        'upkeep',
        'logiops-ai',
        'pusaq',
        'mcp-apps-web-host',
        'onesqlx',
        'lynix'
      ])
    )
    expect(slugs).toHaveLength(10)
  })

  it('returns notFound for unknown slugs', async () => {
    const result = await getStaticProps({ params: { slug: 'does-not-exist' } })
    expect(result).toEqual({ notFound: true })
  })

  it('renders Upkeep highlights, repository link, captions and opens lightbox', () => {
    render(<WorkDetailPage slug="upkeep" />)
    expect(
      screen.getByRole('heading', { level: 1, name: /upkeep/i })
    ).toBeInTheDocument()
    expect(screen.getByText('$0.0191')).toBeInTheDocument()
    expect(screen.getByText('45/45')).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: /repositorio/i })
    ).toHaveAttribute('href', 'https://github.com/aalvaropc/upkeep')
    expect(
      screen.getByText(/Dashboard tras una corrida/i)
    ).toBeInTheDocument()

    // Lightbox opens and closes with Escape
    fireEvent.click(
      screen.getAllByRole('button', { name: /ampliar captura/i })[0]
    )
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('renders live demo button for LogiOps AI', () => {
    render(<WorkDetailPage slug="logiops-ai" />)
    expect(
      screen.getByRole('link', { name: /demo en vivo/i })
    ).toHaveAttribute('href', 'https://dir4g4n7eq982.cloudfront.net/demo')
  })
})
