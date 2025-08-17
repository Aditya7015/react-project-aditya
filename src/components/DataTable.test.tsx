
import { render, screen, fireEvent, within } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import React from 'react'
import { DataTable, Column } from './DataTable'

type Row = { id: number; name: string; age: number }

const data: Row[] = [
  { id: 1, name: 'B', age: 30 },
  { id: 2, name: 'A', age: 25 },
]
const columns: Column<Row>[] = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'age', title: 'Age', dataIndex: 'age', sortable: true }
]

describe('DataTable', () => {
  it('renders rows and sorts', () => {
    render(<DataTable<Row> data={data} columns={columns} />)
    // Initial order B, A
    const rows = screen.getAllByRole('row')
    expect(within(rows[1]).getByText('B')).toBeInTheDocument()
    // sort by name
    fireEvent.click(screen.getByRole('button', { name: /sort by name/i }))
    const rows2 = screen.getAllByRole('row')
    expect(within(rows2[1]).getByText('A')).toBeInTheDocument()
  })

  it('selects rows', () => {
    const handler = vi.fn()
    render(<DataTable<Row> data={data} columns={columns} selectable onRowSelect={handler} />)
    const checkbox = screen.getByRole('checkbox', { name: /select row 1/i })
    fireEvent.click(checkbox)
    expect(handler).toHaveBeenCalled()
  })
})
