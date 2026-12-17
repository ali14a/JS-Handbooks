# Daily Todo: Days 11–30

Simple step-by-step companion to `30_DAY_PREPARATION_STRATEGY.md`.  
For Days 1–10 use `DAILY_TODO_DAYS_1-10.md`.

**Each day:** Learn → Code → Log. Check boxes as you go.

### Coaching loop (every day — same as Day 1)
1. Learn + Code → save `Programs/dayN-….js` (or take-home work)
2. Ask Cursor: **review my understanding**
3. Ask for **5 drills** (output Qs or coding) → answer in comments
4. Ask: **validate my answers** → fix gaps
5. Fill `CODING_PROBLEM_LOG.md` → **validate logs** / **what to close today**
6. Tomorrow: 5 min brush-up, then next day

---

## DAY 11: ES6+ Features

### Time: 60–90 min

### Step 1: Read (30 min)
- [ ] `Handbooks/Progress.md` — Spread/Rest (~lines 49–88)
- [ ] Skim `Handbooks/Backlog/Awesome-JavaScript-Interviews/Collection-of-Popular-Problems-with-Solutions/ES6/`

### Step 2: Code (40 min)
- [ ] Create `Programs/day11-es6.js`
- [ ] Array + object destructuring (nested, rename, defaults)
- [ ] Spread merge + rest params
- [ ] Default params + template literals

### Step 3: Log (10 min)
- [ ] Update `CODING_PROBLEM_LOG.md`
- [ ] Note: spread vs rest (1 example each)

**Day 11 complete**

---

## DAY 12: Array Methods & FP

### Time: 60–90 min

### Step 1: Read (30 min)
- [ ] `Handbooks/Backlog/Awesome-JavaScript-Interviews/Javascript/ES6-Array-Helper-Methods/`
- [ ] `Programs/forEachVSmap.js`, `Programs/flattenArr.js`

### Step 2: Code (50 min)
- [ ] Create `Programs/day12-array-methods.js`
- [ ] Polyfill `myMap`, `myFilter`, `myReduce`
- [ ] Flatten with reduce; group-by with reduce
- [ ] One filter → map → reduce chain

### Step 3: Log (10 min)
- [ ] Update problem log

**Day 12 complete**

---

## DAY 13: Deep / Shallow Copy

### Time: 60–90 min

### Step 1: Read (30 min)
- [ ] `Handbooks/Progress.md` (~lines 99–159)
- [ ] `Programs/deepShallow.js`
- [ ] Skim Objects folder under Collection-of-Popular-Problems

### Step 2: Code (40 min)
- [ ] Create `Programs/day13-copy.js`
- [ ] Show nested mutation bug with shallow copy
- [ ] Compare JSON clone vs `structuredClone`
- [ ] Implement recursive `deepClone`

### Step 3: Log (10 min)
- [ ] Decision table: which copy when

**Day 13 complete**

---

## DAY 14: Week 2 Review

### Time: 90–120 min

### Step 1: Review (30 min)
- [ ] `Handbooks/InProgress/30secjs1-3.md`
- [ ] Re-read Day 10 event-loop notes

### Step 2: Code from memory (60 min)
- [ ] Re-do map/filter/reduce polyfills
- [ ] Re-do deepClone
- [ ] 5 event-loop output questions
- [ ] 3 async/await refactors

### Step 3: Summary (20 min)
- [ ] Week 2 Strong / OK / Weak list
- [ ] Update problem log

**Week 2 done**

---

## DAY 15: React Basics

### Time: 60–90 min

### Step 1: Read (40 min)
- [ ] `React/props-Absolute-Basics.md`
- [ ] `React/state-Absolute-Basics.md`
- [ ] `React/Virtual-DOM-and-Reconciliation-Algorithm.md`
- [ ] `React/keys-for-li-elements-why-its-needed.md`
- [ ] `React/controlled-unContolled-Component.md`

Path prefix: `Handbooks/Backlog/Awesome-JavaScript-Interviews/`

### Step 2: Practice (30 min)
- [ ] Outline a list + detail UI (components, props, state)
- [ ] Explain Virtual DOM + keys out loud (2 min)
- [ ] Skim `React/Possible-Small-Exercises-to-be-completed-on-site.md`

### Step 3: Log (10 min)
- [ ] 5-bullet talk track: how React re-renders

**Day 15 complete**

---

## DAY 16: React Hooks

### Time: 60–90 min

### Step 1: Read (40 min)
- [ ] `React/Hooks/useEffect-basics-1.md`
- [ ] `React/Hooks/useEffect-replace-componentDidMount-and-Update.md`
- [ ] `React/Hooks/useEffect-api-call-with-async-inside-useEffect.md`
- [ ] `React/Hooks/useReducer-basics-1.md`
- [ ] `React/refs-in-react/useRef-basics.md`

