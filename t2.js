window.T = window.T || [];
T.push({
id:"stack", n:"Stack, Queue & Monotonic Stack", s:"Stack", lvl:2, pre:["arrays"],
tag:"The most recent unfinished thing is the one you deal with next.",
plain:"A stack is a pile of plates: the last plate you put on is the first one you take off (LIFO, last in, first out). That's exactly what you need when things nest inside each other, like brackets in <code>{[()]}</code>: the most recent opening bracket must close first. Its smarter cousin, the <b>monotonic stack</b>, finds the \"next greater\" or \"next smaller\" element for every item in one pass. That's what turns many scary O(n²) problems into O(n).",
when:["Matching or nesting: brackets, tags, decoding <code>3[a2[c]]</code>.","Undo, backspace, \"the most recent\".","\"Next greater element\", \"next warmer day\", \"previous smaller\", spans.","Evaluating expressions (calculator problems, reverse Polish notation).","Areas of bars and rectangles (histograms)."],
ideas:[
["Matching pairs","Push openers. On a closer, the top of the stack must be its partner, otherwise it's invalid. At the end the stack must be empty."],
["Monotonic stack: next greater element","Keep a stack whose values decrease from bottom to top. When a new number arrives that is bigger than the top, pop the top: <b>this new number is its next greater element</b>. Keep popping while that's true, then push. Each element is pushed once and popped once, so it's O(n) total."],
["Store indices, not values","Push indices so you can compute distances (Daily Temperatures: answer = i − poppedIndex) and still read values through the array."],
["Boundaries from the pop moment","Largest Rectangle in Histogram: with an increasing stack, when a bar is popped, the current index is its right boundary and the new top of the stack is its left boundary. Width = right − left − 1. Push a final 0-height bar to flush everything."],
["Stack of pairs for extra info","Min Stack stores (value, minimum so far) on each entry, so getMin is O(1). Decode String stores (string so far, repeat count) when it sees '['."],
["Queues and deques","A queue is first in, first out: the backbone of BFS. A deque adds and removes from both ends, used for sliding window maximum. In JS, avoid <code>shift()</code> (O(n)); use an array with a moving head index."]
],
code:"// Monotonic stack: days until a warmer temperature\nfunction dailyTemperatures(t) {\n  const ans = new Array(t.length).fill(0);\n  const stack = []; // indices, temperatures decreasing\n  for (let i = 0; i < t.length; i++) {\n    while (stack.length && t[i] > t[stack[stack.length - 1]]) {\n      const j = stack.pop();\n      ans[j] = i - j; // i is j's next warmer day\n    }\n    stack.push(i);\n  }\n  return ans;\n}\n\n// Largest rectangle in histogram\nfunction largestRectangleArea(h) {\n  const stack = []; let best = 0;\n  for (let i = 0; i <= h.length; i++) {\n    const cur = i === h.length ? 0 : h[i]; // sentinel flushes the stack\n    while (stack.length && cur < h[stack[stack.length - 1]]) {\n      const height = h[stack.pop()];\n      const left = stack.length ? stack[stack.length - 1] : -1;\n      best = Math.max(best, height * (i - left - 1));\n    }\n    stack.push(i);\n  }\n  return best;\n}",
cx:[["Push / pop / peek","O(1)"],["Monotonic stack over n items","O(n) total"],["Queue with head index (JS)","O(1) per op"],["Histogram / next-greater problems","O(n) time, O(n) space"]],
traps:["Popping or peeking an empty stack. Always check length first.","Forgetting to flush the stack at the end (the sentinel trick fixes this).","Strict vs non-strict comparison with duplicates. In Sum of Subarray Minimums, use &lt; on one side and ≤ on the other or you double count.","Using <code>arr.shift()</code> for queues in JS."],
tip:"When you see \"next greater\" or \"previous smaller\", say \"monotonic stack, each element pushed and popped once, so O(n)\". The amortized argument is what they want to hear.",
q:[
["Valid Parentheses","valid-parentheses","E","l","Push openers; each closer must match the top."],
["Implement Queue using Stacks","implement-queue-using-stacks","E","m","In-stack and out-stack; refill out only when it's empty (amortized O(1))."],
["Next Greater Element I","next-greater-element-i","E","m","Monotonic stack over nums2, store answers in a map."],
["Min Stack","min-stack","M","l","Store (value, current min) pairs."],
["Evaluate Reverse Polish Notation","evaluate-reverse-polish-notation","M","m","Numbers push; operators pop two (watch the order) and push the result. Truncate division."],
["Daily Temperatures","daily-temperatures","M","m","Decreasing stack of indices; answer = i − j on pop."],
["Online Stock Span","online-stock-span","M","m","Stack of (price, span); pop and add spans while price ≥ top."],
["Car Fleet","car-fleet","M","t","Sort by position descending; compute arrival times; a new fleet forms when a time is greater than the top."],
["Asteroid Collision","asteroid-collision","M","t","Only a right-mover on the stack meeting a left-mover collides."],
["Decode String","decode-string","M","t","On '[' push (current string, count); on ']' pop and repeat."],
["Remove K Digits","remove-k-digits","M","t","Increasing stack: pop bigger digits while k > 0. Strip leading zeros."],
["Basic Calculator II","basic-calculator-ii","M","t","Push signed numbers; apply * and / immediately with the top; sum at the end."],
["Sum of Subarray Minimums","sum-of-subarray-minimums","M","t","For each element: (distance to previous smaller) × (distance to next smaller). Mind duplicates."],
["Largest Rectangle in Histogram","largest-rectangle-in-histogram","H","l","Increasing stack; width from the pop moment; sentinel 0 at the end."],
["Maximal Rectangle","maximal-rectangle","H","l","Each row builds a histogram of heights; run Largest Rectangle on each."],
["Basic Calculator","basic-calculator","H","t","Running result and sign; on '(' push (result, sign) and reset."]
]
});

