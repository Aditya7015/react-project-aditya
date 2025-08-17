
import type { Meta, StoryObj } from '@storybook/react'
import { InputField, InputFieldProps } from './InputField'
import React, { useState } from 'react'

const meta: Meta<typeof InputField> = {
  title: 'Components/InputField',
  component: InputField,
  argTypes: {
    variant: { control: { type: 'radio' }, options: ['filled', 'outlined', 'ghost'] },
    size: { control: { type: 'radio' }, options: ['sm','md','lg'] },
  }
}
export default meta

type Story = StoryObj<typeof InputField>

export const Playground: Story = {
  render: (args: InputFieldProps) => {
    const [val, setVal] = useState('')
    return <div className="max-w-md"><InputField {...args} value={val} onChange={(e)=>setVal(e.target.value)} /></div>
  },
  args: { label: 'Email', placeholder: 'john@doe.com', helperText: 'We’ll never share your email.', variant: 'outlined', size: 'md' }
}

export const States: Story = {
  render: () => (
    <div className="space-y-4 max-w-md">
      <InputField label="Default" placeholder="Type here" />
      <InputField label="Invalid" placeholder="Type here" errorMessage="This field is required" />
      <InputField label="Loading" placeholder="Fetching..." loading />
      <InputField label="Disabled" placeholder="Can't edit" disabled />
      <InputField label="Password" type="password" passwordToggle placeholder="Secret" />
      <InputField label="Clearable" clearable placeholder="Try typing" />
    </div>
  )
}
