# System Architecture: TaskFlow – Smart Productivity Dashboard

## 1. Introduction

TaskFlow is a client-side web application designed to help users create, organize, manage, and track daily tasks through an interactive productivity dashboard.

The application is developed using HTML5, CSS3, and JavaScript. It uses browser Local Storage for data persistence and does not require a backend server, external database, or build process.

### Design Goals

| Goal | Implementation |
|---|---|
| Ease of use | Simple and interactive dashboard |
| Task organization | Categories and priority levels |
| Deadline management | Task due dates and overdue tracking |
| Data persistence | Browser Local Storage |
| Productivity monitoring | Dashboard statistics and progress tracking |
| Responsive interface | CSS media queries |
| Easy maintenance | Separation of HTML, CSS, and JavaScript |

## 2. Architecture Overview

TaskFlow follows a three-layer client-side architecture.

```mermaid
flowchart TB
    user([User])

    subgraph presentation ["1. Presentation Layer"]
        ui["index.html + style.css<br/>Dashboard, form, filters, task cards"]
    end

    subgraph application ["2. Application Layer: script.js"]
        direction TB
        events["Event listeners"] --> actions["Task actions<br/>add, edit, delete, complete"]
        actions --> state["Application state<br/>tasks, currentView"]
        events -->|view, search, filters| display["displayTasks()"]
        state --> display
        display --> dashboard["updateDashboard()<br/>statistics and progress"]
    end

    subgraph data ["3. Data Layer"]
        storage[("Local Storage<br/>taskflow_tasks")]
    end

    user -->|interacts| ui
    ui -->|events| events
    display -->|task cards| ui
    dashboard -->|statistics| ui
    actions -->|save| storage
    storage -->|load on start| state
```

### Architecture Description

1. **Presentation Layer:** Displays the dashboard, task form, navigation, filters, and task cards.
2. **Application Layer:** Handles task operations, search, filtering, and dashboard calculations.
3. **Data Layer:** Stores and retrieves task information using browser Local Storage.

### Design Principles

- **State drives the display:** task cards are rebuilt from the `tasks` array after each change.
- **One rendering path:** views, search and filters all go through `displayTasks()`.
- **Statistics cover everything:** counts and progress use all tasks, whatever filters are applied.

## 3. Data Flow

The application follows an event-driven workflow. User interactions trigger JavaScript functions, which update task data, save the changes, and refresh the interface.

### Task Creation Sequence

```mermaid
sequenceDiagram
    actor User
    participant UI as Dashboard
    participant JS as script.js
    participant LS as Local Storage

    User->>UI: Enter details and click Add Task
    UI->>JS: submit event (addTask)
    alt Title contains only spaces
        JS-->>User: Alert asking for a description
    else Title is valid
        JS->>JS: Create task and add it to the top of the list
        JS->>LS: saveTasks()
        JS->>UI: Reset form
        JS->>UI: displayTasks()
        JS->>UI: updateDashboard()
        UI-->>User: New task and updated statistics
    end
```

A completely empty title is stopped by the browser's own `required` check before `addTask()` runs.

## 4. System Components

### 4.1 Presentation Layer

| File | Responsibilities |
|---|---|
| `index.html` | Dashboard structure, task form, navigation, filters, progress section, and task list |
| `style.css` | Colour scheme, dashboard layout, task cards, buttons, responsive styling, and visual elements |

### 4.2 Application Layer – script.js

| Function / Component | Responsibility |
|---|---|
| `loadTasks()` | Retrieves previously saved tasks |
| `saveTasks()` | Saves the task array to Local Storage |
| `addTask()` | Creates a new task |
| `toggleTask()` | Changes task completion status |
| `editTask()` | Modifies an existing task description |
| `deleteTask()` | Deletes a selected task |
| `displayTasks()` | Displays tasks based on the selected view and filters |
| `updateDashboard()` | Calculates task statistics and completion progress |
| `isOverdue()` | Checks whether an incomplete task has passed its due date |
| `formatDate()` | Formats date values for display |
| `getToday()` | Returns today's local date for filtering and overdue checks |
| `displayCurrentDate()` | Shows the current date in the header |

### 4.3 Data Layer

The application uses browser Local Storage to retain task information.

| Storage Key | Purpose |
|---|---|
| `taskflow_tasks` | Stores the complete task collection in JSON format |

## 5. Data Model

Each task is represented as a JavaScript object.

### Task Object Structure

```javascript
{
    id: "unique-task-id",
    title: "Complete assignment",
    category: "Study",
    priority: "High",
    dueDate: "2026-12-25",
    completed: false,
    createdAt: "2026-12-22T10:00:00.000Z"
}
```

