# 30-Day Interview Learning Guide

**Who this is for:** You — preparing for JavaScript / React / React Native interviews before you start applying.  
**Time:** 1–2 hours/day (aim for 2 hrs when possible)  
**Total:** ~30–60 focused hours  
**Source of truth:** This file. Companion checklists: `DAILY_TODO_DAYS_1-10.md`, `DAILY_TODO_DAYS_11-30.md`, `CODING_PROBLEM_LOG.md`

---

## How to use this guide every day

1. Open **today’s day section** below (or the matching Daily Todo file).
2. Do the steps in order: **Learn → Exercise → Deliverable**.
3. Run the **Daily coaching loop** (below) with Cursor — same pattern as Day 1.
4. Check the **Done when** box before stopping.
5. Log problems in `CODING_PROBLEM_LOG.md`.
6. Mark the day complete in `DAILY_CHECKLIST.md` and the Daily Todo progress tracker.

### Daily coaching loop (do this every day)

This is how Day 1 worked well — repeat it for Days 2–30:

| Step | You | Ask Cursor |
|------|-----|------------|
| 1. Learn + code | Read listed files; write `Programs/dayN-….js` with examples | Optional: “Starting Day N — focus?” |
| 2. Review | Save the file | “Review `Programs/dayN-….js` — examine my understanding” |
| 3. Drill | — | “Give me 5 what-will-this-output (or coding) questions for Day N” |
| 4. Answer | Predictions in **same-line comments** | “Validate my answers” |
| 5. Fix | Update from feedback (scope bugs, halt-the-file errors, etc.) | Re-review until clear |
| 6. Close | Fill `CODING_PROBLEM_LOG.md` (date, time, notes, patterns) + tick todos | “Validate logs” / “What do I need to close today?” |
| 7. Next day | 5 min brush-up from handwritten/cheat-sheet notes | Then start the next day |

**Coaching rules:** correct misconceptions (don’t rubber-stamp); comment out intentional throw lines so the rest of the file can run; day is closed only when log + checklist are validated.

### Daily time box (2 hours recommended)

| Block | Minutes | What you do |
|-------|---------|-------------|
| Review | 10 | Yesterday’s cheat sheet / weak notes |
| Learn | 30–40 | Read only the listed files |
| Exercise | 40–60 | Write code; coaching review + drills |
| Close out | 10–15 | Notes, problem log, validate with Cursor, preview tomorrow |

### Rules that keep you on track

- **Code every day.** Reading alone does not count as done.
- **One topic deep > five topics skimmed.**
- **If stuck > 20 min:** write the question, use a second file from “Learn from”, then move on and revisit on review day.
- **Missed a day?** Do not skip ahead. Compress review days if needed; keep weak-area days (Event Loop, Promises, `this`).
- **Your known weak areas:** Event Loop (Day 10), Promises (Days 8–9). Treat those as non-negotiable.
- **Old practice files** live in `Programs/archive/` — reference anytime; new daily work stays in `Programs/dayN-….js`.

### Role focus (from your resume)

You are targeting **Senior React Native / JS** roles. This guide prioritizes:

1. Core JavaScript (interview gate)
2. React + Hooks + state
3. React Native take-home patterns
4. Algorithms (Easy → light Medium)
5. Resume, behavioral stories, and a full mock before applying

---

## 30-day map at a glance

| Week | Days | Theme | Outcome |
|------|------|--------|---------|
| 1 | 1–7 | JS fundamentals | Explain & code: scope, `this`, bind, closures, prototypes |
| 2 | 8–14 | Advanced JS | Promises, async/await, **event loop**, ES6, arrays, copy |
| 3 | 15–21 | React / RN / patterns | Hooks, Redux, debounce/throttle, currying, events |
| 4 | 22–30 | Algorithms + take-home + apply | Problems, RN take-home, system design, resume, mock → apply |

---

# WEEK 1 — JavaScript Fundamentals (Days 1–7)

## Day 1 — Variables, Scope & Hoisting (60–90 min)

**Goal:** Explain `var` / `let` / `const`, TDZ, and hoisting with examples.

### Learn from
- `Handbooks/Progress.md` — Let/Const/Var & TDZ (approx. lines 19–48)
- `Handbooks/InterviewQuestions.md` — search: hoisting / let const var
- `Handbooks/Todo/33-js-concepts1-4.md` — Scope section

