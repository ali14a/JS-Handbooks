# ✅ Daily Todo: Days 1-10

**Simple, step-by-step guide. Just follow each day!**

### Coaching loop (every day — same as Day 1)
1. Do Learn + Code below → save `Programs/dayN-….js`
2. Ask Cursor: **review my understanding**
3. Ask for **5 output/coding questions** → answer in same-line comments
4. Ask: **validate my answers** → fix gaps
5. Fill `CODING_PROBLEM_LOG.md` → ask: **validate logs** / **what to close today**
6. Tomorrow: 5 min brush-up, then next day

Full detail: `START_HERE.md` → “Daily coaching loop” and `30_DAY_PREPARATION_STRATEGY.md`.

---

## 📅 DAY 1: Variables, Scope & Hoisting

### ⏰ Time: 60-90 minutes

### 📖 Step 1: Read Theory (30 min)
- [x] Open: `Handbooks/Progress.md`
- [x] Read: Lines 19-48 (Let/Const/Var, TDZ section)
- [x] Open: `Handbooks/InterviewQuestions.md`
- [x] Read: Hoisting section

### 💻 Step 2: Code Practice (40 min)
- [x] Open: `Programs/` folder - look at how variables are used
- [x] Create new file: `Programs/day1-variables.js`
- [x] Write 3 examples showing: var vs let vs const
- [x] Write 2 examples showing TDZ (Temporal Dead Zone) behavior
- [x] Write 5 "what will this output?" questions and solve them

### 📝 Step 3: Notes (10 min)
- [x] Open: `CODING_PROBLEM_LOG.md`
- [x] Fill in Day 1 section with problems you solved
- [x] Create cheat sheet: var/let/const differences (write in your notes)

**✅ Day 1 Complete!**

---

## 📅 DAY 2: Functions & Arrow Functions

### ⏰ Time: 60-90 minutes

### 📖 Step 1: Read Theory (30 min)
- [x] Open: `Handbooks/Progress.md`
- [x] Read: Lines 415-672 (Function types, Arrow functions)
- [x] Open: `Programs/functionCurrying.js` - just read it
- [x] Open: `Programs/higherOrderFunction.js` - just read it

### 💻 Step 2: Code Practice (40 min)
- [x] Create new file: `Programs/day2-functions.js`
- [x] Write: Named function example
- [x] Write: Anonymous function example
- [x] Write: Arrow function example
- [x] Write: IIFE (Immediately Invoked Function Expression) example
- [x] **Implement once() function** (hint: use closure)
  ```javascript
  // Example: once() should only run once
  const runOnce = once(() => console.log("Hello"));
  runOnce(); // "Hello"
  runOnce(); // nothing happens
  ```

### 📝 Step 3: Notes (10 min)
- [x] Update: `CODING_PROBLEM_LOG.md` - Day 2 section
- [x] Note: When NOT to use arrow functions

**✅ Day 2 Complete!**

---

## 📅 DAY 3: `this` Keyword

### ⏰ Time: 60-90 minutes

### 📖 Step 1: Read Theory (30 min)
- [ ] Open: `Handbooks/Progress.md`
- [ ] Read: Lines 683-858 (`this` in 6 contexts)
- [ ] Open: `Handbooks/snippets/index.js` - look for `this` examples

### 💻 Step 2: Code Practice (40 min)
- [ ] Create new file: `Programs/day3-this.js`
- [ ] Write example: `this` in global scope
- [ ] Write example: `this` in object method
- [ ] Write example: `this` in constructor function
- [ ] Write example: `this` in arrow function
- [ ] Write example: `this` in event listener
- [ ] **Predict output**: Write 5 code snippets with `this` and predict what they output

### 📝 Step 3: Notes (10 min)
- [ ] Update: `CODING_PROBLEM_LOG.md` - Day 3 section
- [ ] Create cheat sheet: `this` in 6 contexts

**✅ Day 3 Complete!**

---

## 📅 DAY 4: call, apply, bind

### ⏰ Time: 60-90 minutes

### 📖 Step 1: Read Theory (30 min)
- [ ] Open: `Handbooks/Progress.md`
- [ ] Read: Lines 802-987 (call/apply/bind)
- [ ] Understand: Differences between call, apply, bind

### 💻 Step 2: Code Practice (50 min)
- [ ] Create new file: `Programs/day4-call-apply-bind.js`
- [ ] **Implement call() polyfill**:
  ```javascript
  // Your task: Write your own call() function
  Function.prototype.myCall = function(context, ...args) {
    // Write implementation here
  }
  ```
- [ ] **Implement apply() polyfill**:
  ```javascript
  Function.prototype.myApply = function(context, args) {
    // Write implementation here
  }
  ```
