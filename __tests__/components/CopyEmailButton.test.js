import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import React from 'react'
import CopyEmailButton from '../../components/copy-email-button'

describe('CopyEmailButton', () => {
  it('copies the email to the clipboard and announces confirmation', async () => {
    const writeText = jest.fn().mockResolvedValue(undefined)
    Object.assign(navigator, {
      clipboard: { writeText }
    })

    render(
      <CopyEmailButton
        email="aalvaropc@gmail.com"
        copyLabel="Copiar correo"
        copiedLabel="Correo copiado"
      />
    )

    fireEvent.click(screen.getByRole('button', { name: /copiar correo/i }))
    expect(writeText).toHaveBeenCalledWith('aalvaropc@gmail.com')

    await waitFor(() => {
      expect(
        screen.getByRole('button', { name: /correo copiado/i })
      ).toBeInTheDocument()
    })
  })
})
