
import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import React from 'react'
import { InputField } from './InputField'

describe('InputField', () => {
  it('renders label and placeholder', () => {
    render(<InputField label="Email" placeholder="you@example.com" />)
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('you@example.com')).toBeInTheDocument()
  })

  it('shows error message', () => {
    render(<InputField label="Name" errorMessage="Required" />)
    expect(screen.getByText('Required')).toBeInTheDocument()
  })

  it('clears when clear button clicked', () => {
    const Wrapper = () => {
      const [val, setVal] = React.useState('abc')
      return <InputField label="X" value={val} onChange={(e)=>setVal((e.target as any).value)} clearable />
    }
    render(<Wrapper />)
    fireEvent.click(screen.getByRole('button', { name: /clear input/i }))
    expect(screen.getByLabelText('X')).toHaveValue('')
  })
})
