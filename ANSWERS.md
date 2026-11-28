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

Bug 1: What goes wrong: The page goes blank because React throws a "too many re-renders" error in the Console.
Where the bug is: In PlayerCard on the onClick handler (onClick={giveBonus()}), which calls giveBonus() immediately during render instead of passing the function reference.
How to fix it: Pass the function reference without parentheses (onClick={giveBonus}) so it only runs when the button is clicked.

Bug 2:What goes wrong: Typing in the player name input causes the input box to lose focus after each keystroke.
Where the bug is: NameField is declared inside PlayerCard (and flagged by npm run lint), so a brand-new component type is created on every render and React unmounts and recreates the <input> instead of keeping focus.
How to fix it: Move function NameField above export default function PlayerCard and pass name and setName as props.

Bug 3:What goes wrong: Clicking the bonus button increases xp by only 1 instead of 5 even though the loop runs 5 times.
Where the bug is: Inside giveBonus in src/bughunt/PlayerCard.jsx, calling setXp(xp + 1) in a loop reads the stale xp snapshot from the current render on every iteration, so each call queues setXp(staleXp + 1) and overwrites the same value.
How to fix it: Use an updater function setXp((x) => x + 1) inside the loop so each update receives the latest queued state value.
Code check in src/bughunt/PlayerCard.jsx

Bug 4:What goes wrong: Earned badges appear late or don't trigger a timely re-render because the array is mutated in place rather than replaced.
Where the bug is: Inside earnBadge in src/bughunt/PlayerCard.jsx, calling badges.push(...) mutates the existing badges array reference instead of creating a new array, so Object.is / === sees the same array reference and React does not treat the state as changed.
How to fix it: Create a new array using the spread operator (setBadges([...badges, 'Starter'])) instead of mutating badges with .push().

Bug 5:What goes wrong: A stray 0 renders on the screen before any badges are earned.
Where the bug is: In PlayerCard's JSX in src/bughunt/PlayerCard.jsx, using {badges.length && ...} when badges.length is 0 evaluates 0 && ... to 0 (since 0 is falsy in JavaScript, and React renders the number 0 into the DOM).
How to fix it: Use an explicit boolean comparison on the left side of &&, such as {badges.length > 0 && ...}.

## Part D · Challenges