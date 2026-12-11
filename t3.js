window.T = window.T || [];
T.push({
id:"graphs", n:"Graphs: BFS, DFS & Topological Sort", s:"Graphs", lvl:6, pre:["trees"],
tag:"Things and connections. Grids, maps, networks and dependencies are all graphs.",
plain:"A graph is just <b>things</b> (nodes) and <b>connections</b> (edges): cities and roads, people and friendships, courses and prerequisites. A tree is a graph with no cycles; a grid is a graph where each cell connects to its four neighbours. Once you can turn a problem into nodes and edges, two tools solve most of it: <b>DFS</b> (go as deep as possible, then back up) and <b>BFS</b> (spread out level by level, like a ripple in water).",
when:["Islands, regions, connected areas in a grid.","\"Minimum number of steps / moves / transformations\" when every step costs the same: BFS.","Dependencies and order (\"take course A before B\"): topological sort.","Can you reach X from Y? Are these two things connected?","Copying or traversing a network of objects."],
ideas:[
["Represent the graph","Usually an adjacency list: <code>adj[u] = [v1, v2, ...]</code>, built from the edge list. For grids, don't build anything: use a directions array <code>[[1,0],[-1,0],[0,1],[0,-1]]</code> and check bounds."],
["DFS: go deep","Visit a node, mark it, recurse into each unvisited neighbour. Perfect for counting components (Number of Islands), flood fill, and checking reachability."],
["BFS: shortest path when every edge costs 1","BFS explores in rings: everything 1 step away, then 2 steps, and so on. The first time you reach a node is the shortest way to reach it. Track the level just like tree level-order."],
["Multi-source BFS","Rotting Oranges, 01 Matrix: put <b>all</b> starting points in the queue at once (time 0). The ripple then spreads from all of them together. Much faster than running BFS from each one."],
["Mark visited when you push","In BFS, mark a node visited the moment you add it to the queue, not when you pop it. Otherwise the same node gets queued many times."],
["Topological sort (Kahn's algorithm)","Count incoming edges (indegree). Start with every node whose indegree is 0, pop one, \"remove\" its outgoing edges, and push any neighbour whose indegree drops to 0. If you processed fewer than n nodes, there's a cycle, so no valid order exists."],
["Cycle detection","Undirected: during DFS, meeting a visited node that isn't your parent means a cycle. Directed: use three states (unvisited, visiting, done); reaching a \"visiting\" node means a cycle."],
["Think in reverse","Pacific Atlantic Water Flow and Surrounded Regions get easy when you start from the borders and spread inward, instead of trying each cell outward."]
],
code:"// Number of islands (DFS on a grid)\nfunction numIslands(grid) {\n  const R = grid.length, C = grid[0].length;\n  let count = 0;\n  function sink(r, c) {\n    if (r < 0 || c < 0 || r >= R || c >= C || grid[r][c] !== '1') return;\n    grid[r][c] = '0'; // mark visited\n    sink(r + 1, c); sink(r - 1, c); sink(r, c + 1); sink(r, c - 1);\n  }\n  for (let r = 0; r < R; r++)\n    for (let c = 0; c < C; c++)\n      if (grid[r][c] === '1') { count++; sink(r, c); }\n  return count;\n}\n\n// Course Schedule II (Kahn's topological sort)\nfunction findOrder(n, prereqs) {\n  const adj = Array.from({ length: n }, () => []);\n  const indeg = new Array(n).fill(0);\n  for (const [a, b] of prereqs) { adj[b].push(a); indeg[a]++; }\n  const q = [], order = [];\n  for (let i = 0; i < n; i++) if (indeg[i] === 0) q.push(i);\n  for (let head = 0; head < q.length; head++) {\n    const u = q[head];\n    order.push(u);\n    for (const v of adj[u]) if (--indeg[v] === 0) q.push(v);\n  }\n  return order.length === n ? order : []; // fewer = cycle\n}",
cx:[["BFS / DFS on an adjacency list","O(V + E)"],["Grid BFS / DFS","O(R · C)"],["Topological sort","O(V + E)"],["Visited set","O(V)"]],
traps:["Marking visited too late in BFS, so nodes are queued many times.","Recursive DFS on a 1000 × 1000 grid can overflow the stack in JS; switch to an explicit stack or BFS.","Getting the edge direction wrong in prerequisites ([a, b] means b → a).","Modifying the input grid without saying so. Ask, or use a visited array."],
tip:"First sentence in any graph question: \"What are the nodes and what are the edges?\" Second: \"Is every step the same cost? Then BFS gives the shortest path.\"",
q:[
["Find if Path Exists in Graph","find-if-path-exists-in-graph","E","m","Build the adjacency list; BFS or DFS from source."],
["Flood Fill","flood-fill","E","m","DFS from the start cell; return early if the color is already the new color."],
["Number of Islands","number-of-islands","M","l","DFS/BFS from each unvisited '1', count the starts."],
["Max Area of Island","max-area-of-island","M","m","DFS returns the size of the region."],
["Clone Graph","clone-graph","M","m","Map old node → copy; DFS or BFS."],
["Rotting Oranges","rotting-oranges","M","l","Multi-source BFS from all rotten oranges; count the levels."],
["01 Matrix","01-matrix","M","m","Multi-source BFS from every 0."],
["Course Schedule","course-schedule","M","l","Kahn's algorithm: is the processed count n?"],
["Course Schedule II","course-schedule-ii","M","m","Kahn's algorithm, return the order."],
["Pacific Atlantic Water Flow","pacific-atlantic-water-flow","M","m","Reverse: DFS uphill from each ocean's border; intersect."],
["Surrounded Regions","surrounded-regions","M","m","Mark 'O's connected to the border as safe; flip the rest."],
["Is Graph Bipartite?","is-graph-bipartite","M","m","2-color with BFS; a conflict means not bipartite."],
["Number of Provinces","number-of-provinces","M","m","Count connected components (DFS or Union-Find)."],
["Shortest Path in Binary Matrix","shortest-path-in-binary-matrix","M","t","BFS with 8 directions; check the start and end cells."],
["Open the Lock","open-the-lock","M","t","BFS over 4-digit states; deadends act as visited."],
["Find Eventual Safe States","find-eventual-safe-states","M","t","Three-color DFS, or Kahn's on the reversed graph."],
["Snakes and Ladders","snakes-and-ladders","M","t","BFS over squares; careful with the zigzag numbering."],
["Minimum Height Trees","minimum-height-trees","M","t","Peel leaves layer by layer; the last 1–2 nodes are the roots."],
["Word Ladder","word-ladder","H","l","BFS over words; neighbours via wildcard patterns like h*t."]
]
});

