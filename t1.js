window.T = window.T || [];
T.push({
id:"complexity", n:"Big-O & Complexity", s:"Big-O", lvl:0, pre:[],
tag:"The lens you use on every single solution. Learn this first, use it forever.",
plain:"Big-O tells you how the work your code does grows as the input grows. It's not the seconds your laptop takes, it's the <b>shape</b> of the growth. If 10 items take 10 steps and 1,000 items take 1,000 steps, that's O(n). If 1,000 items take a million steps, that's O(n²), and your solution will time out the moment n hits 10⁵. Every interviewer will ask \"what's the complexity?\", so this is the language you'll speak in every round.",
when:["Always. Before writing code, read the constraints and decide what complexity you are allowed.","When the interviewer says \"can you do better?\", they mean a smaller Big-O.","When your solution passes small tests but gets TLE (time limit exceeded) on big ones."],
ideas:[
["Drop constants and small terms","O(2n + 5) is just O(n). O(n² + n) is O(n²). Big-O only cares about what dominates when n is huge."],
["Constraints tell you the answer","A computer does roughly 10⁸ simple operations per second. So read n and work backwards:<ul><li>n ≤ 10 → O(n!) is fine (try all permutations)</li><li>n ≤ 20 → O(2ⁿ) (try all subsets)</li><li>n ≤ 500 → O(n³)</li><li>n ≤ 5,000 → O(n²)</li><li>n ≤ 10⁵–10⁶ → O(n log n) or O(n)</li><li>n up to 10⁹ or more → O(log n) or O(1), usually math or binary search</li></ul>This one table is a cheat code: it often tells you which pattern the question wants."],
["Loops multiply, steps add","A loop inside a loop over n is O(n²). Two loops one after the other are O(n) + O(n) = O(n). A loop that halves its range each time (i = i / 2) is O(log n)."],
["Where log n comes from","Whenever you cut the problem in half each step: binary search, balanced trees, heap push/pop. O(n log n) is the cost of sorting, and of doing a log-n operation n times."],
["Recursion: branches ^ depth","A function that calls itself twice and goes n levels deep is O(2ⁿ), like naive Fibonacci. Add memoization and each state is computed once, so it drops to O(number of states) = O(n)."],
["Space counts too, including the call stack","Extra arrays, maps and sets count as space. So does recursion: a recursion depth of n uses O(n) stack memory even if you created no arrays."],
["Average vs worst vs amortized","Hash map get/set is O(1) on average (O(n) in the rare worst case). Array push is O(1) amortized: occasionally it resizes, but averaged over many pushes it's constant."]
],
code:"// O(1): constant, no matter the input size\nconst first = arr[0];\n\n// O(n): one pass\nlet sum = 0;\nfor (const x of arr) sum += x;\n\n// O(n^2): every pair\nfor (let i = 0; i < n; i++)\n  for (let j = i + 1; j < n; j++) check(arr[i], arr[j]);\n\n// O(log n): halve the range each step\nlet lo = 0, hi = n - 1;\nwhile (lo <= hi) { const mid = (lo + hi) >> 1; /* ... */ }\n\n// O(n log n): sorting\narr.sort((a, b) => a - b);\n\n// O(2^n): two branches, depth n (no memo)\nconst fib = n => n < 2 ? n : fib(n - 1) + fib(n - 2);",
cx:[["Array index access","O(1)"],["Insert/delete at array front","O(n)"],["Hash map / set get, set, has","O(1) average"],["Sorting","O(n log n)"],["Binary search","O(log n)"],["Heap push / pop","O(log n)"],["BFS / DFS on a graph","O(V + E)"]],
traps:["In JavaScript, <code>arr.shift()</code> is O(n). Using it as a queue in BFS quietly turns O(n) into O(n²). Use a head index instead.","<code>arr.includes()</code>, <code>indexOf()</code>, <code>slice()</code> and the spread operator are all O(n). Inside a loop they make the whole thing O(n²).","Building a string with <code>+=</code> in a loop can be O(n²) in Java (use StringBuilder). In JS it's usually optimized, but pushing to an array and joining once is safer.","Forgetting that recursion uses stack space when stating space complexity."],
tip:"Say the complexity out loud before anyone asks. Start with \"brute force is O(n²) because...\", then say \"we can do better with a hash map, O(n) time, O(n) space.\" That one habit makes you sound senior.",
quiz:[
["for (let i = 0; i < n; i++)\n  for (let j = 0; j < 5; j++) work();",["O(n)","O(n²)","O(5n²)"],0,"The inner loop is a constant 5, so it's 5n, which is O(n)."],
["let i = n;\nwhile (i > 1) i = Math.floor(i / 2);",["O(n)","O(log n)","O(√n)"],1,"Halving each step: it takes about log₂(n) steps to reach 1."],
["for (let i = 0; i < n; i++)\n  for (let j = i; j < n; j++) work();",["O(n log n)","O(n²)","O(n)"],1,"n + (n−1) + ... + 1 = n(n+1)/2, which is O(n²). Starting j at i doesn't change the class."],
["for (let i = 1; i < n; i *= 2)\n  for (let j = 0; j < n; j++) work();",["O(n²)","O(n log n)","O(log n)"],1,"The outer loop runs log n times, the inner runs n times each: O(n log n)."],
["const seen = new Set();\nfor (const x of arr) {\n  if (seen.has(x)) return true;\n  seen.add(x);\n}",["O(n) time, O(n) space","O(n²) time, O(1) space","O(n log n) time, O(n) space"],0,"Set operations are O(1) on average, so one pass is O(n), and the set can hold up to n items."]
],
q:[]
});

