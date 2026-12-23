import { render, screen, fireEvent } from '@testing-library/react'
import React from 'react'
import CvPage from '../../pages/cv'

describe('CV page', () => {
  it('renders full name, experience, projects, stack and certification', () => {
    render(<CvPage />)
    expect(screen.getByText('Alvaro Rodrigo Peña Peña')).toBeInTheDocument()
    expect(screen.getByText(/Shinkansen/)).toBeInTheDocument()
    expect(screen.getByText(/Upkeep/)).toBeInTheDocument()
    expect(screen.getByText(/Associate Cloud Engineer/)).toBeInTheDocument()
  })

  it('triggers window.print when clicking the print button', () => {
    const printSpy = jest.spyOn(window, 'print').mockImplementation(() => {})
    render(<CvPage />)
    fireEvent.click(
      screen.getByRole('button', { name: /imprimir \/ guardar pdf/i })
    )
    expect(printSpy).toHaveBeenCalledTimes(1)
    printSpy.mockRestore()
  })
})
