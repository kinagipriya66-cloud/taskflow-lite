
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
![Dark Mode](./screenshots/dark-mode.png)V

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

## Author

Developed as part of the SoftNexis Web Development Internship.

## License

This project is created for educational and internship purposes.