T.push({
id:"linked-list", n:"Linked List", s:"Linked list", lvl:3, pre:["two-pointers"],
tag:"Nodes and arrows. Every problem is about rewiring arrows without losing any.",
plain:"A linked list is a treasure hunt: each node holds a value and a note saying where the next node is. You can't jump to node 500; you have to walk there. But inserting or removing in the middle is just changing a couple of arrows, no shifting of elements. Interview problems here are less about clever algorithms and more about <b>pointer discipline</b>: changing arrows in the right order without losing part of the list.",
when:["The input is a <code>ListNode</code>.","You need O(1) insert/delete when you already hold the node (LRU cache).","Cycle detection, finding the middle, or the k-th from the end.","Merging or splitting sorted sequences."],
ideas:[
["The dummy node","Create <code>dummy = new ListNode(0, head)</code> and work from there. Deleting or inserting at the head stops being a special case. Return <code>dummy.next</code>."],
["Reverse in place","Three pointers: prev, cur, next. Save next, point cur back to prev, move both forward. Memorize it until you can write it half asleep; it's a building block for half the list problems."],
["Fast and slow pointers","Slow moves 1, fast moves 2. When fast reaches the end, slow is in the middle. If there's a cycle, they meet inside it. To find where the cycle <b>starts</b>, reset one pointer to head and move both one step at a time: they meet at the entrance (Floyd's algorithm)."],
["Gap pointers","For the n-th node from the end, move fast n steps ahead first, then move both until fast hits the end. One pass."],
["Split, reverse, merge","Reorder List and Palindrome Linked List: find the middle, reverse the second half, then weave or compare the halves. Three small tools combined."],
["Hash map + doubly linked list = LRU cache","The map gives O(1) access to any node; the doubly linked list keeps usage order with O(1) move-to-front and remove-from-back. A top-5 interview question on its own."]
],
code:"function ListNode(val, next = null) { this.val = val; this.next = next; }\n\n// Reverse a list\nfunction reverseList(head) {\n  let prev = null, cur = head;\n  while (cur) {\n    const next = cur.next; // save before breaking the arrow\n    cur.next = prev;\n    prev = cur;\n    cur = next;\n  }\n  return prev;\n}\n\n// Middle node (second middle for even length)\nfunction middle(head) {\n  let slow = head, fast = head;\n  while (fast && fast.next) { slow = slow.next; fast = fast.next.next; }\n  return slow;\n}\n\n// Start of a cycle (Floyd)\nfunction detectCycle(head) {\n  let slow = head, fast = head;\n  while (fast && fast.next) {\n    slow = slow.next; fast = fast.next.next;\n    if (slow === fast) {\n      let p = head;\n      while (p !== slow) { p = p.next; slow = slow.next; }\n      return p;\n    }\n  }\n  return null;\n}",
cx:[["Access k-th node","O(k)"],["Insert / delete with node in hand","O(1)"],["Reverse / middle / cycle check","O(n) time, O(1) space"],["LRU get / put","O(1)"]],
traps:["Losing the rest of the list by overwriting <code>cur.next</code> before saving it.","Null checks: <code>fast.next.next</code> crashes if fast.next is null. The loop condition is <code>fast && fast.next</code>.","Forgetting to cut a list (set <code>.next = null</code>) after splitting, which creates accidental cycles.","Returning head instead of <code>dummy.next</code> after the head changed."],
tip:"Draw boxes and arrows before coding, even in an online round. Narrate: \"I save next, flip the arrow, move forward.\" Interviewers forgive a typo; they don't forgive a lost list.",
q:[
["Reverse Linked List","reverse-linked-list","E","l","prev / cur / next. Also try the recursive version."],
["Merge Two Sorted Lists","merge-two-sorted-lists","E","m","Dummy node; attach the smaller head each step."],
["Linked List Cycle","linked-list-cycle","E","m","Fast and slow; they meet if there is a cycle."],
["Middle of the Linked List","middle-of-the-linked-list","E","m","Slow 1 step, fast 2 steps."],
["Palindrome Linked List","palindrome-linked-list","E","m","Middle, reverse the second half, compare."],
["Intersection of Two Linked Lists","intersection-of-two-linked-lists","E","m","Walk A then B, and B then A; they meet at the intersection or both hit null."],
["Remove Nth Node From End of List","remove-nth-node-from-end-of-list","M","m","Dummy + gap pointers: fast moves n + 1 ahead."],
["Reorder List","reorder-list","M","m","Middle, reverse the second half, weave."],
["Add Two Numbers","add-two-numbers","M","m","Walk both with a carry; keep going while either list or carry remains."],
["Linked List Cycle II","linked-list-cycle-ii","M","t","After the meeting point, reset one pointer to head; step both by 1."],
["Copy List with Random Pointer","copy-list-with-random-pointer","M","t","Map old → new, or interleave copies inside the list for O(1) space."],
["Find the Duplicate Number","find-the-duplicate-number","M","t","Treat i → nums[i] as a linked list; Floyd finds the cycle entrance."],
["Rotate List","rotate-list","M","t","Get length, make it a ring, cut at length − k % length."],
["Reverse Linked List II","reverse-linked-list-ii","M","t","Walk to node left − 1, then reverse exactly right − left + 1 nodes."],
["Sort List","sort-list","M","t","Merge sort: split with fast/slow, sort both halves, merge."],
["LRU Cache","lru-cache","M","l","Map + doubly linked list with dummy head and tail."],
["Merge k Sorted Lists","merge-k-sorted-lists","H","l","Min-heap of heads, or merge lists in pairs (divide and conquer)."],
["Reverse Nodes in k-Group","reverse-nodes-in-k-group","H","l","Check k nodes exist, reverse them, reconnect, repeat."]
]
});

