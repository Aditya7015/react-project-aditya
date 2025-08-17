
import type { Meta, StoryObj } from '@storybook/react'
import { DataTable, Column } from './DataTable'
import React from 'react'

type User = { id: number; name: string; email: string; role: string; age: number }

const meta: Meta<typeof DataTable<User>> = {
  title: 'Components/DataTable',
  component: DataTable<User>,
}
export default meta

const data: User[] = [
  { id: 1, name: 'Aarav Sharma', email: 'aarav@example.com', role: 'Admin', age: 29 },
  { id: 2, name: 'Isha Verma', email: 'isha@example.com', role: 'Editor', age: 24 },
  { id: 3, name: 'Rohan Gupta', email: 'rohan@example.com', role: 'Viewer', age: 31 },
  { id: 4, name: 'Neha Singh', email: 'neha@example.com', role: 'Editor', age: 27 },
  { id: 5, name: 'Kabir Mehta', email: 'kabir@example.com', role: 'Viewer', age: 22 },
]

const columns: Column<User>[] = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email', sortable: true },
  { key: 'role', title: 'Role', dataIndex: 'role', sortable: true },
  { key: 'age', title: 'Age', dataIndex: 'age', sortable: true },
]

type Story = StoryObj<typeof DataTable<User>>

export const Basic: Story = {
  render: (args) => <DataTable<User> {...args} />,
  args: { data, columns, selectable: true }
}

export const Loading: Story = {
  render: () => <DataTable<User> data={data} columns={columns} loading />,
}

export const Empty: Story = {
  render: () => <DataTable<User> data={[]} columns={columns} />,
}
