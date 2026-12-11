# DSA University

Every DSA pattern, explained once, properly.

A self-study website for data structures and algorithms interview prep: 19 topics in learning order, from Big-O to dynamic programming, with 278 curated LeetCode problems.

## What's inside

- **Roadmap**: a clickable prerequisite map of all 19 topics that fills in as you solve problems
- **Each topic**: plain-language explanation, when to use the pattern, core ideas, a JavaScript template, complexity, common traps and an interview tip
- **Problems**: grouped as Must do, Tricky and Legends, each with its difficulty and a hidden one-line hint
- **Progress**: mark problems solved, star the ones to revisit, hide solved ones (saved in your browser)
- **Extras**: search across all problems, read-aloud with speed control, a Big-O quiz, a "which pattern is this?" spotter and a 10-week study plan

## Topics

Big-O · Arrays & Hashing · Two Pointers · Prefix Sum · Stack & Monotonic Stack · Sliding Window · Binary Search · Linked List · Recursion & Backtracking · Bit Manipulation · Binary Trees · BST · Heaps · Tries · Graphs (BFS/DFS/Topo sort) · Union-Find, Dijkstra & MST · DP 1D · DP 2D · Greedy & Intervals

## Run it

No build step. Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Structure

| File | Contents |
|---|---|
| `index.html` | Layout, styles, roadmap, topic view, progress, search, read-aloud |
| `t1.js` | Big-O → Binary Search |
| `t2.js` | Stack → Tries |
| `t3.js` | Graphs → Bits & Math |

Each topic is one object pushed to `window.T`; problems are `[name, leetcodeSlug, difficulty, group, hint]`.