- [ ] **Implement bind() polyfill** (most important!):
  ```javascript
  Function.prototype.myBind = function(context, ...args) {
    // Write implementation here
  }
  ```
- [ ] Test each polyfill with examples

### 📝 Step 3: Notes (10 min)
- [ ] Update: `CODING_PROBLEM_LOG.md` - Day 4 section
- [ ] Note: Real-world use cases for each

**✅ Day 4 Complete!**

---

## 📅 DAY 5: Closures

### ⏰ Time: 60-90 minutes

### 📖 Step 1: Read Theory (30 min)
- [ ] Open: `Handbooks/Backlog/Awesome-JavaScript-Interviews/Javascript/js-basics/Closure/`
- [ ] Read: Any closure documentation files
- [ ] Open: `Programs/onceCalled.js` - understand how closure is used

### 💻 Step 2: Code Practice (50 min)
- [ ] Create new file: `Programs/day5-closures.js`
- [ ] **Implement once() function using closure**:
  ```javascript
  function once(fn) {
    // Write implementation using closure
  }
  ```
- [ ] **Implement memoize() function**:
  ```javascript
  function memoize(fn) {
    // Cache results using closure
  }
  ```
- [ ] **Fix setTimeout in loop problem**:
  ```javascript
  // Problem: This prints 5, 5, 5, 5, 5
  for (var i = 0; i < 5; i++) {
    setTimeout(() => console.log(i), 1000);
  }
  // Fix it using closure to print 0, 1, 2, 3, 4
  ```
- [ ] **Create private variables using closure**

### 📝 Step 3: Notes (10 min)
- [ ] Update: `CODING_PROBLEM_LOG.md` - Day 5 section
- [ ] Note: What is a closure? (in your own words)

**✅ Day 5 Complete!**

---

## 📅 DAY 6: Prototypes & Inheritance

### ⏰ Time: 60-90 minutes

### 📖 Step 1: Read Theory (30 min)
- [ ] Open: `Handbooks/Backlog/Awesome-JavaScript-Interviews/Javascript/OOP-Prototypal-Inheritence/`
- [ ] Read: Any files about prototypes
- [ ] Open: `Handbooks/snippets/index.js` - look for prototype examples

### 💻 Step 2: Code Practice (40 min)
- [ ] Create new file: `Programs/day6-prototypes.js`
- [ ] Create an object with prototype methods
- [ ] Add a method to Array prototype:
  ```javascript
  Array.prototype.myMethod = function() {
    // Add your custom method
  }
  ```
- [ ] Implement prototypal inheritance:
  ```javascript
  // Create parent and child objects using prototypes
  ```
- [ ] Compare: Class syntax vs Prototype syntax (write both)

### 📝 Step 3: Notes (10 min)
- [ ] Update: `CODING_PROBLEM_LOG.md` - Day 6 section
- [ ] Note: How prototype chain works

**✅ Day 6 Complete!**

---

## 📅 DAY 7: Week 1 Review

### ⏰ Time: 90-120 minutes

### 📖 Step 1: Review Theory (30 min)
- [ ] Open: `Handbooks/Progress.md`
- [ ] Quick review: All Week 1 topics
- [ ] Open: `Handbooks/InProgress/JSOutputQue1-2.md`
- [ ] Read: 5 output questions

