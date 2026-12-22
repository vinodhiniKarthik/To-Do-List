# Test Report: TaskFlow – Smart Productivity Dashboard

| Item | Detail |
|---|---|
| Project | TaskFlow – Smart Productivity Dashboard |
| Test Date | 22 December 2026 |
| Build | Upgraded dashboard version |
| Files Tested | `index.html`, `style.css`, `script.js` |
| Testing Approach | Functional and manual testing |
| Browser | To be recorded during testing |
| Test Status | Pending verification |

## 1. Introduction

This document describes the testing activities planned for TaskFlow, a frontend-based task management application developed using HTML5, CSS3, and JavaScript.

The purpose of testing is to verify that task management operations, dashboard statistics, search, filtering, data persistence, and responsive interface behaviour work as expected.

## 2. Test Objectives

- Verify task creation and management operations.
- Validate task category and priority selection.
- Check due-date and overdue tracking.
- Verify search and filtering functionality.
- Validate dashboard statistics and progress calculations.
- Check Local Storage data persistence.
- Evaluate responsive interface behaviour.

## 3. Test Cases

| ID | Area | Test Scenario | Expected Result | Status |
|---|---|---|---|---|
| TC-01 | Add Task | Add a valid task | Task appears in the task list | Pending |
| TC-02 | Add Task | Submit an empty task | Empty task is rejected | Pending |
| TC-03 | Add Task | Add a task with a category | Selected category is displayed | Pending |
| TC-04 | Add Task | Add a task with High priority | High priority is displayed | Pending |
| TC-05 | Add Task | Add a task with Medium priority | Medium priority is displayed | Pending |
| TC-06 | Add Task | Add a task with Low priority | Low priority is displayed | Pending |
| TC-07 | Due Date | Assign a due date | Due date is saved and displayed | Pending |
| TC-08 | Complete | Mark a task as completed | Completion status changes | Pending |
| TC-09 | Complete | Reopen a completed task | Task returns to pending status | Pending |
| TC-10 | Edit | Edit an existing task | Updated task title is displayed | Pending |
| TC-11 | Delete | Delete a task | Task is removed after confirmation | Pending |
| TC-12 | Search | Search using an existing task title | Matching task is displayed | Pending |
| TC-13 | Search | Search using an unavailable keyword | No matching tasks message appears | Pending |
| TC-14 | Category Filter | Select a task category | Matching category tasks are displayed | Pending |
| TC-15 | Priority Filter | Select a priority level | Matching priority tasks are displayed | Pending |
| TC-16 | Navigation | Select Today's Tasks | Tasks due today are displayed | Pending |
| TC-17 | Navigation | Select Upcoming | Upcoming tasks are displayed | Pending |
| TC-18 | Navigation | Select Pending | Incomplete tasks are displayed | Pending |
| TC-19 | Navigation | Select Completed | Completed tasks are displayed | Pending |
| TC-20 | Dashboard | Check total task count | Correct total is displayed | Pending |
| TC-21 | Dashboard | Check completed and pending counts | Correct counts are displayed | Pending |
| TC-22 | Dashboard | Check completion percentage | Progress percentage is calculated correctly | Pending |
| TC-23 | Dashboard | Check overdue count | Incomplete overdue tasks are counted | Pending |
| TC-24 | Storage | Refresh the browser | Previously saved tasks remain available | Pending |
| TC-25 | Responsive Design | Open on a narrow screen | Layout adapts without unwanted horizontal scrolling | Pending |

## 4. Testing Summary

| Metric | Result |
|---|---|
| Total Test Cases | 25 |
| Passed | Not yet verified |
| Failed | Not yet verified |
| Pending | 25 |
| Overall Status | Testing in progress |

The test results will be updated after executing the test scenarios against the current application build.

## 5. Testing Not Yet Verified

The following areas require additional testing:

- Compatibility with Firefox and Safari.
- Testing on physical mobile devices and tablets.
- Keyboard-only navigation.
- Screen reader compatibility.
- Colour contrast and accessibility evaluation.
- Performance with a large number of tasks.
- Browser storage failure handling.

## 6. Manual Testing Procedure

1. Open the application in a web browser.
2. Add tasks with different categories and priorities.
3. Assign due dates to selected tasks.
4. Edit, complete, and delete tasks.
5. Test the search field and filtering options.
6. Navigate through the dashboard sections.
7. Verify task counts and progress calculations.
8. Refresh the browser and check data persistence.
9. Resize the browser window to evaluate responsive behaviour.

## 7. Conclusion

The test plan covers the major functional and interface requirements of TaskFlow.

Testing results will be recorded after verification of each test case. Additional browser compatibility, accessibility, and performance testing will help evaluate the application's reliability and usability.