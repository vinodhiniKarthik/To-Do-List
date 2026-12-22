# Interactive To-Do List Application

A responsive and interactive To-Do List web application developed using HTML5, CSS3, and JavaScript. It allows users to manage daily tasks efficiently, track their completion status, and retain tasks using browser Local Storage.

## 1. Problem Statement

Managing daily activities manually can make it difficult to track pending and completed tasks. This application provides a simple digital solution to create, update, organize, and monitor tasks through an interactive web interface.

## 2. Project Objective

- Develop a responsive task management interface.
- Implement task operations using JavaScript.
- Store task information using browser Local Storage.
- Provide filtering options for task status.
- Practise frontend development and DOM manipulation.

## 3. Features

- **Add Tasks:** Create new tasks.
- **Edit Tasks:** Modify existing task descriptions.
- **Delete Tasks:** Remove tasks with confirmation.
- **Mark as Completed:** Change task completion status.
- **Task Filtering:** View All, Pending, or Completed tasks.
- **Local Storage:** Retain tasks after refreshing or reopening the browser.
- **Task Summary:** Display total, pending, and completed task counts.
- **Keyboard Support:** Press Enter to add a task.
- **Responsive Interface:** Adapt the layout to different screen sizes.

## 4. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Page structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application functionality |
| Local Storage | Browser-based data persistence |
| Git | Version control |
| GitHub | Source code hosting |

## 5. Project Structure

```text
To-Do-List/
│
├── index.html
├── style.css
├── script.js
├── README.md
├── SDLC.md
│
├── docs/
│   ├── ARCHITECTURE.md
│   └── TEST-REPORT.md
│
└── screenshots/
```

## 6. Application Architecture

The application follows a client-side architecture.

1. HTML provides the user interface.
2. CSS controls layout, styling, and responsiveness.
3. JavaScript handles task operations and updates the interface.
4. Local Storage saves task information in the browser.

### Task Data Structure

Each task is represented using:

```javascript
{
    id: "unique-task-id",
    text: "Complete assignment",
    completed: false
}
```

### Application Workflow

```text
User Interaction
       |
       v
HTML User Interface
       |
       v
JavaScript Logic
       |
       v
Task Management
       |
       v
Local Storage
       |
       v
Updated Task Display
```

## 7. Installation and Setup

### Prerequisites

- A modern web browser.
- Visual Studio Code (recommended).
- Git (for repository management).

### Steps

1. Clone the repository:

```bash
git clone https://github.com/vinodhiniKarthik/To-Do-List.git
```

2. Open the project folder in Visual Studio Code.

3. Open `index.html` in your browser.

4. Alternatively, use the Live Server extension in VS Code.

No backend server, database installation, or npm dependencies are required.

## 8. How to Use

1. Enter a task in the input field.
2. Click the Add Task button or press Enter.
3. Use the checkbox to mark a task as completed.
4. Click Edit to modify a task.
5. Click Delete to remove a task.
6. Use All, Pending, and Completed filters to organize the task view.
7. Refresh the page to verify that saved tasks remain available.

## 9. Testing

The following test scenarios should be verified:

| Test Case | Expected Result |
|---|---|
| Add a valid task | Task appears in the list |
| Add an empty task | Validation alert appears |
| Edit a task | Updated text is displayed |
| Complete a task | Task is marked completed |
| Delete a task | Task is removed after confirmation |
| Select Pending | Only pending tasks appear |
| Select Completed | Only completed tasks appear |
| Refresh the browser | Saved tasks remain available |
| Press Enter | Task is added |

## 10. Limitations

- Tasks are stored locally in the browser.
- Data is not synchronized between different devices.
- Clearing browser storage may remove saved tasks.
- The application does not currently include user authentication or cloud storage.

## 11. Future Enhancements

- Task due dates and reminders.
- Priority-based task organization.
- Search functionality.
- Task categories.
- Improved editing interface.
- Export and backup functionality.
- Automated testing.

## 12. Learning Outcomes

Through this project, I practised:

- Structuring web pages using HTML.
- Styling responsive interfaces using CSS.
- JavaScript functions and event handling.
- DOM manipulation.
- Working with arrays and objects.
- Browser Local Storage.
- Git and GitHub version control.

## 13. Repository

**GitHub:** https://github.com/vinodhiniKarthik/To-Do-List

---

**Project:** Interactive To-Do List Application  
**Development Type:** Frontend Web Development  
**Technologies:** HTML, CSS, JavaScript, Local Storage