T.push({
id:"arrays", n:"Arrays & Hashing", s:"Arrays", lvl:1, pre:["complexity"],
tag:"Remember what you've seen so you never search for it again.",
plain:"An array is a row of numbered lockers starting at 0. Opening locker 500 is instant. A hash map (or set) is like a smart receptionist: you give it a key, and it tells you where the value is in about one step. Put them together and a huge number of \"search through everything again\" problems turn into \"I already remember that.\" That's how most O(n²) brute forces become O(n). This is the most asked topic in interviews, period.",
when:["You catch yourself writing a nested loop just to look something up.","\"Have I seen this before?\" (duplicates, pairs, complements).","Counting how often things appear (frequencies, anagrams, majority).","Grouping items that share a signature (anagram groups).","You need the answer for each index based on everything to its left and right."],
ideas:[
["Trade space for time","The core move: spend O(n) memory on a map or set to delete the inner loop. Interviewers love hearing you say this trade-off out loud."],
["Complement lookup","Two Sum: for each number x, ask the map \"have I seen target − x?\" If yes, done. If not, store x with its index. One pass, O(n)."],
["Frequency counting","Count occurrences in a map. For lowercase letters only, an array of size 26 (<code>count[c.charCodeAt(0) - 97]</code>) is faster and simpler than a map."],
["Canonical key (signature)","To group anagrams, give every word a key that all its anagrams share: the sorted word (\"eat\" → \"aet\"), or its 26-letter count joined into a string. Then group by key."],
["Prefix and suffix passes","Product of Array Except Self: answer[i] = (product of everything to the left) × (product of everything to the right). One pass left-to-right, one pass right-to-left, no division needed."],
["Kadane's algorithm","Maximum subarray: keep a running sum; if it drops below zero, start fresh, because a negative prefix can only hurt what comes next. Track the best you've seen."],
["Use the array as its own hash map","When values are in the range 1..n, you can mark \"seen\" by putting each number at index value−1, or by flipping the sign at that index. That's how First Missing Positive gets O(1) extra space."]
],
code:"// Two Sum: complement lookup in one pass\nfunction twoSum(nums, target) {\n  const seen = new Map(); // value -> index\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    if (seen.has(need)) return [seen.get(need), i];\n    seen.set(nums[i], i);\n  }\n  return [];\n}\n\n// Group Anagrams: canonical key\nfunction groupAnagrams(words) {\n  const groups = new Map();\n  for (const w of words) {\n    const count = new Array(26).fill(0);\n    for (const c of w) count[c.charCodeAt(0) - 97]++;\n    const key = count.join('#');\n    if (!groups.has(key)) groups.set(key, []);\n    groups.get(key).push(w);\n  }\n  return [...groups.values()];\n}\n\n// Kadane: maximum subarray sum\nfunction maxSubArray(nums) {\n  let cur = 0, best = -Infinity;\n  for (const x of nums) {\n    cur = Math.max(x, cur + x);\n    best = Math.max(best, cur);\n  }\n  return best;\n}",
cx:[["Hash map lookup / insert","O(1) average"],["Build a frequency map","O(n) time, O(k) space"],["Sort-based key per word of length L","O(L log L)"],["Count-based key per word","O(L)"],["Kadane's","O(n) time, O(1) space"]],
traps:["In JS, plain object keys are always strings: <code>obj[1]</code> and <code>obj['1']</code> are the same key. Use <code>Map</code> when keys are numbers or objects.","Two Sum: check the map <b>before</b> inserting the current number, or you'll pair a number with itself.","Kadane with all-negative arrays: start best at −Infinity, not 0.","Products and sums can overflow int in Java/C++. Mention long, or BigInt in JS when it matters."],
tip:"When you reach for a hash map, say why: \"I'm spending O(n) memory to remove the inner loop.\" It shows you're choosing, not guessing.",
q:[
["Two Sum","two-sum","E","l","For each x, check if target − x is already in a map of value → index."],
["Contains Duplicate","contains-duplicate","E","m","Add to a Set; if it's already there, return true."],
["Valid Anagram","valid-anagram","E","m","Count letters of s up, letters of t down; every count must end at 0."],
["Majority Element","majority-element","E","m","Boyer-Moore voting: a candidate and a counter. O(1) space."],
["Group Anagrams","group-anagrams","M","m","Key = 26-letter count string (or sorted word). Group by key."],
["Top K Frequent Elements","top-k-frequent-elements","M","m","Count, then bucket sort by frequency (index = count) for O(n)."],
["Product of Array Except Self","product-of-array-except-self","M","l","Left products pass, then multiply by a running right product pass. No division."],
["Longest Consecutive Sequence","longest-consecutive-sequence","M","l","Put all in a Set. Only start counting from x where x − 1 is not in the set."],
["Valid Sudoku","valid-sudoku","M","m","Three sets of seen values: per row, per column, per box (box = floor(r/3)*3 + floor(c/3))."],
["Maximum Subarray","maximum-subarray","M","l","Kadane: cur = max(x, cur + x)."],
["Best Time to Buy and Sell Stock","best-time-to-buy-and-sell-stock","E","l","Track the minimum price so far; profit = price − min."],
["Merge Sorted Array","merge-sorted-array","E","m","Fill from the back of nums1 with two pointers, biggest first."],
["Rotate Array","rotate-array","M","t","Reverse all, reverse first k, reverse the rest (k = k % n)."],
["Set Matrix Zeroes","set-matrix-zeroes","M","t","Use the first row and first column as markers; keep a separate flag for the first row/col themselves."],
["Spiral Matrix","spiral-matrix","M","t","Four boundaries: top, bottom, left, right. Walk and shrink; check bounds before the last two sides."],
["Rotate Image","rotate-image","M","t","Transpose, then reverse each row. In place."],
["Next Permutation","next-permutation","M","t","From the right, find the first dip i; swap with the smallest bigger element to its right; reverse the suffix."],
["First Missing Positive","first-missing-positive","H","t","Cyclic placement: put each x in 1..n at index x−1. Then the first index i with nums[i] ≠ i+1 gives the answer."]
]
});