T.push({
id:"adv-graphs", n:"Union-Find, Dijkstra & MST", s:"Adv graphs", lvl:7, pre:["graphs","heap"],
tag:"The power tools: merge groups fast, handle weighted roads, connect everything cheaply.",
plain:"Once BFS and DFS feel natural, these are the upgrades. <b>Union-Find</b> merges groups and answers \"are these two in the same group?\" in nearly O(1). <b>Dijkstra</b> finds shortest paths when roads have different lengths (BFS can't handle that). <b>Minimum Spanning Tree</b> connects every node at the lowest total cost. They show up in harder rounds, and knowing them well is what separates a 25 LPA answer from a 50 LPA answer.",
when:["Groups keep merging and you keep asking \"connected?\": Union-Find.","Edges have weights (time, cost, effort) and you need the cheapest route: Dijkstra.","\"At most K stops\": Bellman-Ford style relaxation, K + 1 rounds.","\"Connect all points / cities with minimum cost\": MST (Kruskal or Prim).","Shortest paths between every pair of a small graph (V ≤ 400): Floyd–Warshall."],
ideas:[
["Union-Find (Disjoint Set Union)","Each node points to a parent; the root names the group. <code>find</code> walks to the root and flattens the path along the way (path compression). <code>union</code> attaches the smaller tree under the bigger (union by size). Together, each operation is almost O(1)."],
["What Union-Find is great at","Counting components, detecting the edge that creates a cycle (Redundant Connection), merging accounts by shared emails, and answering connectivity as edges arrive."],
["Dijkstra","A min-heap of (distance, node). Pop the closest unfinished node; for each edge, if going through it is shorter, update and push. Skip entries whose distance is outdated. Works only with <b>non-negative</b> weights."],
["Limited stops: Bellman-Ford rounds","Cheapest Flights Within K Stops: relax all edges K + 1 times, and in each round read distances from a <b>copy</b> of the previous round so a single round can't chain several flights."],
["Minimum Spanning Tree","Kruskal: sort edges by weight, add each one if it joins two different groups (Union-Find). Prim: grow from one node with a min-heap of crossing edges. Both give the same total cost."],
["Grids with weights","Path With Minimum Effort and Swim in Rising Water: Dijkstra where a path's cost is the max step along it, not the sum. Binary search + BFS also works."],
["Bridges (Tarjan)","Critical Connections: DFS with discovery times and low-link values. An edge u → v is a bridge if low[v] &gt; disc[u]."]
],
code:"// Union-Find with path compression + union by size\nclass DSU {\n  constructor(n) { this.p = [...Array(n).keys()]; this.sz = new Array(n).fill(1); }\n  find(x) { while (this.p[x] !== x) { this.p[x] = this.p[this.p[x]]; x = this.p[x]; } return x; }\n  union(a, b) {\n    a = this.find(a); b = this.find(b);\n    if (a === b) return false; // already connected\n    if (this.sz[a] < this.sz[b]) [a, b] = [b, a];\n    this.p[b] = a; this.sz[a] += this.sz[b];\n    return true;\n  }\n}\n\n// Dijkstra (uses the Heap class from the Heaps topic)\nfunction dijkstra(n, edges, src) { // edges: [u, v, w]\n  const adj = Array.from({ length: n }, () => []);\n  for (const [u, v, w] of edges) adj[u].push([v, w]);\n  const dist = new Array(n).fill(Infinity);\n  dist[src] = 0;\n  const pq = new Heap((a, b) => a[0] - b[0]);\n  pq.push([0, src]);\n  while (pq.size()) {\n    const [d, u] = pq.pop();\n    if (d > dist[u]) continue; // stale entry\n    for (const [v, w] of adj[u])\n      if (d + w < dist[v]) { dist[v] = d + w; pq.push([dist[v], v]); }\n  }\n  return dist;\n}",
cx:[["Union-Find find / union","≈ O(1) (inverse Ackermann)"],["Dijkstra with a heap","O((V + E) log V)"],["Bellman-Ford, K rounds","O(K · E)"],["Kruskal","O(E log E)"],["Floyd–Warshall","O(V³)"]],
traps:["Dijkstra with negative edge weights gives wrong answers.","Not skipping stale heap entries: correct but slow.","K-stops problems: relaxing in place lets one round use multiple edges. Use a copy.","Union-Find without path compression degrades to O(n) per find on long chains."],
tip:"If you're unsure between BFS and Dijkstra, say: \"Equal weights, BFS. Non-negative weights, Dijkstra. Negative weights, Bellman-Ford.\" That one line covers the whole decision.",
q:[
["Redundant Connection","redundant-connection","M","l","Union-Find: the first edge whose union fails is the answer."],
["Number of Operations to Make Network Connected","number-of-operations-to-make-network-connected","M","m","Need components − 1 cables, if edges ≥ n − 1."],
["Accounts Merge","accounts-merge","M","m","Union emails within an account; group by root."],
["Network Delay Time","network-delay-time","M","l","Dijkstra from k; answer is the max distance."],
["Min Cost to Connect All Points","min-cost-to-connect-all-points","M","m","Prim's with a heap, or O(n²) Prim on the dense graph."],
["Path With Minimum Effort","path-with-minimum-effort","M","m","Dijkstra where the cost is the max step."],
["Cheapest Flights Within K Stops","cheapest-flights-within-k-stops","M","l","Bellman-Ford for K + 1 rounds with a copy of distances."],
["Number of Ways to Arrive at Destination","number-of-ways-to-arrive-at-destination","M","t","Dijkstra + count ways when you tie the best distance; use mod."],
["Most Stones Removed with Same Row or Column","most-stones-removed-with-same-row-or-column","M","t","Union a stone's row with its column; answer = stones − components."],
["Satisfiability of Equality Equations","satisfiability-of-equality-equations","M","t","Union all '==' first, then check every '!='."],
["Find the City With the Smallest Number of Neighbors at a Threshold Distance","find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance","M","t","Floyd–Warshall, then count per city."],
["Swim in Rising Water","swim-in-rising-water","H","t","Dijkstra on max elevation along the path."],
["Making A Large Island","making-a-large-island","H","l","Label islands with their sizes; for each 0, sum the distinct neighbouring islands + 1."],
["Reconstruct Itinerary","reconstruct-itinerary","H","l","Hierholzer: DFS over sorted destinations, add to the route after exploring, reverse."],
["Critical Connections in a Network","critical-connections-in-a-network","H","l","Tarjan's bridges with low-link values."]
]
});

