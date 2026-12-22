# System Architecture: Interactive To-Do List

## 1. Introduction

The Interactive To-Do List is a client-side web application for creating, managing and tracking daily tasks. It uses HTML, CSS, JavaScript and browser Local Storage, with no backend server, external database or build step.

### Design goals

| Goal | How the design meets it |
|---|---|
| Simple to run | Static files opened directly in a browser |
| One source of truth | The page is always drawn from the application state |
| Reliable data | Saved data is checked on load, and save failures are reported |
| Accessible | Labelled controls, keyboard support and visible focus |
| Adaptable display | Responsive layout with light and dark themes |

## 2. Architecture Overview

The application has three layers. The layers inside `script.js` are logical groupings within one file, not separate modules.

```mermaid
flowchart TB
    user([User])

    subgraph presentation [1. Presentation layer]
        ui["index.html + style.css<br/>Form, filters, task list"]
    end

    subgraph logic ["2. Application layer: script.js"]
        direction TB
        events[Event handlers] --> actions["Task actions<br/>add, toggle, edit, delete, undo"]
        actions --> state["Application state<br/>tasks, filter, edit, undo"]
        state --> render["Rendering<br/>displayTasks()"]
    end

    subgraph data [3. Data layer]
        storage[("Local Storage<br/>key: tasks")]
    end

    user -->|clicks and typing| ui
    ui -->|events| events
    render -->|updates the page| ui
    actions <-->|save and load| storage
```

A change made in another tab arrives as a `storage` event, and the application reloads the tasks and redraws the list.

## 3. Data Flow

Data moves in one direction: an event changes the state, the state is saved, and the page is redrawn from it. This sequence shows adding a task.

```mermaid
sequenceDiagram
    actor User
    participant Page as Page (DOM)
    participant App as script.js
    participant Store as Local Storage

    User->>Page: Type a task and press Enter
    Page->>App: submit event
    alt Input is empty
        App->>Page: Show error message
    else Input is valid
        App->>App: Add task to state
        App->>Store: saveTasks()
        App->>Page: displayTasks()
        Page-->>User: Updated list and counts
    end
```

## 4. Components

### 4.1 Presentation layer

| File | Responsibilities |
|---|---|
| `index.html` | Task form, filter buttons, task list, counts, undo bar and message area |
| `style.css` | Colour variables, task cards, focus styles, responsive layout, light and dark themes |

### 4.2 Application layer (`script.js`)

| Part | Main functions | Responsibility |
|---|---|---|
| Persistence | `loadTasks`, `saveTasks` | Read, check and write stored tasks |
| Rendering | `displayTasks`, `createTaskItem`, `focusControl` | Draw the list and counts, restore keyboard focus |
| Task actions | `addTask`, `toggleTask`, `startEdit`, `saveEdit`, `stopEdit` | Create and change tasks |
| Delete and undo | `removeTasks`, `undoDelete` | Remove one or all completed tasks and restore them |
| Filtering | `setFilter`, `matchesFilter` | Choose which tasks are shown |
| Event handling | Listeners on the form, list, buttons and window | Turn user and browser events into actions |

The task list uses **event delegation**: listeners sit on the list itself, so new task rows need no listeners of their own.

### 4.3 Data layer

| Key | Contents |
|---|---|
| `tasks` | JSON array of all tasks |
| `tasks-backup` | Copy of saved data that could not be read |

## 5. Data Model

```javascript
{
    id: "unique-task-id",
    text: "Complete assignment",
    completed: false
}
```

| Attribute | Type | Description |
|---|---|---|
| `id` | String | Unique task identifier |
| `text` | String | Task description |
| `completed` | Boolean | Completion status |

### Application state (in memory)

| Variable | Purpose | Saved |
|---|---|---|
| `tasks` | All tasks | Yes |
| `currentFilter` | `all`, `pending` or `completed` | No |
| `editing` | Task being edited and its unsaved text | No |
| `lastDeleted` | Removed tasks and their positions, for undo | No |

## 6. Functional Workflows

| Operation | Steps |
|---|---|
| Add | Check input, create task, save, redraw |
| Complete | Select checkbox, change status, save, redraw |
| Edit | Select Edit, change text in the list, then Save (or Enter) to keep it, or Cancel (or Escape) to discard it |
| Delete | Remove task, save, redraw, offer Undo |
| Clear completed | Remove all completed tasks, save, redraw, offer Undo |
| Undo | Put tasks back in their positions, save, redraw |
| Filter | Set the filter and redraw (stored data is unchanged) |
| Sync tabs | Receive the `storage` event, reload tasks, redraw |

Undo stays available for about 8 seconds, longer while the pointer or keyboard focus is on the undo bar. Only the most recent deletion can be undone.

## 7. Error Handling

| Situation | Response |
|---|---|
| Empty task or empty edit | An error message appears and nothing is saved |
| Saved data is unreadable | A backup is attempted and the app starts with an empty list |
| Saving fails | The user is warned that changes will be lost on closing the page |

## 8. Security and Limitations

- Task text is inserted with `textContent`, so it is never run as HTML.
- Tasks are stored unencrypted in the browser, so do not enter sensitive information.
- There is no authentication, server or central database.
- Tasks do not sync between browsers or devices.
- Clearing browser data removes saved tasks.
- The whole list is redrawn after a change, which suits a personal list but not thousands of tasks.

## 9. Technology Stack

| Component | Technology |
|---|---|
| Structure | HTML5 |
| Styling | CSS3 |
| Application logic | JavaScript (no framework) |
| Data persistence | Local Storage |
| Version control | Git |
| Code hosting | GitHub |

## 10. Possible Extensions

- Due dates and priorities (new task fields)
- Drag-to-reorder
- Export and import of tasks as a backup
- A backend with accounts, for syncing across devices

## 11. Conclusion

The design keeps structure, styling, logic and storage clearly separated while staying small. State drives the display, which makes the application easy to understand, test and extend.