T.push({
id:"two-pointers", n:"Two Pointers", s:"Two pointers", lvl:2, pre:["arrays"],
tag:"Two fingers on the array, so you never re-check what you've already ruled out.",
plain:"Put one finger at each end of a sorted array (or both at the start) and move them according to a simple rule. Every move rules out a whole bunch of possibilities at once, so instead of checking every pair (O(n²)), you walk the array once (O(n)), usually with O(1) extra memory. It's simple, elegant, and interviewers love it because it shows you actually think instead of brute forcing.",
when:["The array is sorted (or you're allowed to sort it) and you need a pair or triplet with some sum.","Checking palindromes or comparing things from both ends.","Removing, compacting or partitioning in place (\"do it with O(1) extra space\").","Merging two sorted arrays or lists.","The problem says \"in place\" and \"return the new length\"."],
ideas:[
["Converging pointers (from both ends)","Sorted pair sum: if arr[l] + arr[r] is too small, move l right (the only way to grow). Too big, move r left. Why is this safe? When you move l, you've proven arr[l] can't pair with anything left of r, so you just discarded a whole row of pairs."],
["Reader / writer (same direction)","For in-place compaction: a fast pointer <b>reads</b> every element, a slow pointer marks where the next \"good\" element should be <b>written</b>. Remove Duplicates and Move Zeroes are exactly this."],
["Fix one, two-pointer the rest","3Sum: sort, loop i over each number, then run converging pointers on the part after i looking for −nums[i]. O(n²) total. 4Sum just adds one more outer loop."],
["Skip duplicates deliberately","In 3Sum, after sorting, skip i if nums[i] == nums[i−1], and after finding a triplet, move l and r past equal values. This is where most people lose marks."],
["Move the limiting side","Container With Most Water: the area is limited by the shorter wall. Moving the taller wall can never help, so always move the shorter one."],
["Three pointers: Dutch National Flag","Sort Colors (0s, 1s, 2s) in one pass: low, mid and high. A 0 swaps to low, a 2 swaps to high, a 1 just moves mid along."]
],
code:"// 3Sum: sort + fix one + converging pointers\nfunction threeSum(nums) {\n  nums.sort((a, b) => a - b);\n  const res = [];\n  for (let i = 0; i < nums.length - 2; i++) {\n    if (i > 0 && nums[i] === nums[i - 1]) continue; // skip dup anchors\n    if (nums[i] > 0) break; // smallest is positive: no zero sum possible\n    let l = i + 1, r = nums.length - 1;\n    while (l < r) {\n      const sum = nums[i] + nums[l] + nums[r];\n      if (sum < 0) l++;\n      else if (sum > 0) r--;\n      else {\n        res.push([nums[i], nums[l], nums[r]]);\n        while (l < r && nums[l] === nums[l + 1]) l++;\n        while (l < r && nums[r] === nums[r - 1]) r--;\n        l++; r--;\n      }\n    }\n  }\n  return res;\n}\n\n// Reader / writer: move zeroes to the end, keep order\nfunction moveZeroes(nums) {\n  let w = 0;\n  for (let r = 0; r < nums.length; r++)\n    if (nums[r] !== 0) [nums[w++], nums[r]] = [nums[r], nums[w]];\n}",
cx:[["Pair sum on sorted array","O(n) time, O(1) space"],["3Sum","O(n²) time"],["Sorting first","+ O(n log n)"],["Reader / writer compaction","O(n) time, O(1) space"]],
traps:["Forgetting to sort first (or sorting when you need original indices, as in the original Two Sum).","<code>l &lt; r</code> vs <code>l &lt;= r</code>: for pairs you need two distinct elements, so use <code>l &lt; r</code>.","Infinite loops because one branch forgets to move a pointer.","In JS, <code>sort()</code> without a comparator sorts numbers as strings: [10, 9, 1] becomes [1, 10, 9]."],
tip:"Sorted array + the word \"pair\" should make you say \"two pointers, O(1) space\" before \"hash map, O(n) space\". Mention both and pick: that's a strong signal.",
q:[
["Valid Palindrome","valid-palindrome","E","m","Pointers at both ends, skip non-alphanumerics, compare lowercase."],
["Remove Duplicates from Sorted Array","remove-duplicates-from-sorted-array","E","m","Writer moves only when the reader sees a new value."],
["Move Zeroes","move-zeroes","E","m","Swap every non-zero to the writer index."],
["Squares of a Sorted Array","squares-of-a-sorted-array","E","m","Biggest square is at one of the ends; fill the result from the back."],
["Two Sum II - Input Array Is Sorted","two-sum-ii-input-array-is-sorted","M","m","Converging pointers: too small → l++, too big → r--."],
["3Sum","3sum","M","l","Sort, fix i, converge on the rest, skip duplicates on all three."],
["Container With Most Water","container-with-most-water","M","l","Area = min height × width. Always move the shorter wall."],
["Sort Colors","sort-colors","M","m","Dutch flag: low / mid / high. Don't advance mid after swapping with high."],
["Valid Palindrome II","valid-palindrome-ii","E","t","On first mismatch, try skipping the left char or the right char once."],
["3Sum Closest","3sum-closest","M","t","Same as 3Sum, but track the sum with the smallest |sum − target|."],
["4Sum","4sum","M","t","Two outer loops + converging pointers. Watch for duplicates and overflow."],
["Boats to Save People","boats-to-save-people","M","t","Sort. Heaviest always boards; the lightest joins if they fit together."],
["Trapping Rain Water","trapping-rain-water","H","l","Water at i = min(maxLeft, maxRight) − h. Two pointers: process the side with the smaller max."]
]
});