T.push({
id:"dp1", n:"Dynamic Programming I: 1D", s:"DP 1D", lvl:7, pre:["recursion"],
tag:"Recursion with a notebook. Never solve the same sub-question twice.",
plain:"Dynamic programming sounds scary, but it's just recursion with a notebook. If your brute-force recursion keeps solving the same sub-question again and again, write the answer down the first time and reuse it. Climbing Stairs: the ways to reach step n = ways(n − 1) + ways(n − 2). Naive recursion is O(2ⁿ); with a notebook it's O(n); and since you only need the last two values, it's O(1) space. That's the whole idea. The skill is defining the right state.",
when:["\"How many ways...\" (counting).","\"Minimum cost / maximum profit / longest / shortest\" with choices at each step.","\"Is it possible to...\" where greedy doesn't obviously work.","Your recursive solution has overlapping calls (the same arguments repeat).","Constraints around 10³–10⁴ that hint at O(n²) or O(n · something)."],
ideas:[
["The 5-step recipe","1) <b>State</b>: say in words what dp[i] means (e.g. \"max money robbing houses 0..i\"). 2) <b>Transition</b>: how dp[i] comes from smaller states. 3) <b>Base cases</b>. 4) <b>Order</b>: top-down with memo, or bottom-up filling a table. 5) <b>Optimize space</b> if you only look back a fixed amount."],
["Start top-down in interviews","Write the brute-force recursion, notice repeated arguments, add a memo. It's the most natural path and easy to explain. Then convert to bottom-up if asked."],
["Take or skip","House Robber: at house i, either rob it (dp[i − 2] + money) or skip it (dp[i − 1]). Many problems are this choice in disguise (Delete and Earn turns into House Robber)."],
["Unbounded choices","Coin Change: dp[amount] = 1 + min over coins of dp[amount − coin]. Start the table at Infinity, dp[0] = 0."],
["Splitting strings","Word Break and Decode Ways: dp[i] = can (or how many ways can) the first i characters be split. Look back at the last piece."],
["Longest Increasing Subsequence","O(n²): dp[i] = 1 + max dp[j] for j &lt; i with nums[j] &lt; nums[i]. O(n log n): keep a <code>tails</code> array and binary search where each number goes (patience sorting)."],
["State machines","Stock with cooldown: at each day you're in one of a few states (holding, just sold, resting). Write a transition for each state. Turns scary stock problems into a few lines."],
["Track both extremes","Maximum Product Subarray: a negative number flips the biggest into the smallest, so track the current max <b>and</b> min."]
],
code:"// House Robber: top-down with memo\nfunction robMemo(nums) {\n  const memo = new Map();\n  function best(i) {            // max money from houses i..end\n    if (i >= nums.length) return 0;\n    if (memo.has(i)) return memo.get(i);\n    const ans = Math.max(nums[i] + best(i + 2), best(i + 1));\n    memo.set(i, ans);\n    return ans;\n  }\n  return best(0);\n}\n\n// Same thing, bottom-up with O(1) space\nfunction rob(nums) {\n  let prev2 = 0, prev1 = 0;\n  for (const x of nums) [prev2, prev1] = [prev1, Math.max(prev1, prev2 + x)];\n  return prev1;\n}\n\n// Coin Change: fewest coins\nfunction coinChange(coins, amount) {\n  const dp = new Array(amount + 1).fill(Infinity);\n  dp[0] = 0;\n  for (let a = 1; a <= amount; a++)\n    for (const c of coins) if (c <= a) dp[a] = Math.min(dp[a], dp[a - c] + 1);\n  return dp[amount] === Infinity ? -1 : dp[amount];\n}\n\n// LIS in O(n log n)\nfunction lengthOfLIS(nums) {\n  const tails = [];\n  for (const x of nums) {\n    let lo = 0, hi = tails.length;\n    while (lo < hi) { const m = (lo + hi) >> 1; tails[m] < x ? lo = m + 1 : hi = m; }\n    tails[lo] = x;\n  }\n  return tails.length;\n}",
cx:[["1D DP over n states with O(1) transition","O(n)"],["Coin Change","O(amount × coins)"],["LIS (classic / optimized)","O(n²) / O(n log n)"],["Space with rolling variables","O(1)"]],
traps:["Wrong base case (dp[0] for counting is usually 1, for min-cost usually 0).","Initializing a min-problem table with 0 instead of Infinity.","Forgetting the −1 / \"impossible\" case.","Memo keys that collide when the state has two parts: use <code>i + ',' + j</code> or a 2D array."],
tip:"Never jump to the table. Say the state in plain words first: \"dp[i] is the fewest coins to make amount i.\" If you can say it clearly, the transition writes itself, and the interviewer sees your thinking.",
q:[
["Climbing Stairs","climbing-stairs","E","l","Fibonacci: ways(n) = ways(n − 1) + ways(n − 2)."],
["Fibonacci Number","fibonacci-number","E","m","Memo, then two variables."],
["Min Cost Climbing Stairs","min-cost-climbing-stairs","E","m","dp[i] = cost[i] + min(dp[i − 1], dp[i − 2])."],
["House Robber","house-robber","M","l","max(rob i + dp[i − 2], skip i → dp[i − 1])."],
["House Robber II","house-robber-ii","M","m","Circular: max(rob without the first, rob without the last)."],
["Coin Change","coin-change","M","l","dp[a] = 1 + min dp[a − c]; start at Infinity."],
["Decode Ways","decode-ways","M","m","One-digit and two-digit (10–26) looks back; '0' alone is invalid."],
["Word Break","word-break","M","l","dp[i] = some j with dp[j] and s[j..i] in the dictionary."],
["Longest Increasing Subsequence","longest-increasing-subsequence","M","l","O(n²) first, then tails + binary search."],
["Maximum Product Subarray","maximum-product-subarray","M","m","Track current max and min; swap them on a negative number."],
["Longest Palindromic Substring","longest-palindromic-substring","M","m","Expand around each center (2n − 1 centers)."],
["Palindromic Substrings","palindromic-substrings","M","m","Expand around centers and count."],
["Perfect Squares","perfect-squares","M","t","Coin Change with squares as the coins."],
["Delete and Earn","delete-and-earn","M","t","Sum points per value, then House Robber over values."],
["Best Time to Buy and Sell Stock with Cooldown","best-time-to-buy-and-sell-stock-with-cooldown","M","t","State machine: hold, sold, rest."],
["Number of Longest Increasing Subsequence","number-of-longest-increasing-subsequence","M","t","Track length and count per index."],
["Best Time to Buy and Sell Stock III","best-time-to-buy-and-sell-stock-iii","H","l","Four states: buy1, sell1, buy2, sell2."],
["Russian Doll Envelopes","russian-doll-envelopes","H","l","Sort by width ascending, height descending; LIS on heights."]
]
});

