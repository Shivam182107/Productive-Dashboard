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

## 🐞 Bug Fix Challenge — Day 15

As part of the Koders bootcamp Day 15 challenge, 3 bugs were identified and fixed in this project.

---

### Bug 1 — Calculator sidebar tab never highlighted (typo in active state check)

**File:** `Home.jsx`

**Problem:**
The active state check for the Calculator nav item used `"calculatorf"` (a typo) instead of `"calculator"`. This meant the Calculator tab in the sidebar **never showed as active/highlighted**, even when the Calculator was open. The bug existed in both the desktop sidebar and the mobile nav.

**Before (broken):**
```jsx
${ActiveDashBoardContent === "calculatorf" ? "text-white bg-white/10" : ""}
```

**After (fixed):**
```jsx
${ActiveDashBoardContent === "calculator" ? "text-white bg-white/10" : ""}
```

---

### Bug 2 — Newly created notes didn't appear without a page refresh (dual source of truth)

**Files:** `Note.jsx`, `AppContext.jsx`

**Problem:**
`Note.jsx` was reading notes directly from `localStorage` on every render instead of from the shared React context state (`NoteData`). Meanwhile, `Card.jsx` was updating the `NoteData` context state when deleting. This mismatch meant:
- **Creating a note** updated context + localStorage but `Note.jsx` wasn't watching context, so the new note wouldn't appear in the list without a manual page refresh.
- There were effectively **two separate sources of truth** for the same data.

**Fix — `AppContext.jsx`:** Hydrate `NoteData` from `localStorage` once at app start using lazy initialisation:
```jsx
// Before
const [NoteData, setNoteData] = useState([]);

// After
const [NoteData, setNoteData] = useState(
  JSON.parse(localStorage.getItem("NoteData")) || []
);
```

**Fix — `Note.jsx`:** Removed the direct `localStorage.getItem` call and used `NoteData` from context instead:
```jsx
// Before
let Notefromdb = JSON.parse(localStorage.getItem("NoteData")) || [];

// After
const { NoteData, viewNote, isNoteEditClick } = useContext(appContext);
// NoteData used directly in JSX
```

---

### Bug 3 — Long note descriptions were clipped in the View modal (fixed height)

**File:** `ViewNote.jsx`

**Problem:**
The View Note modal had a fixed height of `h-[220px]`. Any note with a description longer than a few lines was **silently cut off** with no scroll — the user could not read the full content. This made the "View" button effectively broken for any detailed note.

**Before (broken):**
```jsx
className="... h-[220px] w-[500px]"
```

**After (fixed):**
```jsx
className="... min-h-[220px] max-h-[80vh] w-[500px] overflow-y-auto"
```

This allows the modal to grow naturally with content and scroll when it exceeds 80% of the viewport height.

---

### Summary Table

| # | Bug | File(s) | Impact |
|---|-----|---------|--------|
| 1 | `"calculatorf"` typo — Calculator tab never highlighted | `Home.jsx` | UI — active state broken for Calculator nav |
| 2 | Notes read from `localStorage` directly, ignoring context state | `Note.jsx`, `AppContext.jsx` | Functional — new notes didn't appear without page refresh |
| 3 | Fixed `h-[220px]` clipped long note content in View modal | `ViewNote.jsx` | Functional — View feature broken for detailed notes |

---

## 🛠️ Tech Stack

| Layer             | Tool/Library                     |
|-------------------|-----------------------------------|
| Framework         | React (Vite)                      |
| Styling           | Tailwind CSS                      |
| Forms/Validation  | react-hook-form                   |
| Icons             | react-icons                       |
| Unique IDs        | uuid                              |
| State Management  | React Context API (`AppContext`)  |
| Persistence       | Browser `localStorage`            |
| Deployment        | Vercel                            |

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
    ├── Card.jsx             # Individual note card
    ├── Clock.jsx            # Live digital clock
    └── CaluCulator.jsx      # Calculator widget
```

---

## 🔄 State Management

All shared state lives in `AppContext.jsx` and is consumed via `useContext(appContext)`:

| State                       | Purpose                                              |
|-----------------------------|------------------------------------------------------|
| `NoteData`                  | Array of notes (hydrated from localStorage on load)  |
| `viewNote` / `selectedNote` | Controls the "View Note" modal                       |
| `isNoteEditClick`           | Toggles the form between Create/Edit mode            |
| `ActiveDashBoardContent`    | Currently active sidebar tab                         |
| `isleftbarOpen`             | Mobile sidebar open/close state                      |

Notes are synced to `localStorage` under the key **`NoteData`** on every create, edit, and delete so they persist across page reloads.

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

- Calculator uses `eval()` for expression evaluation — safe here since input is fully UI-driven, but should be swapped for a proper expression parser if external input is ever introduced.
- No backend — all data is local to the browser (clearing site data wipes notes).
- No validation on note dates (e.g. disallowing past dates) — currently any date is accepted.

---

## 👤 Author

**Shivam Ranjan Moharana**
Built as part of the Koders Bootcamp (Weekend Task + Day 15 Bug Fix Challenge).