### Exercises
- [x] Create `Programs/day1-variables.js`
- [x] Write 3 demos: `var` vs `let` vs `const` (scope + reassignment)
- [x] Write 2 TDZ examples that throw `ReferenceError`
- [x] Solve 5 “what does this output?” snippets (write answer before running)

### Deliverable
- One cheat sheet (5–10 lines): scope, hoisting, TDZ differences

### Done when
- [x] You can explain TDZ without looking it up
- [x] `CODING_PROBLEM_LOG.md` Day 1 filled

---

## Day 2 — Functions & Arrow Functions (60–90 min)

**Goal:** Know function types and when *not* to use arrow functions.

### Learn from
- `Handbooks/Progress.md` — Function types & arrow functions (approx. lines 415–672)
- `Programs/functionCurrying.js`
- `Programs/higherOrderFunction.js`
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/Javascript/arrow-function/` (if present)

### Exercises
- [ ] Create `Programs/day2-functions.js`
- [ ] Write: named, anonymous, arrow, IIFE
- [ ] Implement `once(fn)` so the function runs only once
- [ ] Convert 2 regular functions ↔ arrow; note where conversion breaks (`this`, constructor)

### Deliverable
- Note: “Never use arrow functions when…” (3 bullets)

### Done when
- [ ] `once()` works and you can explain it
- [ ] Problem log updated

---

## Day 3 — `this` Keyword (60–90 min)

**Goal:** Predict `this` in 6 contexts.

### Learn from
- `Handbooks/Progress.md` — `this` (approx. lines 683–858)
- `Handbooks/snippets/index.js` — `this` examples
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/Javascript/this-keyword/` (if present)

### Exercises
- [ ] Create `Programs/day3-this.js`
- [ ] One example each: global, object method, constructor, arrow, event listener, explicit bind
- [ ] Write 5 prediction problems; answer before running

### Deliverable
- Cheat sheet table: Context → What `this` is

### Done when
- [ ] You score ≥4/5 on your own prediction problems
- [ ] Problem log updated

---

## Day 4 — call, apply, bind (60–90 min)

**Goal:** Use and polyfill `call` / `apply` / `bind`.

### Learn from
- `Handbooks/Progress.md` — call/apply/bind (approx. lines 802–987)
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/Javascript/call-apply-bind/` (if present)

### Exercises
- [ ] Create `Programs/day4-call-apply-bind.js`
- [ ] Implement `Function.prototype.myCall`
- [ ] Implement `Function.prototype.myApply`
- [ ] Implement `Function.prototype.myBind` (priority)
- [ ] Borrow a method with `call`; find max in array with `apply`

### Deliverable
- Working `myBind` you can rewrite from memory tomorrow

### Done when
- [ ] All three polyfills tested
- [ ] Problem log updated

---

## Day 5 — Closures (60–90 min)

**Goal:** Define closures and use them for privacy, `once`, and `memoize`.

### Learn from
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/Javascript/js-basics/Closure/`
- `Programs/onceCalled.js`
- `Handbooks/snippets/index.js` — IIFE / closure snippets

### Exercises
- [ ] Create `Programs/day5-closures.js`
- [ ] Implement `once(fn)` and `memoize(fn)`
- [ ] Fix classic `setTimeout` + `var` loop (print 0..4)
- [ ] Create private counter with closure (module pattern)

### Deliverable
- One-sentence definition of closure in your own words

### Done when
- [ ] Loop problem fixed two ways (`let` + IIFE/closure)
- [ ] Problem log updated

---

## Day 6 — Prototypes & Inheritance (60–90 min)

**Goal:** Explain prototype chain and class vs prototype syntax.

