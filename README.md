<div align="center">

# NexeForm

### Premium Multi-Step Form

A production-grade, SaaS-quality multi-step onboarding form built with React, TypeScript, and Framer Motion.

Smooth step transitions | Real-time validation | Auto-save to localStorage | Fully responsive

[![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.x-FF0055?logo=framer&logoColor=white)](https://www.framer.com/motion)
[![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?logo=vite&logoColor=white)](https://vite.dev)

</div>

---

## Preview

A 4-step onboarding flow that feels like something Stripe or Notion would ship:

| Step | Screen | Fields |
|------|--------|--------|
| 1 | **Personal Information** | Full Name, Email, Phone Number |
| 2 | **Address Information** | Country (dropdown), City, Street Address, Postal Code |
| 3 | **Account Setup** | Username, Password (with strength meter), Confirm Password |
| 4 | **Review & Submit** | Summary cards with per-section edit buttons |

After submission: animated success screen with checkmark, data summary, and "Start New Form" reset.

---

## Features

**UX & Design**
- Animated step transitions with Framer Motion (slide + fade)
- Desktop: connected stepper with progress line and clickable completed steps
- Mobile: progress bar with step counter
- Staggered field entrance animations per step
- Password visibility toggle with eye icon
- Password strength indicator (Weak / Fair / Good / Strong)
- Success screen with SVG checkmark draw animation
- Glassmorphism card layout with ambient gradient blurs
- Inter font, 8px spacing system, 16px+ border radius

**Form Logic**
- Real-time field validation with inline error messages
- Email format validation
- Phone number format validation (international support)
- Password minimum 8 characters
- Confirm password match check
- Username minimum 3 characters
- Next button respects validation state

**Data Persistence**
- Auto-saves every field change to `localStorage`
- Restores all data + current step on page refresh
- Preserves progress across browser sessions
- Clears storage only after successful submission

**Architecture**
- Context-based global form state (`FormContext`)
- Clean separation: types, storage, utils, hooks, components
- Reusable `Input`, `Textarea`, and `Button` UI components
- Strict TypeScript throughout (zero `any` types)

---

## Tech Stack

| Technology | Role |
|---|---|
| **React 19** | UI framework |
| **TypeScript 6** | Type safety |
| **Tailwind CSS 4** | Utility-first styling via `@tailwindcss/vite` |
| **Framer Motion 12** | Animations and transitions |
| **Vite 8** | Build tool and dev server |

---

## Project Structure

```
src/
├── components/
│   ├── Stepper/
│   │   └── Stepper.tsx              # Step progress indicator (desktop + mobile)
│   ├── FormSteps/
│   │   ├── PersonalInfo/            # Step 1: name, email, phone
│   │   ├── AddressInfo/             # Step 2: country, city, street, postal
│   │   ├── AccountSetup/            # Step 3: username, password + strength
│   │   ├── ReviewSubmit/            # Step 4: summary cards with edit links
│   │   └── Success/                 # Post-submit animated success screen
│   ├── UI/
│   │   ├── Input.tsx                # Reusable text input + textarea
│   │   └── Button.tsx               # Animated button (primary/secondary/ghost)
│   └── Layout/
│       └── FormLayout.tsx           # Page shell with header, ambient bg, footer
│
├── context/
│   └── FormContext.tsx              # Global form state provider
│
├── hooks/
│   ├── useFormStorage.ts           # Access persisted form data
│   └── useMultiStepForm.ts         # Step navigation logic
│
├── pages/
│   └── MultiStepForm/
│       └── MultiStepForm.tsx        # Main page orchestrator
│
├── storage/
│   └── localStorage.ts             # localStorage read/write/clear
│
├── types/
│   └── formTypes.ts                # TypeScript interfaces + step config
│
├── utils/
│   └── validation.ts               # Field + step-level validators
│
├── App.tsx                         # Root component
├── main.tsx                        # Entry point
└── index.css                       # Tailwind import + base styles
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
# Clone or navigate to the project
cd multi-step-form

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Build for Production

```bash
npm run build
```

Output goes to `dist/`. Preview locally with:

```bash
npm run preview
```

---

## Validation Rules

| Field | Rule |
|---|---|
| Full Name | Required |
| Email | Required + valid email format |
| Phone | Required + valid phone format (7-15 digits, optional `+`) |
| Country | Required (dropdown selection) |
| City | Required |
| Street Address | Required |
| Postal Code | Required |
| Username | Required + minimum 3 characters |
| Password | Required + minimum 8 characters |
| Confirm Password | Required + must match password |

---

## How It Works

1. **Form State** lives in `FormContext` (React Context), accessible from any component
2. **Every keystroke** triggers a `localStorage` save via `useEffect` in the context provider
3. **On mount**, saved data is loaded from `localStorage` to restore progress
4. **Step validation** runs when clicking "Continue" -- blocks navigation if errors exist
5. **Completed steps** are tracked in a `Set<number>` and shown with green checkmarks
6. **On submit**, `localStorage` is cleared and the success screen renders
7. **"Start New Form"** resets all state and returns to step 1

---

## License

MIT