T.push({
id:"recursion", n:"Recursion & Backtracking", s:"Recursion", lvl:4, pre:["stack","linked-list"],
tag:"Trust a smaller copy of yourself. Choose, explore, un-choose.",
plain:"Recursion means solving a problem by trusting that the same function already works on a smaller version of it. You only decide two things: when to stop (the base case) and how to use the smaller answer. <b>Backtracking</b> is recursion used to explore every possibility, like walking a maze: take a path, go as deep as you can, and when you hit a dead end, step back and try the next path. Every \"generate all combinations / permutations / valid arrangements\" question lives here, and it's the foundation for trees, graphs and DP.",
when:["\"Return all subsets / permutations / combinations / partitions\".","\"Generate all valid ...\" (parentheses, IP addresses, words on a board).","Constraint puzzles: N-Queens, Sudoku.","n is small (around 20 or less), so exponential time is acceptable."],
ideas:[
["Three questions for any recursion","1) What's the smallest input I can answer directly? (base case) 2) What smaller problem do I call myself on? 3) How do I combine that answer into mine? Then take the leap of faith: assume the call works, don't trace it all in your head."],
["The backtracking template","<b>Choose</b> an option (push it onto the path), <b>explore</b> (recurse), <b>un-choose</b> (pop it). The un-choose step is what lets one shared path array represent every branch."],
["Subsets, combinations, permutations","Subsets: each element is either in or out (2ⁿ results). Combinations: loop from a <code>start</code> index so you never pick earlier elements again, which prevents [1,2] and [2,1] both appearing. Permutations: every position can take any unused element, tracked with a <code>used[]</code> array (n! results)."],
["Handling duplicates in the input","Sort first. Then, at the same depth, skip a value equal to the previous one: <code>if (i &gt; start && a[i] === a[i − 1]) continue</code>. This kills duplicate results without needing a set."],
["Reuse vs no reuse","Combination Sum (reuse allowed) recurses with <code>i</code>; Combination Sum II (each used once) recurses with <code>i + 1</code>. One character, different problem."],
["Pruning is what makes it pass","Stop exploring as soon as a branch can't succeed: the sum already exceeds the target, the board is invalid, the remaining letters can't fit. With sorted input you can <code>break</code> instead of <code>continue</code>."]
],
code:"// Template: combinations / subsets with backtracking\nfunction subsetsWithDup(nums) {\n  nums.sort((a, b) => a - b);\n  const res = [], path = [];\n  function dfs(start) {\n    res.push([...path]);           // record a COPY\n    for (let i = start; i < nums.length; i++) {\n      if (i > start && nums[i] === nums[i - 1]) continue; // skip dup at same depth\n      path.push(nums[i]);           // choose\n      dfs(i + 1);                   // explore (i + 1: no reuse)\n      path.pop();                   // un-choose\n    }\n  }\n  dfs(0);\n  return res;\n}\n\n// Permutations with a used[] array\nfunction permute(nums) {\n  const res = [], path = [], used = new Array(nums.length).fill(false);\n  (function dfs() {\n    if (path.length === nums.length) return res.push([...path]);\n    for (let i = 0; i < nums.length; i++) {\n      if (used[i]) continue;\n      used[i] = true; path.push(nums[i]);\n      dfs();\n      used[i] = false; path.pop();\n    }\n  })();\n  return res;\n}",
cx:[["Subsets","O(2ⁿ · n)"],["Permutations","O(n! · n)"],["Combinations of size k","O(C(n, k) · k)"],["Recursion stack","O(depth)"]],
traps:["Pushing <code>path</code> instead of <code>[...path]</code>. Every result ends up as the same empty array.","Forgetting to undo state (pop, unmark used, restore the board cell).","Mixing up i and i + 1 for reuse rules.","No base case, or a base case that's never reached: stack overflow."],
tip:"Draw the recursion tree for a tiny input (like [1,2,3]) before coding. It shows the interviewer your structure and catches duplicate bugs early.",
q:[
["Subsets","subsets","M","m","Include / exclude, or loop from start and record at every node."],
["Subsets II","subsets-ii","M","m","Sort + skip duplicates at the same depth."],
["Permutations","permutations","M","l","used[] array; record when the path is full."],
["Permutations II","permutations-ii","M","t","Sort; skip if nums[i] == nums[i − 1] and the previous one is unused."],
["Combination Sum","combination-sum","M","m","Recurse with i (reuse allowed); prune when the sum exceeds target."],
["Combination Sum II","combination-sum-ii","M","m","Sort, recurse with i + 1, skip dups at the same depth."],
["Letter Combinations of a Phone Number","letter-combinations-of-a-phone-number","M","m","Depth = digit index; loop over that digit's letters."],
["Generate Parentheses","generate-parentheses","M","l","Add '(' while open < n; add ')' while close < open."],
["Pow(x, n)","powx-n","M","m","Fast power: x^n = (x^(n/2))². Handle negative n."],
["Palindrome Partitioning","palindrome-partitioning","M","t","At each start, try every end where s[start..end] is a palindrome."],
["Word Search","word-search","M","t","DFS from each cell; mark visited by changing the cell; restore it after."],
["Restore IP Addresses","restore-ip-addresses","M","t","4 parts, each 1–3 digits, ≤ 255, no leading zeros."],
["Partition to K Equal Sum Subsets","partition-to-k-equal-sum-subsets","M","t","Fill buckets one at a time; sort descending; skip identical empty buckets."],
["N-Queens","n-queens","H","l","Row by row; sets for columns, r − c and r + c diagonals."],
["Sudoku Solver","sudoku-solver","H","l","Find an empty cell, try 1–9 that are valid, recurse, undo on failure."]
]
});