T.push({
id:"sliding-window", n:"Sliding Window", s:"Sliding window", lvl:3, pre:["two-pointers"],
tag:"A moving frame over a contiguous chunk: add on the right, drop on the left.",
plain:"Imagine looking at a long street through a window frame. As you slide right, one house enters on the right and one leaves on the left. You don't need to re-look at every house in between. Sliding window does exactly that for subarrays and substrings: instead of recomputing each chunk from scratch (O(n·k) or O(n²)), you update the window in O(1) per step, giving O(n) overall.",
when:["The problem says <b>contiguous</b> subarray or substring.","Longest / shortest / count of windows that satisfy a condition.","\"At most K distinct\", \"at most K replacements\", \"sum ≥ target\".","A fixed window size k is given (\"every window of size k\")."],
ideas:[
["Fixed-size window","Add a[r]; once the window has k elements, record the answer and remove a[r − k]. Classic for averages, sums and anagram matching of a fixed length."],
["Variable window: grow right, shrink left","Move r forward to include more. While the window is invalid, move l forward to shrink it. Then (for \"longest\") update the answer. Each element enters once and leaves once, which is why it's O(n) even with the inner while loop."],
["The validity rule must be monotonic","Sliding window works when shrinking an invalid window can make it valid, and growing a valid window can only make it worse (or vice versa). That's true for sums of <b>non-negative</b> numbers and for counts of distinct characters. With negative numbers, use prefix sums + a hash map instead."],
["Exactly K = atMost(K) − atMost(K − 1)","Counting windows with exactly K distinct values is hard directly. Counting with at most K is easy (add r − l + 1 for each r). Subtract the two. This trick cracks several \"Hard\" problems."],
["Window length minus max frequency","Longest Repeating Character Replacement: the window is valid if (length − count of its most frequent char) ≤ k, since that's how many chars you'd need to replace."],
["Need / have counters","Minimum Window Substring: track how many distinct chars you still need. Expand until you have everything, then shrink as far as possible while still valid, recording the smallest."],
["Monotonic deque for window max/min","Sliding Window Maximum keeps a deque of indices whose values are decreasing. The front is always the current max; pop from the back anything smaller than the new element."]
],
code:"// Variable window: longest substring without repeating chars\nfunction lengthOfLongestSubstring(s) {\n  const last = new Map(); // char -> last index seen\n  let l = 0, best = 0;\n  for (let r = 0; r < s.length; r++) {\n    if (last.has(s[r]) && last.get(s[r]) >= l) l = last.get(s[r]) + 1;\n    last.set(s[r], r);\n    best = Math.max(best, r - l + 1);\n  }\n  return best;\n}\n\n// Generic template: count subarrays with AT MOST k distinct values\nfunction atMost(nums, k) {\n  const count = new Map();\n  let l = 0, total = 0;\n  for (let r = 0; r < nums.length; r++) {\n    count.set(nums[r], (count.get(nums[r]) || 0) + 1);\n    while (count.size > k) {            // invalid: shrink\n      const c = count.get(nums[l]) - 1;\n      c === 0 ? count.delete(nums[l]) : count.set(nums[l], c);\n      l++;\n    }\n    total += r - l + 1;                 // every window ending at r\n  }\n  return total;\n}\nconst exactlyK = (nums, k) => atMost(nums, k) - atMost(nums, k - 1);",
cx:[["Fixed or variable window","O(n) time"],["Window state (map / array of 26)","O(k) or O(1) space"],["Exactly-K trick","2 × O(n)"],["Deque window max","O(n) time, O(k) space"]],
traps:["Using a sum window when the array has negative numbers. It silently gives wrong answers.","Where you update the answer: for <b>longest</b>, after the shrink loop; for <b>shortest</b>, inside the shrink loop.","Leaving zero-count keys in the map, so <code>map.size</code> is wrong. Delete keys when they hit 0.","Forgetting that the window length is r − l + 1, not r − l."],
tip:"Say the invariant: \"my window always satisfies X; when it breaks, I move l until it's fixed.\" Interviewers grade the invariant, not just the code.",
q:[
["Maximum Average Subarray I","maximum-average-subarray-i","E","m","Fixed window of size k: add the new, subtract the old."],
["Longest Substring Without Repeating Characters","longest-substring-without-repeating-characters","M","l","Jump l past the last occurrence of the repeated char."],
["Longest Repeating Character Replacement","longest-repeating-character-replacement","M","m","Valid while (len − maxFreq) ≤ k. maxFreq never needs to decrease."],
["Permutation in String","permutation-in-string","M","m","Fixed window of len(s1); compare 26-letter counts (or track matches)."],
["Find All Anagrams in a String","find-all-anagrams-in-a-string","M","m","Same as Permutation in String, but collect every start index."],
["Minimum Size Subarray Sum","minimum-size-subarray-sum","M","m","Grow until sum ≥ target, then shrink while it stays ≥ target, recording length."],
["Max Consecutive Ones III","max-consecutive-ones-iii","M","m","Window may contain at most k zeros."],
["Fruit Into Baskets","fruit-into-baskets","M","m","Longest window with at most 2 distinct values."],
["Binary Subarrays With Sum","binary-subarrays-with-sum","M","t","atMost(goal) − atMost(goal − 1)."],
["Count Number of Nice Subarrays","count-number-of-nice-subarrays","M","t","Treat odd as 1, even as 0: it's Binary Subarrays With Sum."],
["Subarrays with K Different Integers","subarrays-with-k-different-integers","H","t","Exactly K = atMost(K) − atMost(K − 1)."],
["Minimum Window Substring","minimum-window-substring","H","l","need/have counters; expand to valid, shrink to minimal, record."],
["Sliding Window Maximum","sliding-window-maximum","H","l","Monotonic decreasing deque of indices; pop front when it leaves the window."]
]
});