### Learn from
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/Javascript/OOP-Prototypal-Inheritence/`
- `Handbooks/snippets/index.js` — prototype examples

### Exercises
- [ ] Create `Programs/day6-prototypes.js`
- [ ] Build parent/child with prototypal inheritance
- [ ] Rewrite same example with `class` / `extends`
- [ ] Add one custom method on `Array.prototype` (and note why that’s risky in prod)

### Deliverable
- Diagram (text OK): object → prototype → Object.prototype → null

### Done when
- [ ] You can explain `__proto__` vs `prototype`
- [ ] Problem log updated

---

## Day 7 — Week 1 Review (90–120 min)

**Goal:** Prove Week 1 from memory.

### Learn from
- `Handbooks/Progress.md` — skim Week 1 topics
- `Handbooks/InProgress/JSOutputQue1-2.md` — output questions
- Your Day 1–6 cheat sheets

### Exercises (no peeking at yesterday’s solutions first)
- [ ] Re-implement: `once`, `memoize`, `myCall`, `myApply`, `myBind`
- [ ] Solve 5 closure problems + 5 `this` problems
- [ ] Solve 5 questions from `JSOutputQue1-2.md`

### Deliverable
- Week 1 summary: Strong / OK / Weak list

### Done when
- [ ] Weak list has ≤3 items (or scheduled revisits)
- [ ] Problem log Day 7 done

---

# WEEK 2 — Advanced JavaScript (Days 8–14)

## Day 8 — Promises (60–90 min)

**Goal:** States, chaining, `all` / `race`, basic error handling. *(Your TODO topic.)*

### Learn from
- `Handbooks/Progress.md` — Promises (approx. lines 161–221)
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/Promise-Async-Await-Sequential-Execution/Promise-async-await-master-notes/`

### Exercises
- [ ] Create `Programs/day8-promises.js`
- [ ] Build a Promise that resolves and one that rejects
- [ ] Chain `.then` / `.catch`
- [ ] Use `Promise.all` (3 fake APIs) and `Promise.race` (timeout pattern)
- [ ] Optional: sketch a minimal Promise polyfill

### Deliverable
- Table: pending / fulfilled / rejected + when each method runs

### Done when
- [ ] You can explain why `Promise.all` fails-fast
- [ ] Problem log updated

---

## Day 9 — Async/Await (60–90 min)

**Goal:** Rewrite async flows with `async`/`await` and `try/catch`.

### Learn from
- `Handbooks/Progress.md` — Async/Await (approx. lines 198–221)
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/Promise-Async-Await-Sequential-Execution/async-await-master-notes/`

### Exercises
- [ ] Create `Programs/day9-async-await.js`
- [ ] Convert one callback → Promise → async/await
- [ ] Sequential fetches vs parallel (`Promise.all` + await)
- [ ] Error handling with `try/catch`

### Deliverable
- Note: when you prefer async/await vs raw Promises

### Done when
- [ ] Parallel vs sequential examples both work
- [ ] Problem log updated

---

## Day 10 — Event Loop (60–90 min) ⚠️ PRIORITY

**Goal:** Predict microtask vs macrotask order. *(Marked TODO in Progress.md.)*

### Learn from
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/Event-Loop-Asynchronous-setTimeout/`
- `Handbooks/snippets/index.js` — `setTimeout` examples
- Update notes into `Handbooks/Progress.md` when done

### Exercises
- [ ] Create `Programs/day10-event-loop.js`
- [ ] Predict then run:
  ```js
  console.log("1");
  setTimeout(() => console.log("2"), 0);
  Promise.resolve().then(() => console.log("3"));
  console.log("4");
  ```
- [ ] Write and solve **10** mixed output questions (Promise, `setTimeout`, async/await)
- [ ] Label each task microtask vs macrotask

### Deliverable
- One diagram: Call stack → Web APIs → Task queue / Microtask queue

### Done when
- [ ] ≥8/10 predictions correct
- [ ] Cross Event Loop off the TODO in `Progress.md`
- [ ] Problem log updated

---

## Day 11 — ES6+ Features (60–90 min)

**Goal:** Destructuring, spread/rest, defaults, template literals — fluent use.

### Learn from
- `Handbooks/Progress.md` — Spread/Rest (approx. lines 49–88)
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/Collection-of-Popular-Problems-with-Solutions/ES6/`

### Exercises
- [ ] Create `Programs/day11-es6.js`
- [ ] Array + object destructuring (nested, rename, defaults)
- [ ] Spread merge for arrays/objects; rest in function params
- [ ] Default params + template literals

### Deliverable
- Mini cheatsheet: spread vs rest (1 example each)

### Done when
- [ ] Nested destructuring written without docs
- [ ] Problem log updated

---

## Day 12 — Array Methods & Functional Programming (60–90 min)

**Goal:** Polyfill `map` / `filter` / `reduce` and chain them.

### Learn from
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/Javascript/ES6-Array-Helper-Methods/`
- `Programs/forEachVSmap.js`
- `Programs/flattenArr.js`
- `Handbooks/Progress.md` — Higher-order functions section