T.push({
id:"trees", n:"Binary Trees", s:"Trees", lvl:5, pre:["recursion"],
tag:"Ask your children, combine, report to your parent.",
plain:"A binary tree is a family tree turned upside down: one root at the top, and every node has at most two children, left and right. Almost every tree problem becomes simple once you ask three questions at a node: <b>what does my left child tell me, what does my right child tell me, and what do I report to my parent?</b> Recursion does the rest. Trees are the most common medium-level topic at big tech, so this is where you build real confidence.",
when:["The input is a <code>TreeNode</code>.","Hierarchical data: folders, org charts, comments with replies.","Level by level questions: \"right side view\", \"level averages\", \"zigzag\".","Paths from root to leaf, or between any two nodes."],
ideas:[
["The four traversals","Preorder (node, left, right): copy or serialize a tree. Inorder (left, node, right): gives sorted order in a BST. Postorder (left, right, node): children answer before the parent, perfect for heights and sizes. Level order (BFS with a queue): anything \"per level\"."],
["Top-down vs bottom-up","Top-down passes information <b>down</b> as parameters (current path sum, max value so far for Count Good Nodes). Bottom-up <b>returns</b> information up (height, is-balanced, subtree sum). Decide which one before you write code."],
["Return one thing, record another","Diameter and Max Path Sum: a node returns the best <b>single</b> branch to its parent (a path can't fork upward), but updates a global answer with left + right + itself (the path that bends at this node). This pattern solves a whole family of Hard problems."],
["Level-order with level size","In BFS, read <code>size = queue.length</code> at the start of each level and pop exactly that many. Now you know where each level begins and ends: right side view, zigzag, averages."],
["Lowest Common Ancestor","If the node is null, p or q, return it. Recurse left and right. If both sides return something, this node is the LCA; otherwise pass up whichever side found something."],
["Build a tree from traversals","Preorder tells you the root; its position in inorder splits the left and right subtrees. Store inorder indices in a map so each lookup is O(1)."]
],
code:"function TreeNode(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; }\n\n// Bottom-up: height, while recording the diameter\nfunction diameterOfBinaryTree(root) {\n  let best = 0;\n  function height(node) {\n    if (!node) return 0;\n    const l = height(node.left), r = height(node.right);\n    best = Math.max(best, l + r);  // path bending at this node\n    return 1 + Math.max(l, r);      // single branch for the parent\n  }\n  height(root);\n  return best;\n}\n\n// Level order (BFS) with a head index instead of shift()\nfunction levelOrder(root) {\n  if (!root) return [];\n  const res = [], q = [root];\n  let head = 0;\n  while (head < q.length) {\n    const size = q.length - head, level = [];\n    for (let i = 0; i < size; i++) {\n      const node = q[head++];\n      level.push(node.val);\n      if (node.left) q.push(node.left);\n      if (node.right) q.push(node.right);\n    }\n    res.push(level);\n  }\n  return res;\n}",
cx:[["Any full traversal","O(n) time"],["Recursion stack","O(h): log n if balanced, n if skewed"],["BFS queue","O(width), up to n/2"],["Build from pre + inorder with map","O(n)"]],
traps:["Mixing up height (counted from the bottom) and depth (counted from the root).","Missing the null base case, or returning the wrong value for null (0 for height, −Infinity for max path sum in some setups).","Max Path Sum: a negative branch should be dropped, so use max(0, branch).","Deep skewed trees can overflow the recursion stack; mention iterative DFS as a fallback."],
tip:"Before coding, say what each recursive call returns in one sentence: \"height(node) returns the number of nodes on the longest path down.\" Half of tree bugs come from not being clear on this.",
q:[
["Binary Tree Inorder Traversal","binary-tree-inorder-traversal","E","m","Recursive first, then iterative with a stack."],
["Maximum Depth of Binary Tree","maximum-depth-of-binary-tree","E","m","1 + max(left, right)."],
["Invert Binary Tree","invert-binary-tree","E","l","Swap children, recurse."],
["Same Tree","same-tree","E","m","Both null, or equal values and same subtrees."],
["Symmetric Tree","symmetric-tree","E","m","mirror(a.left, b.right) and mirror(a.right, b.left)."],
["Diameter of Binary Tree","diameter-of-binary-tree","E","l","Return height, record left + right."],
["Balanced Binary Tree","balanced-binary-tree","E","m","Return −1 for unbalanced so you check in one pass."],
["Subtree of Another Tree","subtree-of-another-tree","E","m","At each node, check sameTree(node, sub)."],
["Binary Tree Level Order Traversal","binary-tree-level-order-traversal","M","m","BFS with level size."],
["Binary Tree Right Side View","binary-tree-right-side-view","M","m","Last node of each BFS level."],
["Binary Tree Zigzag Level Order Traversal","binary-tree-zigzag-level-order-traversal","M","m","BFS; reverse every other level."],
["Count Good Nodes in Binary Tree","count-good-nodes-in-binary-tree","M","m","Pass down the max so far."],
["Path Sum II","path-sum-ii","M","m","Backtracking down the tree; record at leaves."],
["Lowest Common Ancestor of a Binary Tree","lowest-common-ancestor-of-a-binary-tree","M","l","If both sides return non-null, this node is the LCA."],
["Construct Binary Tree from Preorder and Inorder Traversal","construct-binary-tree-from-preorder-and-inorder-traversal","M","t","Preorder pointer for the root; inorder index map splits."],
["Flatten Binary Tree to Linked List","flatten-binary-tree-to-linked-list","M","t","Reverse postorder (right, left, node) with a prev pointer."],
["Path Sum III","path-sum-iii","M","t","Prefix sums on the root-to-node path with a hash map (backtrack the count)."],
["All Nodes Distance K in Binary Tree","all-nodes-distance-k-in-binary-tree","M","t","Add parent pointers, then BFS from the target."],
["Maximum Width of Binary Tree","maximum-width-of-binary-tree","M","t","Index nodes as 2i and 2i + 1; normalize per level to avoid overflow."],
["Binary Tree Maximum Path Sum","binary-tree-maximum-path-sum","H","l","Return node + max(0, best branch); record node + left + right."],
["Serialize and Deserialize Binary Tree","serialize-and-deserialize-binary-tree","H","l","Preorder with null markers; read back with a pointer."],
["Vertical Order Traversal of a Binary Tree","vertical-order-traversal-of-a-binary-tree","H","t","Collect (col, row, val), sort, group by column."]
]
});