T.push({
id:"prefix-sum", n:"Prefix Sum & Difference Arrays", s:"Prefix sum", lvl:2, pre:["arrays"],
tag:"Write down the running total once; answer any range in O(1).",
plain:"Think of a car's odometer. The distance between town A and town B is just (reading at B) − (reading at A); you don't need to re-drive the road. A prefix sum array is that odometer for an array: pre[i] is the total of everything before index i. Any range sum becomes one subtraction. Combine it with a hash map and you can count subarrays with a target sum even when numbers are negative, which sliding window can't do.",
when:["Many range-sum queries on an array that doesn't change.","\"Count subarrays whose sum equals / is divisible by K\", especially with negative numbers.","Many range updates (\"add 5 to every index from l to r\") followed by reads: difference array.","Sum of a rectangle in a matrix: 2D prefix sums."],
ideas:[
["Build it with a leading zero","pre has length n + 1, pre[0] = 0, pre[i + 1] = pre[i] + a[i]. Then sum(l..r) = pre[r + 1] − pre[l]. The leading zero removes every edge case for ranges starting at 0."],
["Prefix sum + hash map","A subarray (j, i] sums to k exactly when pre[i] − pre[j] = k, i.e. pre[j] = pre[i] − k. So walk once, keep a map of how many times each prefix sum has appeared, and add map[cur − k] at every step. Seed the map with {0: 1} for subarrays that start at index 0."],
["Remainders for divisibility","Two prefixes with the same remainder mod k means the subarray between them is divisible by k. Count remainders. In JS, % can be negative, so normalize: ((x % k) + k) % k."],
["Transform, then reuse","Contiguous Array (equal 0s and 1s): turn every 0 into −1. Now the question is \"longest subarray with sum 0\", and you store the first index of each prefix sum."],
["Difference array for range updates","To add v to every index in [l, r]: diff[l] += v, diff[r + 1] −= v. After all updates, a prefix sum over diff gives the final array. Each update is O(1) instead of O(n)."],
["2D prefix sums","P[r + 1][c + 1] = grid[r][c] + P[r][c + 1] + P[r + 1][c] − P[r][c]. A rectangle sum is four lookups (inclusion–exclusion)."]
],
code:"// Count subarrays with sum exactly k (works with negatives)\nfunction subarraySum(nums, k) {\n  const seen = new Map([[0, 1]]); // prefix sum -> how many times\n  let cur = 0, count = 0;\n  for (const x of nums) {\n    cur += x;\n    count += seen.get(cur - k) || 0;\n    seen.set(cur, (seen.get(cur) || 0) + 1);\n  }\n  return count;\n}\n\n// Difference array: apply many range additions, then read\nfunction applyUpdates(n, updates) { // updates: [l, r, v]\n  const diff = new Array(n + 1).fill(0);\n  for (const [l, r, v] of updates) { diff[l] += v; diff[r + 1] -= v; }\n  const out = new Array(n);\n  let run = 0;\n  for (let i = 0; i < n; i++) { run += diff[i]; out[i] = run; }\n  return out;\n}",
cx:[["Build prefix array","O(n)"],["Range sum query","O(1)"],["Prefix + hash map counting","O(n) time, O(n) space"],["Difference array update","O(1) each, O(n) to materialize"],["2D prefix build / query","O(R·C) / O(1)"]],
traps:["Off-by-one: use an n + 1 sized array with pre[0] = 0 and stick to that convention.","Forgetting to seed the map with {0: 1}. You'll miss subarrays that start at index 0.","Negative remainders in JS and Java: −1 % 5 is −1, not 4.","Updating the map before reading it, which counts the empty subarray when k = 0."],
tip:"If the interviewer adds \"numbers can be negative\" to a subarray-sum question, that's your hint to drop sliding window and switch to prefix sum + hash map.",
q:[
["Range Sum Query - Immutable","range-sum-query-immutable","E","m","Precompute pre; answer = pre[r + 1] − pre[l]."],
["Find Pivot Index","find-pivot-index","E","m","Left sum vs total − left − nums[i]."],
["Subarray Sum Equals K","subarray-sum-equals-k","M","l","Prefix sum + count map seeded with {0: 1}."],
["Contiguous Array","contiguous-array","M","m","0 → −1, then longest subarray with sum 0 (store first index of each prefix)."],
["Subarray Sums Divisible by K","subarray-sums-divisible-by-k","M","m","Count equal remainders; normalize negative mods."],
["Range Sum Query 2D - Immutable","range-sum-query-2d-immutable","M","m","2D prefix with inclusion–exclusion."],
["Continuous Subarray Sum","continuous-subarray-sum","M","t","Same remainder seen at least 2 indices earlier. Store first index; seed {0: −1}."],
["Corporate Flight Bookings","corporate-flight-bookings","M","t","Difference array, then prefix sum."],
["Car Pooling","car-pooling","M","t","Difference array over locations; check the running load never exceeds capacity."],
["Maximum Sum Circular Subarray","maximum-sum-circular-subarray","M","l","max(Kadane max, total − Kadane min). If all negative, return Kadane max."],
["Shortest Subarray with Sum at Least K","shortest-subarray-with-sum-at-least-k","H","t","Prefix sums + monotonic increasing deque of indices."]
]
});

