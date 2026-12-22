# Test Report: Interactive To-Do List

| Item | Detail |
|---|---|
| Date | 22 December 2026 |
| Build tested | Improved version (`index.html`, `style.css`, `script.js`) |
| Method | Automated browser tests (Playwright, Python) |
| Browser | Chromium 159.0.8154.112, headless, on Linux |
| How the app was opened | As a local file |

## 1. Summary

**22 of 22 test cases passed. 0 failed.**

No uncaught page errors occurred in the passing cases. These results cover one browser engine only; see section 3.

## 2. Test Cases

| ID | Area | Test case | Result |
|---|---|---|---|
| TC-01 | Add | Add a task with Enter | Pass |
| TC-02 | Add | Add a task with the Add Task button | Pass |
| TC-03 | Add | Blank input is rejected with a message | Pass |
| TC-04 | Add | Typing is limited to 200 characters | Pass |
| TC-05 | Add | HTML in a task shows as plain text | Pass |
| TC-06 | Add | Adding while on Completed switches to All | Pass |
| TC-07 | Complete | Checkbox completes and reopens a task | Pass |
| TC-08 | Edit | Enter saves an edit | Pass |
| TC-09 | Edit | Escape cancels an edit | Pass |
| TC-10 | Edit | Blank edit is rejected | Pass |
| TC-11 | Delete | Delete then Undo restores the original position | Pass |
| TC-12 | Delete | Clear completed removes only completed tasks, with Undo | Pass |
| TC-13 | Delete | Undo bar closes after about 8 seconds | Pass |
| TC-14 | Filter | All, Pending and Completed show the right tasks | Pass |
| TC-15 | Display | Count uses "1 task" and each filter has an empty message | Pass |
| TC-16 | Storage | Tasks remain after reload | Pass |
| TC-17 | Storage | Tasks in the old saved format load | Pass |
| TC-18 | Storage | Unreadable data is backed up and the app still works | Pass |
| TC-19 | Storage | A failed save shows a warning | Pass |
| TC-20 | Storage | A second tab updates automatically | Pass |
| TC-21 | Accessibility | Focus stays on the checkbox after toggling with Space | Pass |
| TC-22 | Layout | No sideways scrolling at 320 px wide with a long task | Pass |

The first run reported one failure in the failed-save test. The cause was an error in the test script, which was corrected before all cases were run again.

## 3. Not Tested

- Firefox and Safari (WebKit): they could not be installed in the test environment
- Edge and Chrome as branded browsers
- Real phones and tablets (only a narrow window was simulated)
- Screen readers
- Colour contrast, using a measuring tool
- Speed with very large task lists

## 4. Suggested Manual Checks Before Release

| Check | Expected result | Result |
|---|---|---|
| Open in Firefox and Safari; add, edit and delete a task | Works as in Chromium | |
| Use the app on a phone | Buttons are easy to tap and nothing is cut off | |
| Use only the keyboard (Tab, Space, Enter, Escape) | Every action is reachable and focus is visible | |
| Use a screen reader | Fields, buttons and messages are announced | |
| Switch the system to dark theme | Text stays readable | |