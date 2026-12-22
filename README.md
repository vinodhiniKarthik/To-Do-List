# TaskFlow – Smart Productivity Dashboard

A responsive and interactive To-Do List application built using HTML5, CSS3, and JavaScript. TaskFlow helps users organize daily activities, manage priorities, track deadlines, and monitor task completion through a colourful productivity dashboard.

## 1. Problem Statement

Managing multiple daily activities can make it difficult to organize priorities, remember deadlines, and track completed work. TaskFlow provides a simple digital solution to create, organize, monitor, and manage tasks efficiently.

## 2. Project Objectives

- Develop a responsive task management dashboard.
- Implement task operations using JavaScript.
- Organize tasks based on categories and priorities.
- Track task deadlines and overdue activities.
- Store task information using browser Local Storage.
- Provide search and filtering functionality.
- Display task statistics and completion progress.

## 3. Features

- **Add Tasks:** Create tasks with categories, priorities, and due dates.
- **Edit Tasks:** Modify existing task descriptions.
- **Delete Tasks:** Remove unwanted tasks with confirmation.
- **Mark as Completed:** Update task completion status.
- **Task Categories:** Organize tasks by category.
- **Priority Management:** Classify tasks as High, Medium, or Low priority.
- **Due Date Tracking:** Assign deadlines to tasks.
- **Overdue Tracking:** Identify tasks that have passed their deadlines.
- **Search Tasks:** Find tasks using keywords.
- **Task Filters:** Filter tasks by category and priority.
- **Dashboard Navigation:** View All, Today's Tasks, Upcoming, Pending, and Completed tasks.
- **Progress Tracking:** Display task completion percentage and progress.
- **Dashboard Statistics:** View total, completed, pending, and overdue task counts.
- **Local Storage:** Retain task information after refreshing the browser.
- **Responsive Design:** Adapt the interface to different screen sizes.

## 4. Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Page structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application functionality |
| Local Storage | Browser-based data persistence |
| Visual Studio Code | Development environment |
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

1. HTML provides the dashboard and task management interface.
2. CSS controls the visual appearance and responsive layout.
3. JavaScript manages task creation, editing, deletion, filtering, and progress calculations.
4. Local Storage stores task information in the browser.

### Task Data Structure

Each task is represented using a JavaScript object:

```javascript
{
    id: "unique-task-id",
    title: "Complete assignment",
    category: "Study",
    priority: "high",
    dueDate: "2026-12-25",
    completed: false,
    createdAt: "2026-12-22T10:00:00.000Z"
}
```

### Application Workflow

```text
       User Interaction
              |
              v
       HTML Dashboard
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
       Dashboard Updates
              |
              v
       Progress & Statistics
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

1. Open the TaskFlow application.
2. Enter a task in the task input field.
3. Select its category and priority.
4. Choose a due date if required.
5. Click **Add Task**.
6. Mark tasks as completed using the completion control.
7. Use Edit to modify a task.
8. Use Delete to remove a task.
9. Search for tasks using the search field.
10. Apply category and priority filters.
11. Navigate through the dashboard sections to view different task groups.
12. Monitor task statistics and completion progress.
13. Refresh the browser to verify Local Storage persistence.

## 9. Testing

The following scenarios should be verified:

| Test Case | Expected Result |
|---|---|
| Add a valid task | Task appears in the list |
| Add an empty task | Validation message appears |
| Add a task with a category | Selected category is displayed |
| Set task priority | Correct priority is displayed |
| Assign a due date | Due date is saved and displayed |
| Edit a task | Updated task description is displayed |
| Complete a task | Completion status is updated |
| Delete a task | Task is removed after confirmation |
| Search for a task | Matching tasks are displayed |
| Apply category filter | Matching category tasks are displayed |
| Apply priority filter | Matching priority tasks are displayed |
| Select Pending | Pending tasks are displayed |
| Select Completed | Completed tasks are displayed |
| Refresh the browser | Saved tasks remain available |
| Check dashboard statistics | Counts reflect current task data |

## 10. Limitations

- Tasks are stored locally in the browser.
- Data is not synchronized between different devices.
- Clearing browser storage may remove saved tasks.
- The application does not currently include user authentication or cloud storage.
- Notifications and automatic reminders are not currently implemented.

## 11. Future Enhancements

- Task reminders and browser notifications.
- Cloud-based data storage.
- User authentication.
- Task export and backup functionality.
- Calendar integration.
- Improved task editing interface.
- Automated testing.

## 12. Learning Outcomes

Through this project, I practised:

- HTML page structuring.
- CSS styling and responsive web design.
- JavaScript functions and event handling.
- DOM manipulation.
- JavaScript arrays and objects.
- Browser Local Storage.
- Search and filtering implementation.
- Dashboard development.
- Git and GitHub version control.

## 13. Repository

**GitHub:** https://github.com/vinodhiniKarthik/To-Do-List

---

**Project Name:** TaskFlow – Smart Productivity Dashboard  
**Development Type:** Frontend Web Development  
**Technologies:** HTML5, CSS3, JavaScript, Local Storage  
**IDE:** Visual Studio Code