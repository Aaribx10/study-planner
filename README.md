# study-planner

\# Study Planner



A simple web app I put together for \*\*Hack Club Shipmas\*\* to keep track of schoolwork, deadlines, and study sessions in one place.



\## What It Does



\* \*\*Keeps tasks sorted by deadline:\*\* Add a task, subject, and due date, and the soonest deadlines stay near the top.

\* \*\*Filters by subject:\*\* Narrow down your list when you're only studying for one class.

\* \*\*Shows your progress:\*\* A progress bar and counter update as you finish tasks so you can see how far you've come.

\* \*\*Includes a focus \& break timer:\*\* Flip between a 25-minute focus block and a 5-minute break, with start, pause, and reset buttons.

\* \*\*Supports dark mode:\*\* Switch between light and dark mode whenever your eyes need a break.

\* \*\*Remembers your stuff:\*\* Tasks and your theme preference stick around in `localStorage` even if you refresh the page.



\## How to Use It



1\. Open `index.html` in your browser or launch it with Live Server in VS Code.

2\. Type in a task name, subject, and due date, then hit \*\*Add\*\*.

3\. Pick a class from \*\*Filter by subject\*\* if you only want to see tasks for that subject.

4\. Hit \*\*Done\*\* to cross off finished tasks (and watch the progress bar move), or \*\*Delete\*\* to take something off the list.

5\. Choose \*\*Focus (25:00)\*\* or \*\*5-Min Break (05:00)\*\* on the timer and use \*\*Start\*\*, \*\*Pause\*\*, and \*\*Reset\*\*.

6\. Click \*\*Dark Mode\*\* (or \*\*Light Mode\*\*) at the top to flip the theme.



\## What I Learned



\* Putting together clean HTML and styling it with CSS variables so switching themes is easy.

\* Working with arrays, objects, sorting, and filtering in plain JavaScript—and keeping everything saved in `localStorage`.

\* Using `Date.now()` and `setInterval` so the countdown timer stays reliable across pauses and mode switches.

\* Tracking down small bugs and wiring up buttons cleanly as new features got added.