T.push({
id:"dp2", n:"Dynamic Programming II: 2D, Knapsack & Strings", s:"DP 2D", lvl:8, pre:["dp1"],
tag:"When one index isn't enough to say where you are, the table gets a second dimension.",
plain:"Some problems need two numbers to describe where you are: a row and a column in a grid, a position in each of two strings, or \"items considered so far\" plus \"capacity left\". Then the state becomes dp[i][j]. The recipe is exactly the same as 1D (state, transition, base, order, space); only the table is bigger. Edit Distance and LCS are the most famous interview DP questions of all time, and both are here.",
when:["Grids: paths, costs, squares.","Two strings: compare, match, transform, interleave.","Pick items with a budget or capacity (knapsack, subset sum, partition).","Ranges l..r where you choose a split or a \"last\" action (interval DP)."],
ideas:[
["Grid DP","dp[r][c] = grid value + best of (from top, from left). Unique Paths, Minimum Path Sum, Maximal Square (min of three neighbours + 1). Usually only the previous row is needed, so space drops to O(cols)."],
["Two-string DP (the LCS family)","dp[i][j] = answer for the first i chars of A and the first j chars of B. If A[i − 1] == B[j − 1], use dp[i − 1][j − 1]; otherwise combine dp[i − 1][j] and dp[i][j − 1]. Edit Distance adds a third option (replace) and costs 1 per operation."],
["0/1 knapsack","Each item can be taken once. dp[c] = can we reach capacity c (or best value). With a 1D array, loop capacity <b>backwards</b> so each item is used at most once. Partition Equal Subset Sum is knapsack with target = total / 2."],
["Unbounded knapsack and loop order","Items can be reused: loop capacity <b>forwards</b>. For counting, loop order decides the meaning: coins outside and amounts inside counts <b>combinations</b> (Coin Change II); amounts outside counts <b>permutations</b>."],
["Transform to a known problem","Target Sum (+/− signs) becomes \"count subsets with sum (total + target) / 2\". Spotting the transformation is the real skill."],
["Interval DP","dp[l][r] for a range, filled by increasing length. Burst Balloons: choose which balloon bursts <b>last</b> in (l, r), so its neighbours are fixed: dp[l][r] = max over k of dp[l][k] + dp[k][r] + a[l] · a[k] · a[r]."],
["Memoized DFS on a grid","Longest Increasing Path in a Matrix: no obvious fill order, so memoize DFS from each cell. Each cell is computed once: O(R · C)."]
],
code:"// Longest Common Subsequence\nfunction lcs(a, b) {\n  const m = a.length, n = b.length;\n  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));\n  for (let i = 1; i <= m; i++)\n    for (let j = 1; j <= n; j++)\n      dp[i][j] = a[i - 1] === b[j - 1]\n        ? dp[i - 1][j - 1] + 1\n        : Math.max(dp[i - 1][j], dp[i][j - 1]);\n  return dp[m][n];\n}\n\n// 0/1 knapsack as subset sum: Partition Equal Subset Sum\nfunction canPartition(nums) {\n  const total = nums.reduce((s, x) => s + x, 0);\n  if (total % 2) return false;\n  const target = total / 2;\n  const dp = new Array(target + 1).fill(false);\n  dp[0] = true;\n  for (const x of nums)\n    for (let c = target; c >= x; c--) // backwards: each item once\n      dp[c] = dp[c] || dp[c - x];\n  return dp[target];\n}",
cx:[["Grid DP","O(R · C), space O(C) with rolling rows"],["Two strings","O(m · n)"],["Knapsack","O(n · capacity)"],["Interval DP","O(n³)"]],
traps:["Off-by-one between the 1-indexed table and the 0-indexed strings (dp[i] uses a[i − 1]).","Knapsack loop direction: backwards for 0/1, forwards for unbounded.","Coin Change II loop order: coins on the outside, or you count permutations.","O(m · n) memory blowing up: keep only two rows."],
tip:"For two-string problems, draw the small table for \"abc\" vs \"ac\" on the whiteboard and fill three cells out loud. It proves the transition and makes the interviewer relax.",
q:[
["Unique Paths","unique-paths","M","m","dp[r][c] = top + left; one row is enough."],
["Unique Paths II","unique-paths-ii","M","m","Same, with 0 at obstacles."],
["Minimum Path Sum","minimum-path-sum","M","m","grid + min(top, left)."],
["Triangle","triangle","M","m","Bottom-up from the last row."],
["Longest Common Subsequence","longest-common-subsequence","M","l","Match → diagonal + 1; else max(top, left)."],
["Partition Equal Subset Sum","partition-equal-subset-sum","M","l","0/1 knapsack to total / 2, loop backwards."],
["Coin Change II","coin-change-ii","M","m","Coins outer loop for combinations."],
["Target Sum","target-sum","M","m","Count subsets with sum (total + target) / 2."],
["Maximal Square","maximal-square","M","m","1 + min(top, left, diagonal)."],
["Minimum Falling Path Sum","minimum-falling-path-sum","M","t","Each cell from three cells above."],
["Ones and Zeroes","ones-and-zeroes","M","t","2D knapsack over (zeros, ones), loop both backwards."],
["Interleaving String","interleaving-string","M","t","dp[i][j]: can s1[..i] and s2[..j] form s3[..i + j]."],
["Longest Palindromic Subsequence","longest-palindromic-subsequence","M","t","LCS of s and reversed s, or interval DP."],
["Edit Distance","edit-distance","M","l","Match → diagonal; else 1 + min(insert, delete, replace)."],
["Distinct Subsequences","distinct-subsequences","H","t","Match → dp[i − 1][j − 1] + dp[i − 1][j]; else dp[i − 1][j]."],
["Longest Increasing Path in a Matrix","longest-increasing-path-in-a-matrix","H","t","Memoized DFS from every cell."],
["Cherry Pickup II","cherry-pickup-ii","H","l","State (row, col1, col2): both robots move down together."],
["Wildcard Matching","wildcard-matching","H","l","'*' = dp[i][j − 1] (empty) or dp[i − 1][j] (eat a char)."],
["Regular Expression Matching","regular-expression-matching","H","l","'x*' = skip both (j − 2) or use it if x matches s[i − 1]."],
["Burst Balloons","burst-balloons","H","l","Interval DP: choose the LAST balloon to burst in (l, r)."]
]
});