### Step 2: Practice (40 min)
- [ ] Sketch form with `useState`
- [ ] Fetch-in-`useEffect` + cleanup pattern
- [ ] Custom hook sketch: `useDebounce` or `useFetch`
- [ ] List Rules of Hooks from memory

### Step 3: Log (10 min)
- [ ] Dependency-array pitfalls (3 bullets)

**Day 16 complete**

---

## DAY 17: React Native + Redux

### Time: 90–120 min

### Step 1: Read (40 min)
- [ ] `Collection-of-TakeHome-Exercises/front-end-take-home-exercise-6-React-Native.md`
- [ ] Skim `Redux/` folder
- [ ] Skim `React/immutable-state-store-in-React-Redux/`

### Step 2: Plan (50 min)
- [ ] Architecture notes for RN take-home: screens, state, API, search
- [ ] Redux flow sketch for search results
- [ ] List RN vs React web differences (5 bullets)

### Step 3: Log (10 min)
- [ ] Save architecture notes (reuse Day 26)

**Day 17 complete**

---

## DAY 18: Debounce & Throttle

### Time: 60–90 min

### Step 1: Read (20 min)
- [ ] `Programs/archive/debounce.js` (broken — study it)
- [ ] `Collection-of-Popular-Problems-with-Solutions/Imp-TECHNIQUES/`

### Step 2: Code (50 min)
- [ ] Fix `Programs/archive/debounce.js`
- [ ] Create `Programs/day18-debounce-throttle.js` with `throttle`
- [ ] Note: search → debounce; scroll → throttle

### Step 3: Log (10 min)
- [ ] Update problem log

**Day 18 complete**

---

## DAY 19: Currying & Composition

### Time: 60–90 min

### Step 1: Read (20 min)
- [ ] `Programs/functionCurrying.js`
- [ ] `Javascript/curried-function.md` if present

### Step 2: Code (50 min)
- [ ] Create `Programs/day19-curry.js`
- [ ] `sum(a)(b)(c)`
- [ ] Generic `curry(fn)`
- [ ] `pipe` or `compose`

### Step 3: Log (10 min)
- [ ] Update problem log

**Day 19 complete**

---

## DAY 20: Events (Bubble / Capture / Delegation)

### Time: 60–90 min

### Step 1: Read (30 min)
- [ ] `Handbooks/Progress.md` (~lines 228–347)
- [ ] `Javascript/event-delegation-propagation-bubbling.md`

### Step 2: Code (40 min)
- [ ] Create `Programs/day20-events.js` (or small HTML demo)
- [ ] Bubble vs capture demo
- [ ] `stopPropagation` demo
- [ ] Event delegation for a list

### Step 3: Log (10 min)
- [ ] 4-bullet comparison notes

**Day 20 complete**

---

## DAY 21: Week 3 Review

### Time: 90–120 min

### Step 1: Review (30 min)
- [ ] Re-read Week 3 cheat sheets
- [ ] `React/Explain-whats-wrong-with-this-React-code.md`

### Step 2: Practice (50 min)
- [ ] Out loud: hooks, Redux, debounce vs throttle
- [ ] 20-min on-site outline (todo or search list)
- [ ] Fix 2 “what’s wrong” React examples mentally

### Step 3: Summary (20 min)
- [ ] Week 3 Strong / OK / Weak
- [ ] Save on-site outline for Day 26

**Week 3 done**

---

## DAY 22: Array Algorithms

### Time: 90–120 min

### Step 1: Read (20 min)
- [ ] Review `Programs/removeDuplicates.js`, `flattenArr.js`, `arrIntersection.js`
- [ ] Skim `Collection-of-Popular-Problems-with-Solutions/Array-Problems/`

### Step 2: Code (70+ min) — time each ~15–25 min
- [ ] Two Sum
- [ ] Remove duplicates
- [ ] Merge sorted arrays
- [ ] Rotate by K
- [ ] Kadane **or** move zeros
- [ ] Write Big-O for each

### Step 3: Log (10 min)
- [ ] Log all in `CODING_PROBLEM_LOG.md`

**Day 22 complete**

---

## DAY 23: String Algorithms

### Time: 90–120 min

### Step 1: Read (20 min)
- [ ] `Programs/isPalindrome.js`, `stringReverse.js`, `anagram.js`, `commonPrefix.js`
- [ ] Skim String problems folder

### Step 2: Code (70 min)
- [ ] Reverse (2 ways), palindrome, anagram
- [ ] Longest common prefix
- [ ] Valid parentheses **or** longest unique substring
- [ ] Note patterns used

### Step 3: Log (10 min)
- [ ] Pattern list saved

**Day 23 complete**

---

## DAY 24: Sorting & Searching

### Time: 90–120 min

### Step 1: Read (30 min)
- [ ] `Handbooks/InterviewQuestions.md` — sorting section
- [ ] `Programs/readme.md`, `bubbleSort.js`
- [ ] Skim `Fundamental-Algorithms-JS/Sort/` + `BinarySearch/`

