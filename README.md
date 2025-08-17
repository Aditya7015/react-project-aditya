
# React Component Development Assignment

Best-in-class **InputField** and **DataTable** built with **React + TypeScript + TailwindCSS + Storybook**.
Includes responsive design, accessibility, tests, and a demo app.

## 🔧 Tech Stack
- React 18, TypeScript 5, Vite
- TailwindCSS 3
- Storybook 8
- Vitest + Testing Library

## 🚀 Getting Started
```bash
pnpm install   # or npm install / yarn
pnpm dev       # start the demo app
pnpm test      # run tests
pnpm storybook # run storybook
```

## 📦 Build
```bash
pnpm build            # Vite build
pnpm build-storybook  # Static Storybook build
```

## 📚 Components

### InputField
- Label, placeholder, helper text, error message
- States: disabled, invalid, loading
- Variants: filled, outlined, ghost
- Sizes: sm, md, lg
- Optional: clear button, password toggle
- Light/Dark theme support (toggle in demo)

**Props**
```ts
interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  loading?: boolean;
  variant?: 'filled' | 'outlined' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}
```

### DataTable
- Display tabular data
- Column sorting
- Row selection (single/multiple)
- Loading state
- Empty state

**Props**
```ts
interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
}
interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
}
```

## 🌐 Deploying Storybook
- **Chromatic**: https://www.chromatic.com/
- **Vercel**: https://vercel.com/

## 🧭 Project Structure
```
.
├─ src/
│  ├─ components/
│  │  ├─ InputField.tsx
│  │  ├─ InputField.stories.tsx
│  │  ├─ InputField.test.tsx
│  │  ├─ DataTable.tsx
│  │  ├─ DataTable.stories.tsx
│  │  └─ DataTable.test.tsx
│  ├─ App.tsx
│  ├─ main.tsx
│  └─ index.css
├─ .storybook/
│  ├─ main.ts
│  └─ preview.ts
├─ index.html
├─ tsconfig.json
├─ tailwind.config.js
├─ postcss.config.js
├─ vite.config.ts
└─ README.md
```

## ♿ Accessibility Notes
- Proper `aria-*` attributes for invalid, busy, and descriptions.
- Buttons and inputs have accessible names.
- Keyboard focus styles via Tailwind + focus-visible ring.
```

## 🧪 Tests Included
- InputField: render, error, clear button
- DataTable: sorting and selection