### Attribute Description

| Attribute | Data Type | Description |
|---|---|---|
| `id` | String | Unique identifier for each task |
| `title` | String | Description of the task (input limited to 120 characters) |
| `category` | String | `Personal`, `Work`, `Study`, `Health` or `Other` |
| `priority` | String | `High`, `Medium` (default) or `Low` |
| `dueDate` | String | Deadline as `YYYY-MM-DD`, or empty |
| `completed` | Boolean | Indicates whether the task is completed |
| `createdAt` | String | Task creation timestamp |

## 6. Application State

The JavaScript application maintains the following information during execution.

| Variable | Purpose | Persistence |
|---|---|---|
| `tasks` | Stores all task objects | Local Storage |
| `currentView` | Tracks the selected dashboard section | In memory |
| `editingTaskId` | Declared but not currently used | In memory |

Search text and the category and priority selections are read directly from their form controls.

## 7. Functional Workflows

| Operation | Workflow |
|---|---|
| Add Task | Enter details → Validate input → Create task → Save → Refresh display |
| Edit Task | Select Edit → Change title in a prompt → Save → Refresh display |
| Complete Task | Change completion status → Save → Update statistics |
| Delete Task | Select Delete → Confirm → Remove task → Save |
| Search Task | Enter keyword → Match task titles → Display results |
| Category Filter | Select category → Filter matching tasks |
| Priority Filter | Select priority → Display matching tasks |
| Dashboard Navigation | Select view → Apply view conditions → Display matching tasks |
| Progress Tracking | Calculate completed tasks → Update percentage and progress bar |
| Overdue Tracking | Compare due dates with current date → Count overdue tasks |

### View Conditions

| View | Tasks shown |
|---|---|
| Overview | All tasks |
| Today's Tasks | Due today, completed or not |
| Upcoming | Incomplete and due after today |
| Pending | All incomplete tasks |
| Completed | All completed tasks |

The selected view, search text, category and priority are applied together.

## 8. Dashboard Functionality

The dashboard provides a visual overview of task activity.

| Dashboard Element | Description |
|---|---|
| Total Tasks | Displays the total number of tasks |
| Completed Tasks | Displays the number of completed tasks |
| Pending Tasks | Displays the number of incomplete tasks |
| Overdue Tasks | Displays incomplete tasks past their due dates |
| Progress Percentage | Completed ÷ total × 100, rounded (0% with no tasks) |
| Progress Bar | Visually represents task completion progress |
| Task Navigation | Provides access to different task views |

## 9. Error Handling and Validation

| Situation | Current Behaviour |
|---|---|
| Empty task submission | Blocked by the browser's required-field check |
| Title with only spaces | Alert shown and nothing added |
| Empty title while editing | Alert shown and the old title kept |
| Missing due date | Task is created without a deadline |
| Delete request | Confirmation required |
| No matching search result | "No matching tasks found" |
| No tasks in a view | "Your workspace is clear!" |
| Saved data cannot be parsed | App starts with an empty list; the next save overwrites the old data |
| Saved list contains an empty entry | **Not handled:** an error stops the display |
| Saving fails | **Not handled:** no message is shown and the change is not saved |

## 10. Security and Limitations

- Task information is stored locally in the browser.
- Task data is not encrypted, so sensitive information should not be entered.
- Task text is inserted with `textContent`, so it is not run as HTML.
- Open tabs do not update each other, so one can overwrite another's changes.
- Fonts are loaded from Google Fonts; without a connection, fallback fonts are used.
- The application does not implement user authentication.
- Tasks are not synchronized between devices.
- Clearing browser storage may remove saved tasks.
- The application requires a browser with JavaScript enabled.
- The current implementation does not include cloud storage or automatic reminders.

## 11. Technology Stack

| Component | Technology |
|---|---|
| Frontend Structure | HTML5 |
| Styling | CSS3 |
| Application Logic | JavaScript |
| Data Persistence | Browser Local Storage |
| Development Environment | Visual Studio Code |
| Version Control | Git |
| Source Code Hosting | GitHub |

## 12. Future Enhancements

- Browser notifications and task reminders.
- Cloud-based task storage.
- User authentication and personal dashboards.
- Task export and import functionality.
- Calendar integration.
- Advanced task editing.
- Automated application testing.
- Improved accessibility features.
- Validation of saved data and handling of save failures.
- Updating between open tabs.

## 13. Conclusion

TaskFlow uses a simple three-layer client-side architecture to provide an interactive task management experience.

By separating the presentation, application logic, and data storage responsibilities, the application remains easy to understand, maintain, and extend. Its dashboard, task organization, search, filtering, and progress tracking features provide a practical solution for managing daily activities.