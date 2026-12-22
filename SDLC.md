# Software Development Life Cycle (SDLC)
## Interactive To-Do List Application

## 1. Introduction

The Software Development Life Cycle (SDLC) describes the systematic process followed to develop the Interactive To-Do List application.

The project follows a simplified Waterfall approach, moving through requirement analysis, design, implementation, testing, deployment, and maintenance.

## 2. SDLC Phases

### Phase 1: Requirement Analysis

**Objective:** Identify the problem and define the application requirements.

**Problem Identified:**

Users may find it difficult to organize daily activities and track pending tasks manually.

**Functional Requirements:**
- Add new tasks.
- Edit existing tasks.
- Delete tasks.
- Mark tasks as completed or pending.
- Filter tasks by status.
- Display task statistics.
- Save task information using Local Storage.

**Non-Functional Requirements:**
- Simple user interface.
- Responsive layout.
- Easy navigation.
- Fast client-side interaction.
- Data persistence within browser storage.

### Phase 2: System Design

**Objective:** Plan the structure and appearance of the application.

Design decisions:
- HTML for page structure.
- CSS for styling and responsive layouts.
- JavaScript for application logic.
- Local Storage for browser-based persistence.

The application was divided into three main parts:

1. Presentation Layer
2. Application Logic Layer
3. Data Storage Layer

### Phase 3: Implementation

**Objective:** Convert the design into a working application.

Implementation activities:

- Created the HTML structure.
- Designed the interface using CSS.
- Implemented task management functions using JavaScript.
- Added event listeners for user interactions.
- Implemented task filtering.
- Integrated Local Storage.
- Added task count updates.

**Files developed:**

| File | Responsibility |
|---|---|
| index.html | User interface structure |
| style.css | Application styling |
| script.js | Task management functionality |

### Phase 4: Testing

**Objective:** Verify that application features work correctly.

Testing activities include:

- Task creation testing.
- Input validation testing.
- Task editing testing.
- Task deletion testing.
- Completion status testing.
- Filter functionality testing.
- Local Storage testing.
- Responsive interface testing.

Detailed test cases and execution results are maintained in `docs/TEST-REPORT.md`.

### Phase 5: Deployment

**Objective:** Make the project available through a version-controlled repository.

Deployment activities:

- Initialized Git in the project directory.
- Added project files to Git.
- Created commits for project changes.
- Connected the local project to GitHub.
- Pushed the project to the main branch.

**Repository:**

https://github.com/vinodhiniKarthik/To-Do-List

### Phase 6: Maintenance

**Objective:** Improve and maintain the application after deployment.

Possible maintenance activities:

- Fix identified defects.
- Improve interface usability.
- Optimize JavaScript code.
- Add new task management features.
- Improve browser compatibility.
- Update documentation when functionality changes.

## 3. Development Tools

| Tool | Purpose |
|---|---|
| Visual Studio Code | Code development |
| Google Chrome / Edge | Application execution and testing |
| Git | Version control |
| GitHub | Repository hosting |

## 4. Development Workflow

text
Requirement Analysis
        |
        v
     System Design
        |
        v
   Implementation
        |
        v
      Testing
        |
        v
     Deployment
        |
        v
     Maintenance

## 5. Conclusion

The SDLC process provided a structured approach to developing the Interactive To-Do List application. Each phase helped organize the development work, from identifying requirements to implementing features, testing the application, and publishing the source code on GitHub.