T.push({
id:"greedy", n:"Greedy & Intervals", s:"Greedy", lvl:8, pre:["dp1"],
tag:"Take the best-looking choice now and never look back, but only when you can prove it.",
plain:"A greedy algorithm makes the choice that looks best right now and never reconsiders. When it works, it's the simplest and fastest solution possible. The catch: it only works when you can argue that the local best choice never ruins the final answer. Interval problems (meetings, bookings, balloons) are greedy's favourite playground, and they're asked constantly because they're easy to state and easy to get subtly wrong.",
when:["Intervals: merge, insert, remove overlaps, minimum rooms or arrows.","\"Minimum number of jumps / steps / refills to reach the end\".","Scheduling with deadlines or start/end times.","Sorting the input suddenly makes the answer obvious."],
ideas:[
["Prove it with an exchange argument","Suppose an optimal answer makes a different first choice than greedy. Swap in greedy's choice: if the answer doesn't get worse, greedy is safe. You don't need a formal proof in interviews, but saying this one sentence shows you know why it works."],
["Sort by start to merge","Merge Intervals: sort by start, then either extend the last merged interval (if they overlap) or start a new one."],
["Sort by end to pick the most","Non-overlapping Intervals and Burst Balloons with Arrows: sort by end time and keep picking the interval that ends earliest. It leaves the most room for everything else. Removals = total − kept."],
["Meeting rooms","How many rooms at once? Sort the starts and ends separately and sweep with two pointers, or keep a min-heap of end times. The peak overlap is the answer."],
["Farthest reach","Jump Game: track the farthest index reachable so far; if you ever stand beyond it, you're stuck. Jump Game II: treat each range of reachable indices as a BFS level and count levels."],
["Gas Station","If the total gas ≥ total cost, a solution exists. Walk once; whenever the tank goes negative, the start must be after this point, so reset."],
["Two passes","Candy: a left-to-right pass handles left neighbours, a right-to-left pass handles right neighbours; take the max of both."],
["When greedy fails, use DP","Coin Change with coins [1, 3, 4] and amount 6: greedy picks 4 + 1 + 1, but 3 + 3 is better. If you can find a counterexample, switch to DP."]
],
code:"// Merge intervals\nfunction merge(intervals) {\n  intervals.sort((a, b) => a[0] - b[0]);\n  const out = [];\n  for (const [s, e] of intervals) {\n    if (out.length && s <= out[out.length - 1][1])\n      out[out.length - 1][1] = Math.max(out[out.length - 1][1], e);\n    else out.push([s, e]);\n  }\n  return out;\n}\n\n// Minimum removals to make intervals non-overlapping\nfunction eraseOverlapIntervals(intervals) {\n  intervals.sort((a, b) => a[1] - b[1]); // earliest end first\n  let kept = 0, end = -Infinity;\n  for (const [s, e] of intervals)\n    if (s >= end) { kept++; end = e; }\n  return intervals.length - kept;\n}",
cx:[["Sort-based interval problems","O(n log n)"],["Jump Game / Gas Station","O(n)"],["Meeting rooms with a heap","O(n log n)"]],
traps:["Sorting by the wrong key (start vs end changes the answer).","Whether touching intervals like [1, 2] and [2, 3] count as overlapping: read the problem carefully.","Mutating the input intervals while merging when the caller still needs them.","Trusting greedy without trying a small counterexample."],
tip:"Before coding a greedy, give one sentence of why it's safe and one tiny counterexample you checked. That habit alone avoids the classic \"greedy looked right but wasn't\" rejection.",
q:[
["Assign Cookies","assign-cookies","E","m","Sort both; give the smallest cookie that satisfies each child."],
["Lemonade Change","lemonade-change","E","m","For $20, prefer giving 10 + 5 over 5 + 5 + 5."],
["Jump Game","jump-game","M","l","Track the farthest reach."],
["Jump Game II","jump-game-ii","M","m","BFS levels over index ranges."],
["Gas Station","gas-station","M","l","Total ≥ 0 means a solution; reset the start when the tank < 0."],
["Merge Intervals","merge-intervals","M","l","Sort by start; extend or push."],
["Insert Interval","insert-interval","M","m","Add the ones before, merge the overlapping, add the rest."],
["Non-overlapping Intervals","non-overlapping-intervals","M","m","Sort by end; keep the earliest finishing."],
["Partition Labels","partition-labels","M","m","Last index of each char; cut when i reaches the current max last."],
["Hand of Straights","hand-of-straights","M","m","Count map; always start a group from the smallest remaining card."],
["Minimum Number of Arrows to Burst Balloons","minimum-number-of-arrows-to-burst-balloons","M","t","Sort by end; shoot at the end, skip balloons it covers."],
["Valid Parenthesis String","valid-parenthesis-string","M","t","Track the range [minOpen, maxOpen]."],
["Interval List Intersections","interval-list-intersections","M","t","Two pointers; advance the one that ends first."],
["Queue Reconstruction by Height","queue-reconstruction-by-height","M","t","Sort by height desc, k asc; insert each at index k."],
["Minimum Interval to Include Each Query","minimum-interval-to-include-each-query","H","t","Sort queries; min-heap of (size, end) for intervals that started."],
["Candy","candy","H","l","Two passes, take the max."]
]
});