### Exercises
- [ ] Create `Programs/day12-array-methods.js`
- [ ] Polyfill: `myMap`, `myFilter`, `myReduce`, `myForEach`
- [ ] Flatten nested array with `reduce`
- [ ] Group objects by a key using `reduce`
- [ ] Chain: filter → map → reduce on one dataset

### Deliverable
- Working polyfills + 1 real transformation pipeline

### Done when
- [ ] Polyfills match native results on 2 test arrays
- [ ] Problem log updated

---

## Day 13 — Deep Copy, Shallow Copy & Objects (60–90 min)

**Goal:** Choose the right copy method and implement a deep clone.

### Learn from
- `Handbooks/Progress.md` — Copy types (approx. lines 99–159)
- `Programs/deepShallow.js`
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/Collection-of-Popular-Problems-with-Solutions/Dealing-with-Objects-in-JS/`

### Exercises
- [ ] Create `Programs/day13-copy.js`
- [ ] Shallow: spread + `Object.assign` (show nested mutation bug)
- [ ] Deep: `JSON` method vs `structuredClone` — compare limitations
- [ ] Implement recursive `deepClone` for plain objects/arrays

### Deliverable
- Decision table: when to use each copy method

### Done when
- [ ] You can explain why JSON clone drops functions/`undefined`
- [ ] Problem log updated

---

## Day 14 — Week 2 Review (90–120 min)

**Goal:** Lock async + arrays from memory.

### Learn from
- `Handbooks/InProgress/30secjs1-3.md`
- Week 2 cheat sheets
- Day 10 event-loop notes

### Exercises
- [ ] Re-implement from memory: Promise usage, `map`/`filter`/`reduce`, deepClone
- [ ] 5 event-loop output questions
- [ ] 3 async/await refactor problems

### Deliverable
- Week 2 Strong / OK / Weak list

### Done when
- [ ] Event Loop still ≥80% accuracy
- [ ] Problem log Day 14 done

---

# WEEK 3 — React, React Native & Patterns (Days 15–21)

## Day 15 — React Basics (60–90 min)

**Goal:** Components, props, state, re-renders, keys — interview-ready.

### Learn from
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/React/props-Absolute-Basics.md`
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/React/state-Absolute-Basics.md`
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/React/Element-vs-Component-in-React.md`
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/React/Virtual-DOM-and-Reconciliation-Algorithm.md`
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/React/keys-for-li-elements-why-its-needed.md`
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/React/Possible-Small-Exercises-to-be-completed-on-site.md`

### Exercises
- [ ] Mentally (or in a sandbox) build: list + detail with props/state
- [ ] Explain Virtual DOM + why keys matter (out loud, 2 min)
- [ ] Answer: controlled vs uncontrolled — read `controlled-unContolled-Component.md`

### Deliverable
- Talk track (5 bullets): How React decides to re-render

### Done when
- [ ] You can teach props vs state in under 2 minutes
- [ ] Problem log updated

---

## Day 16 — React Hooks (60–90 min)

**Goal:** `useState`, `useEffect`, rules of hooks, one custom hook.

### Learn from
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/React/Hooks/useEffect-basics-1.md`
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/React/Hooks/useEffect-replace-componentDidMount-and-Update.md`
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/React/Hooks/useEffect-replace-componentWillUnmount.md`
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/React/Hooks/useEffect-api-call-with-async-inside-useEffect.md`
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/React/Hooks/useReducer-basics-1.md`
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/React/Hooks/convert-ClassBasedForm-to-HooksBasedForm.md`
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/React/refs-in-react/useRef-basics.md`

### Exercises
- [ ] Sketch a form with `useState` (or convert class form from notes)
- [ ] `useEffect` data-fetch pattern with cleanup
- [ ] Write a custom hook idea: e.g. `useDebounce` or `useFetch` (pseudocode OK)
- [ ] List the Rules of Hooks from memory

### Deliverable
- Cheat sheet: useEffect dependency array pitfalls (3 bullets)

### Done when
- [ ] You can explain why async is not the direct `useEffect` callback
- [ ] Problem log updated

---

## Day 17 — React Native + State (Redux) (90–120 min)

**Goal:** Map web React knowledge to RN; refresh Redux for interviews.