T.push({
id:"bst", n:"Binary Search Trees", s:"BST", lvl:6, pre:["trees"],
tag:"Left is smaller, right is bigger, at every node. A sorted list you can walk.",
plain:"A binary search tree is a binary tree with one rule that holds at <b>every</b> node: everything in the left subtree is smaller, everything in the right subtree is bigger. That makes it a sorted collection you can search like binary search: at each node, go left or right. Read it inorder and you get the values in sorted order, which is the key that unlocks most BST questions.",
when:["The problem says the tree is a BST.","You need sorted order, the k-th smallest, floor/ceiling, or a range of values.","Validating or repairing ordering."],
ideas:[
["Inorder = sorted","Inorder traversal of a BST visits values in increasing order. Kth Smallest, Validate BST, Recover BST and Two Sum IV all fall out of this."],
["Validate with a range, not just parents","Checking only <code>left.val &lt; node.val &lt; right.val</code> is wrong: a node deep in the left subtree must also be smaller than every ancestor it sits left of. Pass down (low, high) bounds, or check that inorder is strictly increasing."],
["Search and insert in O(h)","Compare and go left or right. Insertion always ends at a null spot. h is log n for a balanced tree and n for a skewed one."],
["Delete has three cases","Leaf: just remove. One child: replace with that child. Two children: copy the inorder successor (smallest in the right subtree) into the node, then delete that successor."],
["LCA in a BST","If both p and q are smaller, go left; both bigger, go right; otherwise the current node is where they split: that's the LCA."],
["Controlled inorder with a stack","BST Iterator: push the whole left spine; next() pops one, then pushes the left spine of its right child. Uses O(h) memory and O(1) amortized per call."],
["Balanced BSTs in real languages","Java's TreeMap/TreeSet and C++'s std::set/map are balanced BSTs with floor, ceiling and range queries in O(log n). JavaScript has none, so mention a sorted array with binary search, or a heap, as the alternative."]
],
code:"// Validate BST with bounds\nfunction isValidBST(node, low = -Infinity, high = Infinity) {\n  if (!node) return true;\n  if (node.val <= low || node.val >= high) return false;\n  return isValidBST(node.left, low, node.val) &&\n         isValidBST(node.right, node.val, high);\n}\n\n// Kth smallest: iterative inorder, stop early\nfunction kthSmallest(root, k) {\n  const stack = [];\n  let node = root;\n  while (node || stack.length) {\n    while (node) { stack.push(node); node = node.left; }\n    node = stack.pop();\n    if (--k === 0) return node.val;\n    node = node.right;\n  }\n}",
cx:[["Search / insert / delete","O(h)"],["Balanced tree height","O(log n)"],["Skewed tree height","O(n)"],["Inorder traversal","O(n)"]],
traps:["Validating only against the immediate parent.","Using 0 or Number.MIN_VALUE as bounds (in JS, MIN_VALUE is the smallest <b>positive</b> number). Use ±Infinity or null.","Forgetting what the problem says about duplicates.","Assuming O(log n) when the tree isn't guaranteed to be balanced."],
tip:"When a question says BST, say out loud \"inorder gives sorted order\" and check whether that alone solves it. Very often it does.",
q:[
["Search in a Binary Search Tree","search-in-a-binary-search-tree","E","m","Go left or right by comparison."],
["Convert Sorted Array to Binary Search Tree","convert-sorted-array-to-binary-search-tree","E","m","The middle element is the root; recurse on the halves."],
["Two Sum IV - Input is a BST","two-sum-iv-input-is-a-bst","E","t","Set while traversing, or inorder array + two pointers."],
["Insert into a Binary Search Tree","insert-into-a-binary-search-tree","M","m","Walk to the null spot and attach."],
["Delete Node in a BST","delete-node-in-a-bst","M","m","Three cases; two children → inorder successor."],
["Validate Binary Search Tree","validate-binary-search-tree","M","l","Pass (low, high) bounds down."],
["Kth Smallest Element in a BST","kth-smallest-element-in-a-bst","M","l","Iterative inorder; stop at the k-th pop."],
["Lowest Common Ancestor of a Binary Search Tree","lowest-common-ancestor-of-a-binary-search-tree","M","m","Walk down until p and q split."],
["Binary Search Tree Iterator","binary-search-tree-iterator","M","t","Stack of the left spine; push the right child's left spine after each pop."],
["Construct Binary Search Tree from Preorder Traversal","construct-binary-search-tree-from-preorder-traversal","M","t","Recursive with an upper bound and a shared index: O(n)."],
["Recover Binary Search Tree","recover-binary-search-tree","M","t","Inorder: find the two places where prev > cur, swap the first and last offenders."]
]
});

