# React Native  — Calendar Task App

## Objective

Build a **calendar application** in React Native that mimics core Google Calendar behavior with task management capabilities. A companion backend is provided for data persistence.

---

## Requirements

### 1. Calendar View (Home Screen)

- Display a **monthly calendar grid** showing all days of the current month (similar to Google Calendar's month view).
- The header should show the **current month and year** (e.g., "February 2026").
- Days from the previous/next month that fill the grid should appear **dimmed/greyed out**.
- **Swipe left** to navigate to the **next month**.
- **Swipe right** to navigate to the **previous month**.
- Days that have tasks should display a **dot indicator** or badge beneath the day number.
- Tapping a day should show a **list of tasks** for that day below the calendar (or in an inline section) - ***Extra***.

### 2. Floating Add Button

- A **floating action button (FAB)** should be positioned at the **bottom-right** of the screen.
- Tapping the FAB opens a **modal** to create a new task.

### 3. Add Task Modal

- The modal should contain:
  - **Title** — text input (required).
  - **Description** — multiline text input (optional).
  - **Date Picker** — allows the user to select a date for the task.
  - **Save** button — saves the task via the backend API and closes the modal.
  - **Cancel** button — dismisses the modal without saving.
- On successful save:
  - The modal closes.
  - The calendar **auto-scrolls (navigates) to the month/date** of the newly created task.
  - The selected date should be **highlighted/selected** on the calendar.

### 4. Task Detail Screen

- Tapping on a saved task (from the day's task list) should **navigate to a new screen**.
- The detail screen displays:
  - Task **title**
  - Task **description**
  - Task **date**
- Include a back button or gesture to return to the calendar.

---

## API Reference

A local Express backend is provided. Start it with:

```bash
cd backend
npm install
npm start
```

The server runs on **http://localhost:3000**.

### Endpoints

| Method | Endpoint | Description |
|--------|----------------|-------------------------------|
| GET | `/tasks` | Fetch all tasks |
| GET | `/tasks/:id` | Fetch a single task by ID |
| POST | `/tasks` | Create a new task |

### Task Schema

```json
{
  "id": "string (auto-generated UUID)",
  "title": "string",
  "description": "string",
  "date": "YYYY-MM-DD"
}
```

### POST `/tasks` — Request Body

```json
{
  "title": "Team Meeting",
  "description": "Weekly sync with the team",
  "date": "2026-02-15"
}
```

### POST `/tasks` — Response (201)

```json
{
  "id": "a1b2c3d4-...",
  "title": "Team Meeting",
  "description": "Weekly sync with the team",
  "date": "2026-02-15"
}
```

---

## API Behavior — Simulated Network Conditions

The backend **intentionally** simulates unreliable network conditions to test your error handling:

| Condition | Detail |
|-----------|--------|
| **Random latency** | Every response is delayed by **320 ms – 1500 ms** |
| **Random failures** | **10%** of requests return `500 Internal Server Error` |

### Error Response (500)

```json
{
  "error": "Internal server error (simulated)"
}
```

### What You Must Handle

- **Loading states** — Show a spinner / skeleton / placeholder while waiting for API responses.
- **Error handling** — Catch `500` errors gracefully. Display a user-friendly error message (e.g., toast, inline alert, or retry prompt). Do **not** let the app crash or show a blank screen.
- **Retry mechanism** — Provide a way for the user to retry the failed request (e.g., a "Retry" button or automatic retry with back-off).
- **Optimistic vs. confirmed UI** — Decide whether to update the UI optimistically or wait for server confirmation; either approach is acceptable as long as failures are handled correctly.

---

## Technical Expectations

- Use **React Native CLI or Expo** (your choice).
- State management: any approach (useState, Context, Redux, Zustand, etc.).
- The app should be functional on **iOS and Android**.
- Clean, readable code with sensible component structure.

## Getting Started

1. Clone this repository.
2. Start the backend:
   ```bash
   cd backend
   npm install
   npm start
   ```
3. Create your React Native project in this repo.
4. Build the app to meet the requirements above.
5. Commit and push your work when complete.

Good luck!