### 💻 Step 2: Code Practice (60 min)
- [ ] **Re-implement from memory** (don't look at previous code):
  - [ ] once() function
  - [ ] memoize() function
  - [ ] call() polyfill
  - [ ] apply() polyfill
  - [ ] bind() polyfill
- [ ] Solve: 5 closure problems
- [ ] Solve: 5 `this` context problems
- [ ] Solve: 5 output questions from JSOutputQue1-2.md

### 📝 Step 3: Notes (20 min)
- [ ] Update: `CODING_PROBLEM_LOG.md` - Day 7 section
- [ ] Create Week 1 summary:
  - [ ] What did you learn?
  - [ ] What's still confusing?
  - [ ] What needs more practice?

**✅ Day 7 Complete! Week 1 Done! 🎉**

---

## 📅 DAY 8: Promises

### ⏰ Time: 60-90 minutes

### 📖 Step 1: Read Theory (30 min)
- [ ] Open: `Handbooks/Progress.md`
- [ ] Read: Lines 161-221 (Promises basics)
- [ ] Understand: Promise states (pending, fulfilled, rejected)

### 💻 Step 2: Code Practice (50 min)
- [ ] Create new file: `Programs/day8-promises.js`
- [ ] **Create a Promise from scratch**:
  ```javascript
  const myPromise = new Promise((resolve, reject) => {
    // Write example
  });
  ```
- [ ] **Use Promise.all()**:
  ```javascript
  // Create 3 promises and use Promise.all()
  ```
- [ ] **Use Promise.race()**:
  ```javascript
  // Create 2 promises and use Promise.race()
  ```
- [ ] **Practice Promise chaining**:
  ```javascript
  // Chain .then() and .catch()
  ```
- [ ] **Basic Promise polyfill** (optional, if time):
  ```javascript
  class MyPromise {
    // Try to implement basic Promise
  }
  ```

### 📝 Step 3: Notes (10 min)
- [ ] Update: `CODING_PROBLEM_LOG.md` - Day 8 section
- [ ] Note: Promise states and methods

**✅ Day 8 Complete!**

---

## 📅 DAY 9: Async/Await

### ⏰ Time: 60-90 minutes

### 📖 Step 1: Read Theory (30 min)
- [ ] Open: `Handbooks/Progress.md`
- [ ] Read: Lines 198-221 (Async/Await)
- [ ] Understand: How async/await works with Promises

### 💻 Step 2: Code Practice (50 min)
- [ ] Create new file: `Programs/day9-async-await.js`
- [ ] **Convert callback to Promise to async/await**:
  ```javascript
  // Step 1: Write callback version
  // Step 2: Convert to Promise
  // Step 3: Convert to async/await
  ```
- [ ] **Sequential API calls with async/await**:
  ```javascript
  async function fetchSequentially() {
    // Call API 1, wait, then call API 2
  }
  ```
- [ ] **Parallel API calls**:
  ```javascript
  async function fetchParallel() {
    // Use Promise.all() with async/await
  }
  ```
- [ ] **Error handling with try/catch**:
  ```javascript
  async function withErrorHandling() {
    try {
      // async code
    } catch (error) {
      // handle error
    }
  }
  ```

### 📝 Step 3: Notes (10 min)
- [ ] Update: `CODING_PROBLEM_LOG.md` - Day 9 section
- [ ] Note: When to use async/await vs Promises

**✅ Day 9 Complete!**

---

## 📅 DAY 10: Event Loop

### ⏰ Time: 60-90 minutes

### 📖 Step 1: Read Theory (30 min)
- [ ] Open: `Handbooks/Backlog/Awesome-JavaScript-Interviews/Event-Loop-Asynchronous-setTimeout/`
- [ ] Read: Any event loop documentation
- [ ] Open: `Handbooks/snippets/index.js` - look for setTimeout examples

### 💻 Step 2: Code Practice (50 min)
- [ ] Create new file: `Programs/day10-event-loop.js`
- [ ] **Predict output - setTimeout order**:
  ```javascript
  console.log("1");
  setTimeout(() => console.log("2"), 0);
  Promise.resolve().then(() => console.log("3"));
  console.log("4");
  // What's the output? Why?
  ```
- [ ] **Write 10 event loop questions** and solve them:
  - Mix: setTimeout, setImmediate, Promise, async/await
  - Predict output for each
- [ ] **Understand microtasks vs macrotasks**:
  ```javascript
  // Write examples showing difference
  ```

### 📝 Step 3: Notes (10 min)
- [ ] Update: `CODING_PROBLEM_LOG.md` - Day 10 section
- [ ] Note: Event loop mechanism (call stack, web APIs, callback queue)
- [ ] Note: Microtasks vs Macrotasks

**✅ Day 10 Complete!**

---

## 🎯 Quick Reference

### Files You'll Use:
- `Handbooks/Progress.md` - Main theory resource
- `Programs/` - Your practice code folder
- `CODING_PROBLEM_LOG.md` - Track your progress
- `Handbooks/InProgress/JSOutputQue1-2.md` - Output questions

### Daily Routine:
1. **Read** (30 min) - Theory from Progress.md
2. **Code** (40-50 min) - Create new file in Programs/ folder
3. **Log** (10 min) - Update CODING_PROBLEM_LOG.md

### Tips:
- ✅ Create a new file in `Programs/` folder each day (day1-variables.js, day2-functions.js, etc.)
- ✅ Don't skip coding - it's the most important part!
- ✅ Update problem log after each day
- ✅ If stuck, review previous day's code
- ✅ Take breaks if needed!

---

## 📊 Progress Tracker

- [ ] Day 1 Complete
- [ ] Day 2 Complete
- [ ] Day 3 Complete
- [ ] Day 4 Complete
- [ ] Day 5 Complete
- [ ] Day 6 Complete
- [ ] Day 7 Complete
- [ ] Day 8 Complete
- [ ] Day 9 Complete
- [ ] Day 10 Complete

**🎉 After Day 10, you'll have completed fundamentals!**

---

**Remember**: One day at a time. Just follow the steps! 🚀