T.push({
id:"binary-search", n:"Binary Search", s:"Binary search", lvl:3, pre:["two-pointers"],
tag:"Halve the search space every step. A billion options in about 30 checks.",
plain:"Remember the game \"guess my number between 1 and 100\" where you only hear \"higher\" or \"lower\"? Guess 50, then 25 or 75, and so on: each question eliminates half. That's binary search, and it finds anything among a billion sorted items in about 30 steps. The bigger idea, and the one that cracks Hard problems, is that you can binary search on <b>any yes/no question that flips only once</b>, not just on sorted arrays.",
when:["The input is sorted, or sorted then rotated.","\"Find the first / last position\", \"insert position\", \"smallest index such that...\".","The answer is a number in a range and you can check \"is X enough?\" (speed, capacity, days, max load).","Phrases like \"minimize the maximum\" or \"maximize the minimum\".","n is huge (up to 10⁹) and only O(log n) will do."],
ideas:[
["One template: find the first true","Picture the range as F F F F T T T. Find the first T. With lo = first candidate and hi = last candidate: while lo &lt; hi, mid = lo + ((hi − lo) &gt;&gt; 1); if ok(mid) then hi = mid else lo = mid + 1. When the loop ends, lo is the answer. One template, no off-by-one panic."],
["Binary search on the answer","Koko Eating Bananas: instead of searching the array, search the <b>speed</b>. For a given speed you can check in O(n) whether she finishes in time. If speed s works, every bigger speed works too: that's the F...FT...T shape. Total O(n log maxSpeed)."],
["Rotated sorted arrays","Cut at mid and at least one half is properly sorted. Check whether the target lies inside the sorted half's range: if yes, go there; if not, go to the other half."],
["Find the minimum or a peak","For a rotated array, compare nums[mid] with nums[hi]: if mid is bigger, the minimum is to the right. For a peak, compare nums[mid] with nums[mid + 1] and walk uphill."],
["Search in a 2D matrix","If each row continues where the previous ended, treat the matrix as one sorted array: index i maps to row = floor(i / cols), col = i % cols."],
["Median of Two Sorted Arrays","The famous Hard: binary search on how many elements to take from the smaller array so the left halves of both form exactly the lower half. Check the border elements."]
],
code:"// Template: first index where ok(i) is true, in [lo, hi]\nfunction firstTrue(lo, hi, ok) {\n  while (lo < hi) {\n    const mid = lo + ((hi - lo) >> 1);\n    if (ok(mid)) hi = mid;   // mid could be the answer, keep it\n    else lo = mid + 1;       // mid is definitely not it\n  }\n  return lo;\n}\n\n// Lower bound: first index with nums[i] >= target\nconst lowerBound = (nums, t) => firstTrue(0, nums.length, i => i === nums.length || nums[i] >= t);\n\n// Binary search on the answer: Koko Eating Bananas\nfunction minEatingSpeed(piles, h) {\n  const canFinish = speed => {\n    let hours = 0;\n    for (const p of piles) hours += Math.ceil(p / speed);\n    return hours <= h;\n  };\n  return firstTrue(1, Math.max(...piles), canFinish);\n}",
cx:[["Classic binary search","O(log n)"],["On the answer with an O(n) check","O(n log range)"],["Rotated array search","O(log n)"],["Median of two arrays","O(log min(m, n))"]],
traps:["Infinite loop: if you write lo = mid (not mid + 1) with a floor mid, two elements can loop forever. Stick to the template.","Wrong answer range: for \"search the answer\", lo is the smallest possible answer and hi the largest; double-check both.","(lo + hi) / 2 can overflow in Java/C++. Use lo + (hi − lo) / 2.","Duplicates break some rotated-array logic (Search in Rotated Sorted Array II needs an extra hi−− step)."],
tip:"When you see \"minimize the maximum\", say \"I'll binary search the answer and write a greedy check.\" That sentence alone has carried people through Google rounds.",
q:[
["Binary Search","binary-search","E","m","The template, or classic lo ≤ hi with exact match."],
["Search Insert Position","search-insert-position","E","m","Lower bound: first index with nums[i] ≥ target."],
["First Bad Version","first-bad-version","E","m","First true of isBadVersion. Textbook template."],
["Find First and Last Position of Element in Sorted Array","find-first-and-last-position-of-element-in-sorted-array","M","m","lowerBound(t) and lowerBound(t + 1) − 1."],
["Search a 2D Matrix","search-a-2d-matrix","M","m","Flatten: row = floor(i / cols), col = i % cols."],
["Find Minimum in Rotated Sorted Array","find-minimum-in-rotated-sorted-array","M","m","If nums[mid] > nums[hi], go right; else hi = mid."],
["Find Peak Element","find-peak-element","M","m","If nums[mid] < nums[mid + 1], a peak exists to the right."],
["Search in Rotated Sorted Array","search-in-rotated-sorted-array","M","l","Find the sorted half; check if the target lies in it."],
["Koko Eating Bananas","koko-eating-bananas","M","l","Binary search the speed; check total hours with ceil."],
["Capacity To Ship Packages Within D Days","capacity-to-ship-packages-within-d-days","M","t","Search capacity in [max(w), sum(w)]; greedy day counting."],
["Minimum Number of Days to Make m Bouquets","minimum-number-of-days-to-make-m-bouquets","M","t","Search the day; count runs of k bloomed flowers."],
["Single Element in a Sorted Array","single-element-in-a-sorted-array","M","t","Pairs start at even indices before the single one; check mid's partner."],
["Time Based Key-Value Store","time-based-key-value-store","M","t","Per key, a list of timestamps (already sorted); find the last ≤ t."],
["Split Array Largest Sum","split-array-largest-sum","H","t","Binary search the max sum; greedy count how many pieces you need."],
["Median of Two Sorted Arrays","median-of-two-sorted-arrays","H","l","Binary search the partition of the smaller array; compare border elements."]
]
});