T.push({
id:"bits", n:"Bit Manipulation & Math", s:"Bits & math", lvl:4, pre:["arrays"],
tag:"Numbers are switches underneath. Flip them in one step.",
plain:"Every integer is a row of on/off switches (bits). Bit manipulation lets you check, flip and combine those switches in a single CPU step. It looks like magic the first time (find the one non-duplicated number in an array with a single XOR loop), but there are only a handful of tricks, and they come up again and again. The math sidekicks here (GCD, primes, fast power, modulo) round out the toolkit.",
when:["\"Every element appears twice except one\".","\"Without using + or −\", \"O(1) extra space\" on number arrays.","Counting set bits, checking powers of two.","Generating all subsets of a small set (n ≤ 20) as bitmasks.","Answers \"modulo 10⁹ + 7\", primes, GCD."],
ideas:[
["The operators","AND (&): both bits 1. OR (|): either bit 1. XOR (^): bits differ. NOT (~): flip all. Left shift (&lt;&lt;): multiply by 2. Right shift (&gt;&gt;): divide by 2. In JS, &gt;&gt;&gt; is the unsigned right shift."],
["XOR cancels pairs","a ^ a = 0 and a ^ 0 = a, in any order. XOR the whole array and every pair cancels, leaving the single number. Missing Number: XOR all indices and values together."],
["n & (n − 1) drops the lowest set bit","Count bits by repeating it until n is 0. A power of two has exactly one set bit, so n &gt; 0 && (n & (n − 1)) === 0."],
["n & −n isolates the lowest set bit","Single Number III: XOR everything to get a ^ b, take its lowest set bit, and split the numbers into two groups by that bit. Each group has one of the answers."],
["Check, set, clear bit i","Check: (n &gt;&gt; i) & 1. Set: n | (1 &lt;&lt; i). Clear: n & ~(1 &lt;&lt; i). Toggle: n ^ (1 &lt;&lt; i)."],
["Bitmask subsets","For n items, every number from 0 to 2ⁿ − 1 is a subset: bit i says whether item i is included. Also the backbone of bitmask DP."],
["Math sidekicks","GCD: gcd(a, b) = gcd(b, a % b). Sieve of Eratosthenes for all primes up to n in O(n log log n). Fast power by squaring in O(log n). Use modulo 10⁹ + 7 after every multiplication to avoid overflow."]
],
code:"// Single Number: XOR cancels pairs\nconst singleNumber = nums => nums.reduce((x, n) => x ^ n, 0);\n\n// Count set bits (Brian Kernighan)\nfunction hammingWeight(n) {\n  let count = 0;\n  while (n !== 0) { n &= n - 1; count++; }\n  return count;\n}\n\n// Counting bits 0..n in O(n): bits(i) = bits(i >> 1) + (i & 1)\nfunction countBits(n) {\n  const res = new Array(n + 1).fill(0);\n  for (let i = 1; i <= n; i++) res[i] = res[i >> 1] + (i & 1);\n  return res;\n}\n\n// All subsets with bitmasks\nfunction subsets(nums) {\n  const res = [];\n  for (let mask = 0; mask < (1 << nums.length); mask++)\n    res.push(nums.filter((_, i) => (mask >> i) & 1));\n  return res;\n}",
cx:[["Single bit operation","O(1)"],["Count bits","O(number of set bits)"],["Iterate all subsets","O(2ⁿ · n)"],["Sieve up to n","O(n log log n)"]],
traps:["Precedence: <code>x & 1 == 0</code> is parsed as <code>x & (1 == 0)</code>. Always add brackets.","JavaScript bitwise operators work on 32-bit signed integers. Use <code>&gt;&gt;&gt; 0</code> for unsigned results, and BigInt beyond 32 bits.","Right-shifting negative numbers keeps the sign (&gt;&gt;) unless you use &gt;&gt;&gt;.","Overflow in Java/C++ when multiplying before taking the modulo."],
tip:"Bit questions are short, so interviewers expect a crisp explanation. Walk through one tiny example in binary (like 5 = 101, 3 = 011) and the trick becomes obvious to everyone in the room.",
q:[
["Single Number","single-number","E","l","XOR everything."],
["Number of 1 Bits","number-of-1-bits","E","m","n &= n − 1 until zero."],
["Counting Bits","counting-bits","E","m","res[i] = res[i >> 1] + (i & 1)."],
["Reverse Bits","reverse-bits","E","m","Shift out the low bit of n, shift it into the result; return result >>> 0 in JS."],
["Missing Number","missing-number","E","m","XOR all indices and values, or n(n + 1)/2 − sum."],
["Power of Two","power-of-two","E","m","n > 0 && (n & (n − 1)) === 0."],
["Reverse Integer","reverse-integer","M","m","Pop digits; check the 32-bit range before returning."],
["Sum of Two Integers","sum-of-two-integers","M","l","sum = a ^ b, carry = (a & b) << 1; repeat until carry is 0."],
["Single Number II","single-number-ii","M","t","Count each bit position mod 3, or the ones/twos trick."],
["Single Number III","single-number-iii","M","l","Split by the lowest set bit of a ^ b."],
["Bitwise AND of Numbers Range","bitwise-and-of-numbers-range","M","t","Common prefix of left and right: shift both until equal."],
["Count Primes","count-primes","M","t","Sieve of Eratosthenes, start crossing out from i × i."],
["Divide Two Integers","divide-two-integers","M","t","Subtract doubled divisors (shifts); handle the overflow case."]
]
});
