# 📊 Productive Dashboard

A minimal, dark-themed personal productivity dashboard built with **React** and **Tailwind CSS**. It bundles a Notes app, a live Clock, and a Calculator into a single-page dashboard with a responsive sidebar.

**🔗 Live Demo:** [productive-dashboard-teal.vercel.app](https://productive-dashboard-teal.vercel.app/)

---

## ✨ Features

### 🏠 Home
- Welcome screen with a clean black UI.

### 📝 Notes
- Create, edit, view, and delete notes (Title, Description, Date).
- Form validation using `react-hook-form` — required-field error messages shown inline.
- Notes persisted to `localStorage` so they survive page refresh.
- Card-based grid layout with truncated previews, a dedicated "View" modal for full content, and an empty state when no notes exist.

### 🕐 Clock
- Live digital clock (hours, minutes, seconds, AM/PM) updating every second.
- Current date displayed below the time.
- Centered, card-style black-themed layout.

### 🧮 Calculator
- Standard arithmetic operations: `+ − × ÷ %`.
- All-clear (`AC`), backspace (`⌫`), and decimal support.
- Graceful `Error` display for invalid expressions (e.g. divide by zero, trailing operators).

### 🧭 Sidebar Navigation
- Persistent sidebar on desktop (Home / Note / Clock / Calculator).
- Collapsible hamburger-menu sidebar on mobile.
- Active tab highlighting.

---

## 🛠️ Tech Stack

| Layer            | Tool/Library             |
|-------------------|---------------------------|
| Framework         | React (Vite)               |
| Styling           | Tailwind CSS                |
| Forms/Validation  | react-hook-form              |
| Icons             | react-icons                  |
| Unique IDs        | uuid                          |
| State Management  | React Context API (`AppContext`) |
| Persistence       | Browser `localStorage`        |
| Deployment        | Vercel                         |

---

## 📁 Project Structure

```
src/
├── App.jsx                  # Root component, renders Home
├── App.css
├── context/
│   └── AppContext.jsx       # Global state via React Context
├── pages/
│   ├── Home.jsx             # Sidebar + layout shell
│   ├── Note.jsx             # Notes list view
│   ├── AllForm.jsx          # Create/Edit note form (modal)
│   └── ViewNote.jsx         # Read-only note view (modal)
└── component/
    ├── RightContentArea.jsx # Routes active tab to the right page
    ├── Card.jsx              # Individual note card
    ├── Clock.jsx              # Live digital clock
    └── CaluCulator.jsx         # Calculator widget
```

---

## 🔄 State Management

All shared state lives in `AppContext.jsx` and is consumed via `useContext(appContext)`:

| State                  | Purpose                                      |
|--------------------------|-----------------------------------------------|
| `NoteData`                | Array of notes (in-memory state)               |
| `viewNote` / `selectedNote` | Controls the "View Note" modal                |
| `isNoteEditClick`           | Toggles the form between Create/Edit mode      |
| `ActiveDashBoardContent`    | Currently active sidebar tab                    |
| `isleftbarOpen`             | Mobile sidebar open/close state                  |

Notes are additionally synced to `localStorage` under the key **`NoteData`** so they persist across page reloads.

---

## 🚀 Getting Started

```bash
# 1. Clone the repo
git clone <your-repo-url>
cd productive-dashboard

# 2. Install dependencies
npm install

# 3. Run the dev server
npm run dev

# 4. Build for production
npm run build
```

---

## 🧩 How Navigation Works

`Home.jsx` renders the sidebar and calls `setActiveDashBoardContent("home" | "note" | "clock" | "calculator")` on click. `RightContentArea.jsx` reads `ActiveDashBoardContent` from context and conditionally renders the matching page/component.

---

## 📌 Known Limitations / Future Improvements

- `NoteData` (context state) and `localStorage` are read somewhat independently in a couple of places — could be unified into a single source of truth with a `useEffect` that hydrates `NoteData` from `localStorage` once on app load.
- Calculator uses `eval()` for expression evaluation — safe here since input is fully UI-driven, but should be swapped for a proper expression parser if external input is ever introduced.
- No backend — all data is local to the browser (clearing site data wipes notes).
- No edit/validation on note dates (e.g. disallowing past dates) — currently any date is accepted.

---

## 👤 Author

**Shivam Ranjan Moharana**
Built as part of a weekend coding task (Koders).