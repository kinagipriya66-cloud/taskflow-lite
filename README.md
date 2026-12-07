
# TaskFlow Lite

**Your Client-Side Task Management Solution**

TaskFlow Lite is a simple and responsive task management application built using HTML, CSS, and Vanilla JavaScript. It helps users organize daily tasks directly in their browser without requiring a backend or database.

## Features

- Add new tasks
- Edit existing tasks
- Delete tasks with confirmation
- Mark tasks as completed or active
- Filter tasks (All, Active, Completed)
- Display task statistics
- Save tasks using browser LocalStorage
- Dark Mode and Light Mode
- Input validation
- Responsive design for mobile and desktop
- Empty-state messages
- Keyboard accessibility
- Protection against HTML/JavaScript injection using textContent

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript (ES6 Modules)
- Browser LocalStorage

## Project Structure

```text
taskflow-lite/
│
├── index.html
├── app.js
├── README.md
│
├── styles/
│   ├── main.css
│   └── utilities.css
│
├── modules/
│   ├── storage.js
│   ├── render.js
│   └── validation.js
│
└── images/
```

## How to Run the Project

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension if it is not already installed.
4. Right-click `index.html`.
5. Select **Open with Live Server**.
6. The application will open in your browser.

Note: Run the project using Live Server because it uses JavaScript ES Modules.
## Screenshots

### Main Dashboard
![Dashboard](./screenshots/dashboard.png)

### Task Management
![Task Management](./screenshots/task-management.png)

### Dark Mode
![Dark Mode](./screenshots/dark-mode.png)

## Testing

The following tests were performed:

- Add, edit, complete, undo, and delete tasks
- Empty task validation
- Maximum 120-character validation
- All, Active, and Completed filters
- LocalStorage persistence after page refresh
- Dark Mode and Light Mode
- Empty-state display
- Responsive mobile layout
- Keyboard navigation
- XSS protection
- Testing with 52 tasks


## Technical Documentation

### 1. Architecture Decisions

TaskFlow Lite follows a modular JavaScript architecture inspired by the MVC (Model-View-Controller) pattern.

The application is divided into the following modules:

**1. app.js – Application Controller**
- Handles user interactions and application events.
- Manages task creation, editing, deletion and completion.
- Connects the storage, validation and rendering modules.
- Uses event delegation for task action buttons.

**2. storage.js – Data Management**
- Saves tasks in browser LocalStorage.
- Retrieves previously saved tasks.
- Uses JSON.stringify() and JSON.parse() for data serialization.

**3. render.js – User Interface**
- Displays tasks dynamically.
- Updates task statistics.
- Applies filters for All, Active and Completed tasks.
- Uses textContent to prevent HTML injection.

**4. validation.js – Input Validation**
- Checks empty task descriptions.
- Restricts task descriptions to 120 characters.
- Returns validation messages when input is invalid.

**Why this architecture?**

- Makes the code easier to understand and maintain.
- Separates application logic into independent modules.
- Allows individual modules to be updated without changing the entire application.
- Improves code reusability and organization.

### 2. LocalStorage Schema

TaskFlow Lite uses browser LocalStorage to store task information.

**Storage Key:** `tasks`

**Data Format:** JSON array of task objects.

Each task contains:

| Property | Data Type | Description |
|---|---|---|
| id | String | Unique task identifier |
| text | String | Task description |
| completed | Boolean | Task completion status |
| createdAt | String | Task creation date and time |

**Example LocalStorage Data:**

```json
[
  {
    "id": "1733500000000",
    "text": "Complete internship project",
    "completed": false,
    "createdAt": "2026-12-07T10:30:00.000Z"
  },
  {
    "id": "1733500000001",
    "text": "Prepare project documentation",
    "completed": true,
    "createdAt": "2026-12-07T10:35:00.000Z"
  }
]
```

**Storage Operations:**

- Create or update: `localStorage.setItem()`
- Retrieve: `localStorage.getItem()`
- Convert data to JSON: `JSON.stringify()`
- Convert JSON to JavaScript objects: `JSON.parse()`

### 3. Event Flow Diagram

The following diagram explains how user actions are processed in TaskFlow Lite.

```mermaid
flowchart TD
    A[User Opens Application] --> B[Load Tasks from LocalStorage]
    B --> C[Display Tasks and Statistics]
    C --> D{User Action}

    D -->|Add Task| E[Validate Input]
    E -->|Valid| F[Create New Task]
    E -->|Invalid| G[Display Error Message]

    D -->|Edit Task| H[Update Task]
    D -->|Delete Task| I[Remove Task]
    D -->|Complete or Undo| J[Update Completion Status]
    D -->|Filter Tasks| K[Apply Selected Filter]
    D -->|Change Theme| L[Toggle Dark or Light Mode]

    F --> M[Update Task Array]
    H --> M
    I --> M
    J --> M

    M --> N[Save Tasks to LocalStorage]
    N --> O[Render Updated Tasks and Statistics]

    K --> O
    G --> C
    L --> C
    O --> C
```


## Author

Developed as part of the SoftNexis Web Development Internship.

## License

This project is created for educational and internship purposes.
