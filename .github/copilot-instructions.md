# GitHub Copilot Instructions — SBA301 Minimalism Lab 3

## Project context

This is a React 18 exercise project graded by automated tests. Each exercise is a standalone component inside `src/exercises/ExerciseXX/`. Tests locate elements exclusively via `data-testid` attributes.

## Tech stack

- **React 18** with functional components and hooks only — never use class components
- **React Router DOM 6** — use `MemoryRouter`, `Routes`, `Route`, `NavLink`, `useNavigate`, `useParams`, `useSearchParams`
- **React Bootstrap 2** — use `Container`, `Row`, `Col`, `Card`, `Button`, `Badge`, `Form`, `Modal`, `Alert`, `Table`, `Navbar`, `Nav`
- **Vite 5** — ES modules, no CommonJS `require()`
- **Vitest 2** with `@testing-library/react`

## Absolute rules — never violate these

- **Never remove, rename, or change any `data-testid` attribute** already present in the template. Tests depend on them for grading.
- **Never modify files in `src/data/`** (`products.js`, `students.js`, `books.js`, `blogPosts.js`). Import from them, never edit them.
- **Never modify files in `tests/`**, `vite.config.js`, `package.json`, or `.github/`.
- **Never use class components.** Only functional components with hooks.
- **Never mutate state directly.** Always return new arrays/objects.

## State management

Always use `useState` for local component state. Apply functional updates when the new state depends on the previous:

```jsx
// correct
setCount(prev => prev + 1);
setTodos(prev => prev.filter(t => t.id !== id));
setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item));

// wrong — direct mutation
todos.push(newItem);
setState(todos);
```

When adding a new item with a unique id, use `Date.now()`:

```jsx
const newTodo = { id: Date.now(), text: inputValue, completed: false };
setTodos(prev => [...prev, newTodo]);
```

## Form handling

Bind controlled inputs with `value` and `onChange`. Use a single `handleChange` that reads `e.target.name` and `e.target.value` to update a `formData` object:

```jsx
const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData(prev => ({ ...prev, [name]: value }));
  setErrors(prev => ({ ...prev, [name]: '' }));
};
```

Use React Bootstrap's `isInvalid` prop and `<Form.Control.Feedback type="invalid">` for inline validation errors — not custom error divs.

## React Router DOM patterns

Always wrap routing exercises in `<MemoryRouter>` (not `BrowserRouter`):

```jsx
import { MemoryRouter, Routes, Route } from 'react-router-dom';

export default function AppRouter() {
  return (
    <MemoryRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </MemoryRouter>
  );
}
```

Use `NavLink` for navigation links with active styling:

```jsx
<NavLink
  to="/about"
  data-testid="nav-about"
  className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
>
  About
</NavLink>
```

Use `useNavigate` for programmatic navigation, `useParams` for URL params, `useSearchParams` for query strings:

```jsx
const navigate = useNavigate();
const { id } = useParams();
const [searchParams, setSearchParams] = useSearchParams();
const activeCategory = searchParams.get('category') || 'Tất cả';
```

## Data imports

Always import data from `src/data/`:

```jsx
import { products, categories } from '../../data/products';
import { initialStudents, classNames, statusOptions } from '../../data/students';
import { blogPosts } from '../../data/blogPosts';
import { initialBooks } from '../../data/books';
```

For Exercise 10, use the provided storage utilities — never access `localStorage` directly:

```jsx
import { getBooksFromStorage, saveBooksToStorage, getNextId } from '../utils/storage';
```

## Filtering patterns

Filter arrays without mutating the source. Chain filters when multiple criteria apply:

```jsx
const filteredProducts = products
  .filter(p => selectedCategory === 'Tất cả' || p.category === selectedCategory)
  .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
```

## Component output requirements

Every exercise component must render its required `data-testid` elements at all times (unless the spec says to conditionally hide). When a spec says "show X when condition Y", render `null` or omit only that specific element — not the whole component.

```jsx
// correct — only the alert is conditional
{todos.length === 0 && <Alert data-testid="empty-message">Chưa có todo nào</Alert>}

// wrong — hiding the entire component
if (todos.length === 0) return <Alert data-testid="empty-message">...</Alert>;
```

## Formatting numbers as Vietnamese currency

```jsx
{cartTotal.toLocaleString('vi-VN')}đ
```

## What Copilot should suggest

- Complete all `// TODO` comments in the exercise files following the spec in `README.md`
- Keep all existing JSX structure, className, and Bootstrap variants unchanged
- Add only what is needed — do not refactor surrounding code, add extra state, or introduce abstractions not required by the spec