### Learn from — React Native take-home brief
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/Collection-of-TakeHome-Exercises/front-end-take-home-exercise-6-React-Native.md`
  - Criteria: list/detail nav, API, search, state, async, structure, optional tests

### Learn from — Redux
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/Redux/` (actions, reducers, store notes)
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/React/immutable-state-store-in-React-Redux/`

### Optional alternate (only if job posts demand it)
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/Angular-Topics-Interview/`

### Exercises
- [ ] Write a 1-page plan for the RN movie-style take-home: screens, state shape, API calls
- [ ] Sketch Redux flow: action → reducer → store → UI (for search results)
- [ ] List RN vs React DOM differences you’ll mention in interviews (navigation, no DOM, lists/`FlatList`, styling)

### Deliverable
- Take-home architecture notes (reuse on Day 26)

### Done when
- [ ] Architecture notes cover all evaluation criteria from exercise 6
- [ ] Problem log updated

---

## Day 18 — Debouncing & Throttling (60–90 min)

**Goal:** Implement both; know when to use which. Fix broken debounce file.

### Learn from
- `Programs/archive/debounce.js` ⚠️ (known incorrect usage — fix it)
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/Collection-of-Popular-Problems-with-Solutions/Imp-TECHNIQUES/`

### Exercises
- [ ] Create `Programs/day18-debounce-throttle.js`
- [ ] Fix `Programs/archive/debounce.js` so it returns a debounced function
- [ ] Implement `throttle(fn, wait)`
- [ ] Write use-case notes: search input → debounce; scroll → throttle

### Deliverable
- Correct `debounce.js` + new `throttle` implementation

### Done when
- [ ] Debounce no longer invokes the function immediately on wrap
- [ ] Problem log updated

---

## Day 19 — Currying & Composition (60–90 min)

**Goal:** Curry, partial apply, simple `compose`/`pipe`.

### Learn from
- `Programs/functionCurrying.js`
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/Javascript/curried-function.md` (if present)
- Day 2 / Day 5 notes (HOF + closures)

### Exercises
- [ ] Create `Programs/day19-curry.js`
- [ ] Implement `sum(a)(b)(c)`
- [ ] Implement generic `curry(fn)`
- [ ] Implement `pipe` or `compose` with 2–3 small functions

### Deliverable
- One real example: e.g. `discount(rate)(price)` style API

### Done when
- [ ] Generic curry works for a 3-arg function
- [ ] Problem log updated

---

## Day 20 — Event Bubbling, Capturing & Delegation (60–90 min)

**Goal:** Explain phases + when delegation wins (lists, RN event notes secondary).

### Learn from
- `Handbooks/Progress.md` — Event bubbling/capturing (approx. lines 228–347)
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/Javascript/event-delegation-propagation-bubbling.md`

### Exercises
- [ ] Create `Programs/day20-events.js` (or HTML demo if easier)
- [ ] Demo bubble vs capture
- [ ] Demo `stopPropagation`
- [ ] Write event-delegation handler for dynamic list items

### Deliverable
- 4-bullet comparison: bubbling vs capturing vs delegation

### Done when
- [ ] You can explain delegation performance benefit
- [ ] Problem log updated

---

## Day 21 — Week 3 Review + Mini On-site Warmup (90–120 min)

**Goal:** Framework fluency + short build practice.

### Learn from
- Week 3 notes
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/React/Possible-Small-Exercises-to-be-completed-on-site.md`
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/React/Explain-whats-wrong-with-this-React-code.md`

### Exercises
- [ ] Re-explain out loud: hooks rules, Redux flow, debounce vs throttle (5 min each)
- [ ] Pick one small on-site idea (todo / search list) and outline components + state in 20 min
- [ ] Fix 2 “what’s wrong with this React code” mental bugs from notes

### Deliverable
- Week 3 Strong / OK / Weak + on-site outline saved

### Done when
- [ ] On-site outline exists for Day 26 reuse
- [ ] Problem log Day 21 done

---

# WEEK 4 — Algorithms, Take-Home, Apply Prep (Days 22–30)

## Day 22 — Array Algorithms (90–120 min)

**Goal:** Common array patterns + complexity talk.

### Learn from
- `Programs/removeDuplicates.js`, `Programs/flattenArr.js`, `Programs/arrIntersection.js`
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/Collection-of-Popular-Problems-with-Solutions/Array-Problems/`
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/Fundamental-Algorithms-JS/` (arrays / related)

### Exercises (time yourself ~15–25 min each)
- [ ] Two Sum
- [ ] Remove duplicates
- [ ] Merge two sorted arrays
- [ ] Rotate array by K
- [ ] Max subarray (Kadane) *or* move zeros to end
- [ ] Note Big-O for each

### Deliverable
- 5+ solutions in `Programs/` or a `Programs/day22-arrays.js` file

### Done when
- [ ] At least 5 solved with complexity notes in problem log

---

## Day 23 — String Algorithms (90–120 min)

**Goal:** Classic string interview set.

### Learn from
- `Programs/isPalindrome.js`, `Programs/stringReverse.js`, `Programs/longestWord.js`, `Programs/anagram.js`, `Programs/commonPrefix.js`
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/Collection-of-Popular-Problems-with-Solutions/String/`