T.push({
id:"heap", n:"Heaps & Priority Queues", s:"Heaps", lvl:6, pre:["trees"],
tag:"Always know the smallest (or biggest) item, instantly.",
plain:"A heap is a priority queue. Think of a hospital emergency room: the most urgent patient is seen next, no matter who arrived first. A heap gives you the smallest (min-heap) or largest (max-heap) item in O(1), and adding or removing an item costs O(log n). Whenever a problem keeps asking \"what's the best one right now?\" while items keep arriving, a heap is the tool.",
when:["\"Top K\", \"K-th largest / smallest\", \"K closest\".","Merging K sorted lists or arrays.","Scheduling: always pick the next task by priority or earliest end time.","Running median of a stream.","Shortest paths with weights (Dijkstra)."],
ideas:[
["Top K largest → min-heap of size K","Counter-intuitive but crucial: keep a <b>min</b>-heap of size K. When it grows past K, pop the smallest. What's left are the K largest, and the top of the heap is the K-th largest. Cost: O(n log K) instead of sorting everything."],
["Two heaps for the median","A max-heap holds the smaller half, a min-heap holds the bigger half. Keep their sizes equal (or off by one). The median is at the top(s). Each insert is O(log n)."],
["K-way merge","Push the first element of each list. Pop the smallest, add it to the answer, push the next element from the same list. O(N log K)."],
["Greedy plus heap","Task Scheduler, Reorganize String, IPO: at each step, greedily take the best available option from a heap, and put things back when they become available again."],
["How it's stored","A heap is a complete binary tree kept in an array: the children of index i are at 2i + 1 and 2i + 2, the parent at floor((i − 1) / 2). Push = add at the end and bubble up; pop = move the last to the top and sink down."],
["Language notes","Python: heapq (min-heap; negate values for max). Java: PriorityQueue (min by default). C++: priority_queue is a <b>max</b>-heap by default. JavaScript has no heap: you write the small class below, and interviewers expect you to be able to."]
],
code:"// Minimal binary heap for JavaScript (pass a comparator)\nclass Heap {\n  constructor(cmp = (a, b) => a - b) { this.a = []; this.cmp = cmp; }\n  size() { return this.a.length; }\n  peek() { return this.a[0]; }\n  push(x) {\n    const a = this.a; a.push(x);\n    let i = a.length - 1;\n    while (i > 0) {\n      const p = (i - 1) >> 1;\n      if (this.cmp(a[i], a[p]) >= 0) break;\n      [a[i], a[p]] = [a[p], a[i]]; i = p;\n    }\n  }\n  pop() {\n    const a = this.a, top = a[0], last = a.pop();\n    if (a.length) {\n      a[0] = last;\n      let i = 0;\n      for (;;) {\n        const l = 2 * i + 1, r = l + 1;\n        let m = i;\n        if (l < a.length && this.cmp(a[l], a[m]) < 0) m = l;\n        if (r < a.length && this.cmp(a[r], a[m]) < 0) m = r;\n        if (m === i) break;\n        [a[i], a[m]] = [a[m], a[i]]; i = m;\n      }\n    }\n    return top;\n  }\n}\n\n// K-th largest: min-heap of size k\nfunction findKthLargest(nums, k) {\n  const h = new Heap();\n  for (const x of nums) { h.push(x); if (h.size() > k) h.pop(); }\n  return h.peek();\n}",
cx:[["peek","O(1)"],["push / pop","O(log n)"],["Build heap from n items","O(n)"],["Top K with a size-K heap","O(n log K)"],["Merge K lists (N total items)","O(N log K)"]],
traps:["Using a max-heap for \"K largest\" and then popping K times: it works but costs O(n log n) memory and time. The size-K min-heap is the expected answer.","C++ priority_queue is a max-heap; you need greater&lt;&gt; for a min-heap.","Comparators returning booleans instead of negative/zero/positive numbers.","Pushing stale entries and forgetting to skip them when popped (lazy deletion)."],
tip:"For Kth Largest, mention quickselect (average O(n)) after giving the heap answer. Knowing two approaches and their trade-offs is a strong signal.",
q:[
["Kth Largest Element in a Stream","kth-largest-element-in-a-stream","E","m","Min-heap of size k; the top is the answer."],
["Last Stone Weight","last-stone-weight","E","m","Max-heap; smash the two biggest, push the difference."],
["Kth Largest Element in an Array","kth-largest-element-in-an-array","M","l","Size-k min-heap, or quickselect."],
["K Closest Points to Origin","k-closest-points-to-origin","M","m","Max-heap of size k by squared distance."],
["Top K Frequent Words","top-k-frequent-words","M","m","Count, then heap with a tie-break on alphabetical order."],
["Sort Characters By Frequency","sort-characters-by-frequency","M","m","Count, then max-heap or bucket sort."],
["Task Scheduler","task-scheduler","M","t","Formula: (maxFreq − 1) × (n + 1) + count of max-frequency tasks, compared with the total."],
["Reorganize String","reorganize-string","M","t","Max-heap; place the most frequent char that isn't the previous one."],
["Find K Pairs with Smallest Sums","find-k-pairs-with-smallest-sums","M","t","Push (i, 0) for each i; pop and push (i, j + 1)."],
["Kth Smallest Element in a Sorted Matrix","kth-smallest-element-in-a-sorted-matrix","M","t","K-way merge of rows, or binary search on the value."],
["Single-Threaded CPU","single-threaded-cpu","M","t","Sort by enqueue time; heap of available tasks by (duration, index)."],
["Design Twitter","design-twitter","M","t","Merge the followees' recent tweets with a heap."],
["IPO","ipo","H","t","Sort by capital; push affordable projects to a max-heap of profit."],
["Find Median from Data Stream","find-median-from-data-stream","H","l","Two heaps, kept balanced."],
["Smallest Range Covering Elements from K Lists","smallest-range-covering-elements-from-k-lists","H","l","Heap of one element per list; track the current max; advance the min."]
]
});

