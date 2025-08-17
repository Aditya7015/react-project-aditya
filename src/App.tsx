
import React from 'react'
import { InputField } from './components/InputField'
import { DataTable, Column } from './components/DataTable'

type User = { id: number; name: string; email: string; role: string; age: number }

const initialUsers: User[] = [
  { id: 1, name: 'Aarav Sharma', email: 'aarav@example.com', role: 'Admin', age: 29 },
  { id: 2, name: 'Isha Verma', email: 'isha@example.com', role: 'Editor', age: 24 },
  { id: 3, name: 'Rohan Gupta', email: 'rohan@example.com', role: 'Viewer', age: 31 },
  { id: 4, name: 'Neha Singh', email: 'neha@example.com', role: 'Editor', age: 27 },
  { id: 5, name: 'Kabir Mehta', email: 'kabir@example.com', role: 'Viewer', age: 22 },
]

export default function App() {
  const [query, setQuery] = React.useState('')
  const [users, setUsers] = React.useState<User[]>(initialUsers)
  const [loading, setLoading] = React.useState(false)

  const filtered = users.filter(u => u.name.toLowerCase().includes(query.toLowerCase()) || u.email.toLowerCase().includes(query.toLowerCase()))

  const columns: Column<User>[] = [
  { key: 'name', title: 'Name', dataIndex: 'name', sortable: true },
  { key: 'email', title: 'Email', dataIndex: 'email', sortable: true },
  { key: 'role', title: 'Role', dataIndex: 'role', sortable: true },
  { key: 'age', title: 'Age', dataIndex: 'age', sortable: true },
];


  return (
    <div className="min-h-screen p-6 md:p-10 bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      <div className="max-w-5xl mx-auto space-y-8">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl md:text-3xl font-bold">Component Demo</h1>
          <button
            className="btn-ghost"
            onClick={() => document.documentElement.classList.toggle('dark')}
            aria-label="Toggle dark mode"
          >
            Toggle Theme
          </button>
        </header>

        <section className="card p-6 space-y-4">
          <h2 className="text-xl font-semibold">InputField</h2>
          <InputField
            label="Search Users"
            placeholder="Type a name or email"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            helperText="Try typing 'aarav'"
            clearable
            variant="filled"
            size="md"
          />
          <div className="grid md:grid-cols-2 gap-4">
            <InputField label="Name" placeholder="Full name" helperText="Your legal name" variant="outlined" />
            <InputField label="Password" placeholder="Enter password" type="password" passwordToggle variant="outlined" />
            <InputField label="Disabled" placeholder="Can't edit" disabled variant="filled" />
            <InputField label="Loading" placeholder="Fetching..." loading variant="filled" />
            <InputField label="Invalid" placeholder="Invalid input" errorMessage="This field is required" invalid variant="outlined" />
            <InputField label="Ghost" placeholder="Subtle style" variant="ghost" />
          </div>
        </section>

        <section className="card p-6 space-y-4">
          <h2 className="text-xl font-semibold">DataTable</h2>
          <div className="flex gap-2">
            <button
              className="btn-primary"
              onClick={() => {
                setLoading(true)
                setTimeout(() => setLoading(false), 1000)
              }}
            >
              Simulate Loading
            </button>
            <button
              className="btn-ghost"
              onClick={() => setUsers([])}
            >
              Show Empty State
            </button>
            <button
              className="btn-ghost"
              onClick={() => setUsers(initialUsers)}
            >
              Reset Data
            </button>
          </div>
          <DataTable<User>
            data={filtered}
            columns={columns}
            loading={loading}
            selectable
            onRowSelect={(rows) => console.log('Selected rows:', rows)}
          />
        </section>
      </div>
    </div>
  )
}