### Exercises
- [ ] Reverse string (2 ways)
- [ ] Palindrome
- [ ] Anagram
- [ ] Longest common prefix
- [ ] Valid parentheses *or* longest substring without repeat
- [ ] Note patterns: two pointers, hash map, stack

### Deliverable
- Pattern list: which technique for which string problem

### Done when
- [ ] ≥5 string problems logged

---

## Day 24 — Sorting & Searching (90–120 min)

**Goal:** Implement key sorts/search; talk Big-O confidently.

### Learn from
- `Handbooks/InterviewQuestions.md` — Sorting techniques (start of file / ~lines 5–197)
- `Programs/readme.md` — sorting reference
- `Programs/bubbleSort.js`, `Programs/mergeArrSort.js`
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/Fundamental-Algorithms-JS/Sort/`
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/Fundamental-Algorithms-JS/BinarySearch/`

### Exercises
- [ ] Implement from scratch: Merge Sort, Quick Sort, Binary Search
- [ ] Also: Insertion *or* Selection (one is enough)
- [ ] One applied problem: search in rotated sorted array *or* find peak
- [ ] Write complexity table from memory

### Deliverable
- Complexity cheat sheet for sorts you implemented

### Done when
- [ ] Merge + Quick + Binary Search work on sample inputs
- [ ] Problem log updated

---

## Day 25 — Timed LeetCode Easy + Take-Home Kickoff (90–120 min)

**Goal:** Timed problem practice; start take-home in parallel.