T.push({
id:"tries", n:"Tries", s:"Tries", lvl:6, pre:["trees"],
tag:"A tree of letters. Words that share a prefix share a path.",
plain:"A trie (pronounced \"try\") is a tree where each edge is a letter. \"car\", \"cart\" and \"care\" all share the path c → a → r and only split at the end. That's how your phone's autocomplete works. Looking up a word or prefix costs O(length of the word), no matter how many words are stored. Tries show up less often than trees or graphs, but when they do (Word Search II, autocomplete), nothing else comes close.",
when:["Prefix questions: \"starts with\", autocomplete, search suggestions.","Searching many words at once, especially in a grid.","Replacing words by their shortest root in a dictionary.","Maximum XOR of two numbers (a trie over bits)."],
ideas:[
["The node","Each node has <code>children</code> (a map or an array of 26) and an <code>end</code> flag marking that a full word finishes here. Without the flag you can't tell \"car\" (a word) from \"ca\" (just a prefix)."],
["Insert, search, startsWith","Walk letter by letter, creating nodes on insert. search needs the final node's end flag; startsWith only needs the path to exist. All O(L)."],
["Wildcards with DFS","For '.', try every child at that position recursively (Design Add and Search Words)."],
["Many words in a grid","Word Search II: build a trie of all words, then DFS the grid once, following trie edges. Store the full word at its end node, and remove it once found to prune the search."],
["Binary trie for XOR","Insert numbers bit by bit from the highest bit. For each number, greedily walk the opposite bit when it exists: that maximizes the XOR."]
],
code:"class Trie {\n  constructor() { this.root = {}; }\n  insert(word) {\n    let node = this.root;\n    for (const c of word) node = node[c] || (node[c] = {});\n    node.end = true;\n  }\n  _walk(s) {\n    let node = this.root;\n    for (const c of s) { node = node[c]; if (!node) return null; }\n    return node;\n  }\n  search(word) { const n = this._walk(word); return !!(n && n.end); }\n  startsWith(prefix) { return this._walk(prefix) !== null; }\n}",
cx:[["Insert / search / startsWith","O(L)"],["Space","O(total characters)"],["Word Search II","roughly O(R·C·4·3^(L−1))"]],
traps:["Forgetting the end flag, so prefixes count as words.","Storing <code>end</code> as a key in a letter map: fine with single-character keys, but careful if your alphabet could include it. Use a separate field in classes.","Not pruning found words in Word Search II, which leads to TLE and duplicate results."],
tip:"If an interviewer asks about memory, mention that arrays of 26 are fast but wasteful for sparse tries, while maps are lean but slower. Trade-offs earn points.",
q:[
["Longest Common Prefix","longest-common-prefix","E","m","Vertical scan works; a trie is the extension."],
["Implement Trie (Prefix Tree)","implement-trie-prefix-tree","M","l","Children + end flag."],
["Design Add and Search Words Data Structure","design-add-and-search-words-data-structure","M","m","DFS over all children on '.'."],
["Replace Words","replace-words","M","m","Insert roots; for each word, stop at the first end flag."],
["Search Suggestions System","search-suggestions-system","M","m","Trie with up to 3 sorted words per node, or sort + binary search."],
["Map Sum Pairs","map-sum-pairs","M","t","Store a running sum at each node; adjust by the delta on overwrite."],
["Longest Word in Dictionary","longest-word-in-dictionary","M","t","Only walk through nodes that are themselves words."],
["Maximum XOR of Two Numbers in an Array","maximum-xor-of-two-numbers-in-an-array","M","t","Binary trie from bit 31 down; take the opposite bit when possible."],
["Word Search II","word-search-ii","H","l","Trie of words + one DFS over the grid; prune found words."],
["Palindrome Pairs","palindrome-pairs","H","l","Map of reversed words; split each word and check palindromic parts."]
]
});