### Step 2: Code (60 min)
- [ ] Merge Sort
- [ ] Quick Sort
- [ ] Binary Search
- [ ] One applied search problem
- [ ] Complexity table from memory

### Step 3: Log (10 min)
- [ ] Update problem log

**Day 24 complete**

---

## DAY 25: Timed Easy + Take-Home Kickoff

### Time: 90–120 min

### Step 1: Timed coding (60–75 min)
- [ ] 3 Easy problems from `Leetcode-Solutions/` (20–30 min each)
- [ ] Review solutions after

### Step 2: Take-home kickoff (30–40 min)
- [ ] Re-read `front-end-take-home-exercise-6-React-Native.md`
- [ ] Create `Programs/takehome-rn/README.md` with plan (screens, state, API, criteria checkboxes)

### Step 3: Log (10 min)
- [ ] Update problem log

**Day 25 complete**

---

## DAY 26: Take-Home Build Day

### Time: 2+ hours if possible

### Build against RN exercise criteria
- [ ] List → Detail navigation
- [ ] Fetch + render list (mock API OK)
- [ ] Search
- [ ] Loading + error states
- [ ] Clean folders: components / hooks / services
- [ ] README: run steps, tradeoffs, next steps
- [ ] Optional: one test

**Ship a vertical slice — not perfection**

**Day 26 complete**

---

## DAY 27: System Design + Tricky JS

### Time: 90–120 min

### Step 1: System design (40 min)
- [ ] Read `system-design/design-url-shortner.md`
- [ ] Optional: WhatsApp / e-commerce notes
- [ ] Write 1-page outline; explain out loud 5 min

### Step 2: Tricky JS (40 min)
- [ ] `Javascript/Tricky-JS-Problems/` + `Handbooks/Todo/WTF.js.md`
- [ ] Solve 8–10 output/coercion questions

### Step 3: Log (10 min)
- [ ] Miss list + design outline saved

**Day 27 complete**

---

## DAY 28: Resume, STAR Stories, Gaps

### Time: 90–120 min

### Step 1: Stories (40 min)
- [ ] Create `Resume/interview-stories.md`
- [ ] Write 5 STAR stories: bug, performance, conflict, mentoring, end-to-end feature

### Step 2: Resume + intro (30 min)
- [ ] Edit `Resume/Nadir Ali.pdf` content / draft bullets with metrics
- [ ] Polish 60–90s intro from `Resume/readme.md`
- [ ] Practice intro out loud once

### Step 3: Gaps (20–30 min)
- [ ] Finish/skim `InProgress/30secjs1-3.md`, `JSOutputQue1-2.md`
- [ ] Skim gaps in `Todo/33-js-concepts1-4.md`

**Day 28 complete**

---

## DAY 29: Full Review + Project Talk Tracks

### Time: 90–120 min

### Step 1: Verbal review (40 min)
- [ ] Out loud: closures, event loop, Promises, hooks, Redux, debounce vs throttle
- [ ] From memory: `bind` polyfill + debounce

### Step 2: Projects (30 min)
- [ ] 2–3 resume projects → 3-bullet talk tracks each (problem, role, outcome)

### Step 3: Weak drill (30 min)
- [ ] Drill top 2 Weak topics from Weeks 1–3
- [ ] Build 1-page cheat pack (fundamentals + projects/stories)

**Day 29 complete**

---

## DAY 30: Mock Interview + Apply Gate

### Time: 90–120 min

### Step 1: Run mock (timer on)
- [ ] Create `Interviews/Mock/day30-scorecard.md`
- [ ] Intro (5 min)
- [ ] Coding + JS deep-dive (30–40 min)
- [ ] React/RN + take-home walkthrough (20 min)
- [ ] 2 STAR stories (15 min)
- [ ] Self-retro (10 min)

### Step 2: Apply Gate
- [ ] Closures / `this` / event loop / Promises without notes
- [ ] `bind` + debounce from memory
- [ ] Easy array/string in ~25 min recently
- [ ] Take-home slice + README exists
- [ ] Resume + intro + 5 STARs ready
- [ ] Mock done with notes

### Step 3: Decide
- [ ] **Apply** now  **or**  **3 drill days** then apply
- [ ] Write next actions on scorecard

**30 days complete — only apply if the gate is mostly yes**

---

## Progress tracker

- [ ] Day 11
- [ ] Day 12
- [ ] Day 13
- [ ] Day 14
- [ ] Day 15
- [ ] Day 16
- [ ] Day 17
- [ ] Day 18
- [ ] Day 19
- [ ] Day 20
- [ ] Day 21
- [ ] Day 22
- [ ] Day 23
- [ ] Day 24
- [ ] Day 25
- [ ] Day 26
- [ ] Day 27
- [ ] Day 28
- [ ] Day 29
- [ ] Day 30

Full detail for any day: `30_DAY_PREPARATION_STRATEGY.md`
