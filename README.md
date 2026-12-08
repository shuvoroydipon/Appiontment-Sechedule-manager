# Student Task Manager

A React task manager for students — now with **voice input (English + Bangla)**, **sticker-printer printing**, and a **Django backend** that saves tasks in a database.

## Features

- **Tasks:** add, complete / un-complete, delete, filter (All / Completed / Pending), total & remaining counts
- **🎙️ Voice add:** tap **Speak**, say the task in **English** or **বাংলা** — it appears in the input box, then press **Add Task**
  - Language switch: English / বাংলা buttons under the input
  - Works in Chrome and Edge (Web Speech API). Firefox does not support voice input yet — a message is shown there
  - Microphone permission is needed the first time
- **🖨️ Print stickers:** every task has a **Print** button next to **Delete**. Tap it and that task prints as one sticker (title + Done/Pending + date), sized 100 × 50 mm for sticker printers. Select your sticker printer in the print dialog
- **Backend (Django + DRF):** tasks are saved in SQLite through a REST API, so they survive a page reload. If the backend is not running, the app falls back to local mode with a warning

## Tech Stack

- **Frontend:** React 19 + Create React App
- **Backend:** Python, Django, Django REST Framework, SQLite

## Project Structure

```
student-task-manager/
├── backend/              # Django + DRF
│   ├── config/           # settings, urls
│   ├── tasks/            # Task model, serializer, API views, seed command
│   ├── requirements.txt
│   └── manage.py
├── src/
│   ├── api.js            # Django API client
│   ├── components/
│   │   ├── VoiceInput.js    # microphone button (en-US / bn-BD)
│   │   ├── StickerPrint.js  # sticker print area (100 × 50 mm)
│   │   ├── TaskForm.js      # add-task form with voice + language toggle
│   │   ├── TaskList.js / TaskItem.js / TaskStats.js / Card.js
│   └── App.js            # loads tasks from API, print toolbar
└── .env.example
```

## Setup Instructions

### Backend (Django) — run this first

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_tasks
python manage.py runserver
```

- If PowerShell blocks activation ("running scripts is disabled"), run this first, then activate again:
  ```powershell
  Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
  ```
- Activation shortcut (no activate needed):
  ```powershell
  .\venv\Scripts\python.exe -m pip install -r requirements.txt
  ```
- Keep this terminal running. The API is at http://localhost:8000/api — **opening http://localhost:8000/ in the browser shows 404, that is normal**: a Django API backend has no homepage. Check http://localhost:8000/api/tasks/ instead — it shows the tasks as JSON.

### Frontend (React) — open a NEW terminal

```powershell
cd student-task-manager
npm install
npm start
```

Open http://localhost:3000 in the browser.

> On newer Node versions the start/build may fail with an OpenSSL error (`digital envelope routines::unsupported`). In that case run:
> ```powershell
> $env:NODE_OPTIONS="--openssl-legacy-provider"; npm start
> ```

To use a deployed backend instead of localhost, copy `.env.example` to `.env` and set `REACT_APP_API_URL` (for example `https://your-backend.onrender.com/api`), then restart the frontend.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/tasks/ | List all tasks |
| POST | /api/tasks/ | Create a task |
| GET | /api/tasks/:id/ | Get one task |
| PATCH | /api/tasks/:id/ | Update a task (e.g. `{"completed": true}`) |
| DELETE | /api/tasks/:id/ | Delete a task |

## Live Project Link

(Paste the deployed frontend/backend URLs here after deploying.)

## Screenshots

(Add screenshots of the task list, voice input and a printed sticker here.)
