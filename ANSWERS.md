# React Quiz Arena: Answers

Name: Tyron Miguel A . Caligner
GitHub username: TyNeKi

## Part B · Predict, then run
Write each answer BEFORE you run the code. Do not change an answer after you run it:
a wrong prediction with a correct explanation of what really happened still earns 1 point.

P1: B, because React StrictMode runs useEffect twice on mount in development to verify cleanup logic. Actually: Two requests for questions.json appeared in the Network tab.
P2: B, because fetch('/question.json') gets a 404 response (!res.ok), throws an error, and the catch block sets status to 'error'.
P3: C, because quizReducer throws an Error on unknown action types, crashing the React render tree and turning the screen blank.
P4: A, because "A string of HTML" is index 0 while index 1 is right, so points stay 0 / 120, index 0 turns red, index 1 turns green, and the other two options fade.
P5: B, because the Next button only renders after answer is set in state, so nextRef.current is still null right after dispatch inside the option click handler.
P6: B, because when status becomes finished, App stops rendering Timer and React runs useEffect's cleanup function, calling clearInterval(id).
P7: B, because StrictMode mounts, cleans up, and re-mounts effects in dev, and without clearInterval in cleanup, old intervals keep running so 2 seconds drop per real second after refresh and Start.
P8: B, because each call to useLocalStorage creates its own separate useState hook instance inside that component rather than sharing state automatically.
P9: B, because typing in the name input updates state in FinishScreen, causing re-renders (including StrictMode double-renders) that re-run the top-level sort and log "sorting" multiple times.
P10: B, because moving Header outside SettingsContext means useContext(SettingsContext) reads the default value (null) instead of the provider object, so destructuring { difficulty } throws a TypeError and blanks the page.

## Part C · Bug hunt
For each bug: what you saw, why it happened, and how you fixed it.

Bug 1:
Bug 2:
Bug 3:
Bug 4:
Bug 5: