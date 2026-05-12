````md
# Security Alerts Dashboard

A frontend dashboard for monitoring and managing security alerts in an organization.

The system allows security teams to review alerts, filter and search them, sort by severity or date, update alert status, and inspect full alert details through a side panel.

The focus of this assignment was building clean state management, clear UX states, and maintainable frontend architecture rather than over-engineering.

---

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- React Hooks (`useState`, `useEffect`, `useReducer`)

---

## How to run

```bash
npm install
npm run dev
````

---

## Project Structure

```text
src/
├── app/
│
├── features/
│   └── alerts/
│       ├── components/
│       ├── data/
│       ├── hooks/
│       ├── types/
│       └── AlertsPage.tsx
│
├── components/
│   └── ui/
│
├── services/
│
├── utils/
│
├── main.tsx
└── index.css
```

The project uses a feature-based structure.

All alert-related logic is grouped inside the alerts feature, while reusable UI components remain separated.

This keeps the code scalable and easier to maintain.

---

## Main Decisions

### Feature-based architecture

I chose a feature-based folder structure instead of organizing by file type only.

Since the entire assignment revolves around alerts, keeping all related logic (components, mock data, reducer, types) inside the alerts feature improves maintainability and readability.

---

### useEffect for async loading simulation

Although the project uses mock data, I simulated asynchronous loading using `useEffect` and `setTimeout`.

This allows proper handling of:

* Loading state
* Error state
* Empty state

and better reflects how a real production flow would behave with API requests.

---

### useReducer for controls state

I used `useReducer` for:

* filter
* search
* sorting

because these are related UI states that all affect the same rendered alerts list.

Using a reducer keeps update logic centralized and predictable instead of managing multiple separate `useState` hooks.

---

### useState for alerts data

I kept the actual alerts data in `useState` because alerts represent mutable business data (for example resolving an alert).

This separation between UI controls state and business data state keeps responsibilities clear.

---

### Non-mutating sorting

Sorting is performed using copied arrays:

```ts
[...filteredAlerts].sort(...)
```

instead of mutating the original array directly.

This avoids side effects and keeps state updates predictable.

---

## Trade-offs / Assumptions

### Local mock data instead of real API

To focus on frontend architecture and user experience, I used local mock data instead of integrating a real backend.

However, the structure allows replacing mock data with real API calls later without major changes.

---

### Single page scope

Since this is a home assignment with a limited time frame, I kept the project focused on a single dashboard page rather than building a full multi-page application.

The goal was depth and quality over unnecessary expansion.

---

### Simple modal implementation

The alert details panel was implemented as a right-side details drawer without using an external modal library.

This keeps the solution lightweight and avoids unnecessary dependencies.

---

## If I had more time

I would improve the project by adding:

* URL query params for filters and sorting
* Debounced search input
* Better accessibility support (keyboard navigation + focus handling)
* Unit tests for filtering/sorting logic
* API abstraction layer with real backend integration
* Toast notifications for status updates
* Pagination for large alert lists
* Statistics summary (alerts by severity / status)
* Reset filters action
* Better mobile responsiveness

---

## Final Notes

The main goal of this project was to prioritize:

* clean code
* predictable state management
* strong UX states
* maintainable structure
* practical product thinking

over unnecessary complexity.

The focus was not on building the biggest solution, but on building the right solution clearly and professionally.

```
```
