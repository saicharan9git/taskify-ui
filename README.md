# 📚 Taskify UI — Storybook Component Library

A shared component library for the **Taskify** project management app.
Built with **React + TypeScript + Tailwind CSS**.

---

## 🚀 Setup

### 1. Install Storybook (if not already)
```bash
npx storybook@latest init
```

### 2. Copy the component files
Place the `src/components/` folder inside your project's `src/` directory.

### 3. Make sure Tailwind is configured
Your `tailwind.config.js` should include:
```js
content: ["./src/**/*.{ts,tsx}"]
```

### 4. Run Storybook
```bash
npm run storybook
```

---

## 📦 Components

| Component | Import | Variants |
|-----------|--------|----------|
| `Button`  | `import { Button } from '../components/Button/Button'` | primary, secondary, danger, ghost, outline |
| `Input`   | `import { Input } from '../components/Input/Input'` | default, error, success, disabled |
| `Card`    | `import { Card } from '../components/Card/Card'` | default, bordered, elevated, flat |
| `Badge`   | `import { Badge } from '../components/Badge/Badge'` | default, primary, success, warning, danger, info, purple |
| `Avatar`  | `import { Avatar } from '../components/Avatar/Avatar'` | with image, initials, online status |
| `Spinner` | `import { Spinner } from '../components/Spinner/Spinner'` | primary, white, muted |
| `Modal`   | `import { Modal } from '../components/Modal/Modal'` | sm, md, lg, xl |

---

## 💡 Usage Examples

### Button
```tsx
import { Button } from '../components/Button/Button';

// Primary
<Button label="Sign In" variant="primary" />

// With loading state
<Button label="Signing in..." variant="primary" loading={true} />

// Full width
<Button label="Continue" variant="primary" fullWidth />
```

### Input
```tsx
import { Input } from '../components/Input/Input';

<Input
  label="Email Address"
  placeholder="you@taskify.com"
  type="email"
  state="default"
  fullWidth
/>

// With error
<Input
  label="Email"
  state="error"
  errorText="Invalid email address"
/>
```

### Card
```tsx
import { Card, CardHeader, CardTitle, CardBody } from '../components/Card/Card';

<Card variant="bordered">
  <CardHeader>
    <CardTitle>Project Alpha</CardTitle>
  </CardHeader>
  <CardBody>
    <p>Your content here</p>
  </CardBody>
</Card>
```

### Badge
```tsx
import { Badge } from '../components/Badge/Badge';

<Badge label="In Progress" variant="warning" dot />
<Badge label="Done" variant="success" dot />
<Badge label="Blocked" variant="danger" dot />
```

### Avatar & AvatarGroup
```tsx
import { Avatar, AvatarGroup } from '../components/Avatar/Avatar';

<Avatar src="https://..." name="Alex Johnson" size="md" online={true} />

<AvatarGroup
  avatars={[
    { src: "https://...", name: "Alex" },
    { name: "Sarah Connor" },
  ]}
  max={3}
/>
```

### Spinner
```tsx
import { Spinner } from '../components/Spinner/Spinner';

<Spinner size="md" variant="primary" label="Loading tasks..." />
```

### Modal
```tsx
import { Modal } from '../components/Modal/Modal';
import { useState } from 'react';

const [open, setOpen] = useState(false);

<Modal
  isOpen={open}
  onClose={() => setOpen(false)}
  title="Confirm Action"
  footer={
    <>
      <Button label="Cancel" variant="ghost" onClick={() => setOpen(false)} />
      <Button label="Confirm" variant="primary" onClick={() => setOpen(false)} />
    </>
  }
>
  <p>Modal body content here.</p>
</Modal>
```

---

## 🎨 Design Tokens

All components follow the **Taskify dark theme**:

```
Background:   #030712  (gray-950)
Card:         #111827  (gray-900)
Border:       #1f2937  (gray-800)
Text Primary: #f3f4f6  (gray-100)
Text Muted:   #6b7280  (gray-500)
Accent:       #fbbf24  (amber-400)
```

---

## 📁 Folder Structure

```
src/
├── components/
│   ├── Button/
│   │   ├── Button.tsx
│   │   └── Button.stories.tsx
│   ├── Input/
│   │   ├── Input.tsx
│   │   └── Input.stories.tsx
│   ├── Card/
│   │   ├── Card.tsx
│   │   └── Card.stories.tsx
│   ├── Badge/
│   │   ├── Badge.tsx
│   │   └── Badge.stories.tsx
│   ├── Avatar/
│   │   ├── Avatar.tsx
│   │   └── Avatar.stories.tsx
│   ├── Spinner/
│   │   ├── Spinner.tsx
│   │   └── Spinner.stories.tsx
│   └── Modal/
│       ├── Modal.tsx
│       └── Modal.stories.tsx
└── index.ts
```