### Learn from
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/Challenges-from-Popular-Coding-Practice-sites/Leetcode-Solutions/`
- Take-home index: `Handbooks/Backlog/Awesome-JavaScript-Interviews/Collection-of-TakeHome-Exercises/README.md`
- Primary build: `.../front-end-take-home-exercise-6-React-Native.md`
- Alternate (web): `front-end-take-home-exercise-2.md` or `front-end-take-home-exercise-3.md` if you prefer React web

### Exercises
- [ ] Solve **3** Easy problems timed (20–30 min each); then review solutions
- [ ] Re-read RN take-home criteria; refine Day 17 architecture (folder structure, API layer, navigation)
- [ ] Create project folder: `Programs/takehome-rn/` (or web equivalent) with README of plan

### Deliverable
- 3 timed solutions logged + take-home README outline

### Done when
- [ ] Outline lists screens, state, API, and acceptance criteria checkboxes

---

## Day 26 — Take-Home Build Day (2+ hours if you can)

**Goal:** Produce a working slice of a real take-home (interview signal).

### Learn from / build against
- `Collection-of-TakeHome-Exercises/front-end-take-home-exercise-6-React-Native.md`
- Evaluation criteria checklist in that file
- Extra ideas: `React/Possible-Small-Exercises-to-be-completed-on-site.md`
- External refs in take-home README (optional inspiration only)

### Exercises (ship a vertical slice)
- [ ] Navigation: List → Detail
- [ ] Fetch + render list from API (mock API OK)
- [ ] Search filtering
- [ ] Loading + error states
- [ ] Clean folder structure (components / hooks / services)
- [ ] Optional: one simple test

### Deliverable
- Runnable app *or* clearly documented prototype + README: how to run, tradeoffs, what you’d do next

### Done when
- [ ] At least criteria 1–6 from the RN exercise are attempted
- [ ] README explains decisions in interview language

---

## Day 27 — System Design + Tricky JS (90–120 min)

**Goal:** One design talk + coercion/output traps.

### Learn from — System design
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/system-design/design-url-shortner.md`
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/system-design/Whatsapp-Basic-Features-of-a-chat-app.md`
- Optional: `e-Commerce-site.md`, `Papers-Articles-on-System-Design.md`

### Learn from — Tricky JS
- `Handbooks/Backlog/Awesome-JavaScript-Interviews/Javascript/Tricky-JS-Problems/`
- `Handbooks/Todo/WTF.js.md`
- `Handbooks/snippets/index.js`

### Exercises
- [ ] Outline URL shortener: requirements → API → storage → scale notes (30–40 min)
- [ ] Solve 8–10 tricky output / coercion questions
- [ ] Practice explaining URL shortener out loud (5 min)

### Deliverable
- 1-page URL shortener outline + tricky-JS miss list

### Done when
- [ ] You can walk through the design without the notes for 5 minutes
- [ ] Problem log updated

---

## Day 28 — Resume, Stories & Finish Gaps (90–120 min)

**Goal:** Apply-ready packaging + close handbook gaps.

### Learn from / edit
- `Resume/Nadir Ali.pdf`
- `Resume/readme.md` (intro draft — refine it)
- `Handbooks/InProgress/30secjs1-3.md`
- `Handbooks/InProgress/JSOutputQue1-2.md`
- `Handbooks/Todo/33-js-concepts1-4.md` — skim remaining gaps

### Exercises — Behavioral (STAR)
Write 5 stories (Situation → Task → Action → Result), ~6–8 lines each:
- [ ] Hardest technical bug you fixed
- [ ] Performance improvement (startup, list scroll, re-renders)
- [ ] Disagreement / conflict on a team
- [ ] Mentoring a junior
- [ ] Owned a feature end-to-end (RN preferred)

### Exercises — Resume & intro
- [ ] Update resume bullets with metrics where possible (users, crash rate, delivery time)
- [ ] Rewrite 60–90 sec intro from `Resume/readme.md`
- [ ] Align skills section to target JD keywords (React Native, JS, Redux, APIs)

### Exercises — Content gaps
- [ ] Finish or skim remaining InProgress / Todo items; note leftovers for Day 29

### Deliverable
- Final intro script + 5 STAR stories in `Resume/interview-stories.md` (create this file)
- Resume edits ready to export

### Done when
- [ ] Intro practiced once out loud
- [ ] 5 STAR stories written

---

## Day 29 — Comprehensive Review + Project Talk Tracks (90–120 min)

**Goal:** Interview fluency across the whole guide.

### Learn from
- `Handbooks/Progress.md` — full skim
- `Handbooks/InterviewQuestions.md` — sample questions you might get
- Your Week 1–3 summaries + take-home README
- `Handbooks/Todo/JSQuestions470-3.md` — pick 10 random Qs if time

### Exercises
- [ ] Explain out loud (2–3 min each): closures, event loop, Promises, hooks, Redux, debounce vs throttle
- [ ] Re-solve 2 polyfills from memory: `bind`, `debounce`
- [ ] Write **project talk tracks** (3 bullets each) for 2–3 resume projects: problem, your role, tech, outcome
- [ ] Revisit Weak lists from Weeks 1–3 — drill worst 2 topics

### Deliverable
- One “interview cheat pack”: 1 page fundamentals + 1 page projects/stories

### Done when
- [ ] Weak topics drilled once
- [ ] Project talk tracks written

---

## Day 30 — Full Mock + Apply Gate (90–120 min)

**Goal:** Simulate interview; only start applying if gate passes.

### Learn from / use
- `Interviews/Mock/` — put your mock notes/problems here (file was empty; create your run sheet)
- Your take-home README
- `Resume/interview-stories.md`
- Cheat pack from Day 29

### Mock agenda (do this for real — timer on)
| Segment | Time | What |
|---------|------|------|
| Intro | 5 min | Your 60–90s pitch |
| JS / coding | 30–40 min | 1 Easy algorithm + 1 concept deep-dive (event loop or closures) |
| React / RN | 20 min | Hooks + take-home walkthrough |
| Behavioral | 15 min | 2 STAR stories |
| Retro | 10 min | Score yourself honestly |

### Exercises
- [ ] Run the mock (record audio if possible)
- [ ] Fill mock scorecard (below)
- [ ] Fix the top 2 gaps tonight or schedule Day 31 drill
- [ ] Complete **Apply Gate** checklist

### Apply Gate (start applying only if mostly yes)
- [ ] Can explain closures, `this`, event loop, Promises without notes
- [ ] Can write `bind` polyfill + debounce from memory
- [ ] Solved Easy array/string problems in ~25 min recently
- [ ] Take-home slice exists with README
- [ ] Resume + intro + 5 STAR stories ready
- [ ] Mock completed with notes

### Deliverable
- `Interviews/Mock/day30-scorecard.md` with scores and next actions
- Decision: **Apply** / **3 more drill days** then apply

### Done when
- [ ] Scorecard written
- [ ] Apply decision made consciously (not by vibes alone)

---

# Take-Home Section (reference)

Use during Days 17, 25, 26 (and in interviews when asked “how would you build…”).

### In this repo
| File | Use for |
|------|---------|
| `Collection-of-TakeHome-Exercises/README.md` | Index + external links |
| `front-end-take-home-exercise-6-React-Native.md` | **Primary** — list/detail, API, search, state |
| `front-end-take-home-exercise-1.md` … `14.md` | Extra FE practice |
| `full-stack-junior-web-dev-take-home-exercise-taken-from-real-world.md` | Full-stack flavor |
| `back-end-take-home-exercise-1.md` | Backend-only practice |
| `React/Possible-Small-Exercises-to-be-completed-on-site.md` | Short on-site builds |

### What interviewers usually score
1. UI matches requirements  
2. Navigation / routing  
3. API fetch + parse + render  
4. Search / filters  
5. State management clarity  
6. Async + loading/error handling  
7. Structure / reuse  
8. Optional tests  

### How you should present a take-home
- README: setup, assumptions, tradeoffs, “what I’d do with more time”
- Clean commits or clear file layout
- Be ready to extend live (add a filter, fix a bug, improve list performance)

---

# Master resource map

| Need | Open this |
|------|-----------|
| Daily theory spine | `Handbooks/Progress.md` |
| Big Q&A bank | `Handbooks/InterviewQuestions.md` |
| 33 concepts | `Handbooks/Todo/33-js-concepts1-4.md` |
| Topic deep dives | `Handbooks/Backlog/Awesome-JavaScript-Interviews/` |
| Practice programs | `Programs/` |
| Snippets | `Handbooks/snippets/index.js` |
| Output drills | `Handbooks/InProgress/JSOutputQue1-2.md` |
| Take-homes | `Handbooks/Backlog/.../Collection-of-TakeHome-Exercises/` |
| System design | `Handbooks/Backlog/.../system-design/` |
| Resume / stories | `Resume/` |
| Mock | `Interviews/Mock/` |
| Problem tracking | `CODING_PROBLEM_LOG.md` |
| Simple Day 1–10 steps | `DAILY_TODO_DAYS_1-10.md` |
| Simple Day 11–30 steps | `DAILY_TODO_DAYS_11-30.md` |
| File paths by day | `QUICK_FILE_REFERENCE.md` |

---

# Success metrics

### End of Week 1
- [ ] var/let/const + TDZ clear
- [ ] `this` in 6 contexts
- [ ] Closures explained
- [ ] call/apply/bind (+ bind polyfill)

### End of Week 2
- [ ] Promises + async/await
- [ ] Event loop predictions reliable
- [ ] map/filter/reduce polyfills
- [ ] Deep vs shallow copy

### End of Week 3
- [ ] React + hooks interview answers
- [ ] RN take-home architecture drafted
- [ ] Debounce/throttle + currying
- [ ] Event delegation

### End of Week 4 / Day 30
- [ ] Array/string/sort practice logged
- [ ] Take-home slice + README
- [ ] System design outline (URL shortener)
- [ ] Resume + STAR + mock done
- [ ] Apply Gate mostly checked → start applying

---

# If you fall behind

| Situation | Adjustment |
|-----------|------------|
| Miss 1 day | Do it next day; don’t skip |
| Miss 2+ days | Keep Learn blocks; cut optional exercises; never skip Days 8–10 |
| Topic too hard | Use second file in Learn from; finish Deliverable lite; revisit on review day |
| Topic too easy | Extra problems from Backlog; move leftover time to take-home |
| Job deadline sooner | Compress Week 4 algorithms to 2 days; keep Days 10, 16, 26, 28, 30 |

---

**Start:** Open `DAILY_TODO_DAYS_1-10.md` → Day 1, or stay in this file and begin Day 1 above.  
**After Day 10:** Continue with `DAILY_TODO_DAYS_11-30.md` or keep using this guide day-by-day.

Consistency beats intensity. Code every day. Apply only after Day 30’s gate.
