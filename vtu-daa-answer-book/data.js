const questions = [
  { id:1, mod:1, title:"N-Queen problem using Backtracking — trace 4×4 chessboard", answer: `
<h3>Definition</h3>
<p>The N-Queen problem requires placing N queens on an N×N chessboard such that no two queens attack each other — i.e., no two queens share the same row, column, or diagonal.</p>
<h3>Approach: Backtracking</h3>
<p>Place queens row by row. If placing a queen in column c of row r causes a conflict, backtrack and try the next column. If all columns in a row fail, backtrack to the previous row.</p>
<h3>Algorithm</h3>
<div class="code-block">procedure NQueens(row):
  if row == N:
    print solution
    return
  for col = 0 to N-1:
    if isSafe(row, col):
      place queen at (row, col)
      NQueens(row + 1)
      remove queen from (row, col)   // backtrack

function isSafe(row, col):
  for each queen placed:
    if same column OR same diagonal:
      return false
  return true</div>
<h3>isSafe Conditions</h3>
<ul>
  <li>No queen in the same column: col[i] ≠ col</li>
  <li>No queen on left diagonal: |row - i| ≠ |col - col[i]|</li>
</ul>
<h3>Trace for 4×4 Chessboard</h3>
<p>One valid solution (0-indexed):</p>
<div class="table-wrap"><table class="ans-table">
<tr><th>Row</th><th>Col Tried</th><th>Placed at</th><th>Action</th></tr>
<tr><td>0</td><td>0</td><td>(0,0)</td><td>Place</td></tr>
<tr><td>1</td><td>0,1,2</td><td>(1,2)</td><td>Place</td></tr>
<tr><td>2</td><td>0,1,2,3 → all fail</td><td>—</td><td>Backtrack to row 1</td></tr>
<tr><td>1</td><td>3</td><td>(1,3)</td><td>Place</td></tr>
<tr><td>2</td><td>0,1</td><td>(2,1)</td><td>Place</td></tr>
<tr><td>3</td><td>0,1,2,3 → all fail</td><td>—</td><td>Backtrack to row 2</td></tr>
<tr><td>2</td><td>2,3 → fail</td><td>—</td><td>Backtrack to row 1</td></tr>
<tr><td>0</td><td>1</td><td>(0,1)</td><td>Restart...</td></tr>
<tr><td>...</td><td>...</td><td>...</td><td>...</td></tr>
<tr><td>Final solution</td><td>—</td><td>(0,1),(1,3),(2,0),(3,2)</td><td>✓ Valid</td></tr>
</table></div>
<h3>Visual Board (Solution 1)</h3>
<div class="code-block">  0   1   2   3
[ .   Q   .   . ]   row 0
[ .   .   .   Q ]   row 1
[ Q   .   .   . ]   row 2
[ .   .   Q   . ]   row 3</div>
<h3>State-Space Tree (Partial)</h3>
<div class="code-block">Root
 ├─ Q at (0,0)
 │   ├─ Q at (1,2)
 │   │   └─ [all row 2 fail → backtrack]
 │   └─ Q at (1,3)
 │       ├─ Q at (2,1)
 │       │   └─ [all row 3 fail → backtrack]
 │       └─ [fail]
 ├─ Q at (0,1)
 │   └─ Q at (1,3) → Q at (2,0) → Q at (3,2)  ✓ SOLUTION</div>
<div class="complexity-box"><span>Time Complexity:</span> O(N!) in worst case<br><span>Space Complexity:</span> O(N) for storing queen positions (recursion stack depth = N)</div>
`},
  { id:2, mod:1, title:"N-Queen algorithm and time complexity analysis", answer: `
<h3>Definition</h3>
<p>The N-Queen problem involves placing N non-attacking queens on an N×N chessboard. Backtracking systematically explores all placements, pruning branches that violate constraints.</p>
<h3>Algorithm</h3>
<div class="code-block">Algorithm NQueens(k, n):
// k = current row, n = board size
  for i = 1 to n:
    if Place(k, i) then:    // check if col i is safe for row k
      x[k] = i             // place queen at (k, i)
      if k == n:
        print x[]          // all n queens placed
      else:
        NQueens(k+1, n)    // place queen in next row

Function Place(k, i):
  for j = 1 to k-1:
    if (x[j] == i) or (Abs(x[j]-i) == Abs(j-k)):
      return false
  return true</div>
<h3>Explanation of Place(k, i)</h3>
<ul>
  <li><b>x[j] == i</b>: checks same column conflict</li>
  <li><b>|x[j] - i| == |j - k|</b>: checks diagonal conflict</li>
</ul>
<h3>Example Trace (N=4)</h3>
<div class="code-block">NQueens(1,4):
  Try col 1: Place(1,1)=true  → x[1]=1
    NQueens(2,4):
      Try col 1: conflict (same col)
      Try col 2: conflict (diagonal)
      Try col 3: Place(2,3)=true → x[2]=3
        NQueens(3,4):
          All cols fail → backtrack
      Try col 4: Place(2,4)=true → x[2]=4
        NQueens(3,4):
          Try col 2: Place(3,2)=true → x[3]=2
            NQueens(4,4):
              All fail → backtrack
          ... continue
  ... restart with x[1]=2
  Solution found: x = [2,4,1,3]</div>
<h3>Time Complexity Analysis</h3>
<div class="table-wrap"><table class="ans-table">
<tr><th>Case</th><th>Complexity</th><th>Reason</th></tr>
<tr><td>Worst Case</td><td>O(N!)</td><td>N choices for row 1, N-1 for row 2, ... = N!</td></tr>
<tr><td>Average Case</td><td>O(N!) with pruning</td><td>Backtracking prunes many branches early</td></tr>
<tr><td>Place() check</td><td>O(N)</td><td>Iterates over all placed queens</td></tr>
</table></div>
<div class="complexity-box"><span>Time:</span> O(N!) worst case (reduced by pruning in practice)<br><span>Space:</span> O(N) — array x[1..N] for column positions + recursion stack O(N)</div>
`},
  { id:3, mod:1, title:"Sum of Subsets problem using Backtracking", answer: `
<h3>Definition</h3>
<p>Given a set of positive integers and a target sum M, find all subsets whose elements sum to exactly M. Backtracking is used to systematically explore all subsets, pruning branches where the partial sum exceeds M or remaining elements cannot complete the sum.</p>
<h3>Algorithm</h3>
<div class="code-block">Algorithm SumOfSubsets(s, k, r):
// s = current sum, k = next index to consider
// r = remaining sum (sum of elements from k to n)
  x[k] = 1     // include w[k]
  if (s + w[k] == M):
    print x[1..k]   // solution found
  else if (s + w[k] + w[k+1] <= M):
    SumOfSubsets(s + w[k], k+1, r - w[k])

  // exclude w[k]
  if ((s + r - w[k] >= M) and (s + w[k+1] <= M)):
    x[k] = 0
    SumOfSubsets(s, k+1, r - w[k])</div>
<h3>Pruning Conditions</h3>
<ul>
  <li><b>Include branch pruned if:</b> s + w[k] > M (sum already exceeds target)</li>
  <li><b>Exclude branch pruned if:</b> s + r - w[k] &lt; M (even using all remaining elements won't reach M)</li>
</ul>
<h3>Example</h3>
<p>Let W = {3, 4, 5, 6}, M = 9. Sorted: {3, 4, 5, 6}, r = 18</p>
<div class="table-wrap"><table class="ans-table">
<tr><th>Step</th><th>Subset considered</th><th>Sum</th><th>Action</th></tr>
<tr><td>1</td><td>{3}</td><td>3</td><td>Continue</td></tr>
<tr><td>2</td><td>{3,4}</td><td>7</td><td>Continue</td></tr>
<tr><td>3</td><td>{3,4,5}</td><td>12 &gt; 9</td><td>Prune (include 5)</td></tr>
<tr><td>4</td><td>{3,4,6}</td><td>13 &gt; 9</td><td>Prune</td></tr>
<tr><td>5</td><td>{3,5}</td><td>8</td><td>Continue</td></tr>
<tr><td>6</td><td>{3,5,6}</td><td>14 &gt; 9</td><td>Prune</td></tr>
<tr><td>7</td><td>{3,6}</td><td>9 = M</td><td>✓ Solution!</td></tr>
<tr><td>8</td><td>{4,5}</td><td>9 = M</td><td>✓ Solution!</td></tr>
</table></div>
<p>Solutions: {3,6} and {4,5}</p>
<div class="complexity-box"><span>Time Complexity:</span> O(2ⁿ) worst case (all subsets explored without pruning)<br><span>Space Complexity:</span> O(n) — recursion depth and x[] array</div>
`},
  { id:4, mod:1, title:"State-space tree for Sum of Subsets problem", answer: `
<h3>Definition</h3>
<p>A state-space tree is a tree that represents all possible states of the problem. Each node represents a partial solution; branches represent decisions (include or exclude an element). Backtracking prunes infeasible branches.</p>
<h3>Problem Setup</h3>
<p>W = {1, 2, 3}, M = 3. r (total) = 6.</p>
<h3>State-Space Tree</h3>
<div class="code-block">                    Root (s=0, r=6)
              /                      \
     Include w[1]=1                Exclude w[1]=1
     (s=1, r=5)                    (s=0, r=5)
       /        \                  /         \
  Incl w[2]=2  Excl w[2]     Incl w[2]=2   Excl w[2]
  (s=3)✓       (s=1,r=3)     (s=2,r=3)     (s=0,r=3)
               /      \         /    \
           Incl w[3] Excl    Incl w[3] Excl
           (s=1+3=4>3 ✗) (✗) (s=2+3=5>3 ✗) (s=2,r=0)
                                            (s=2 &lt; 3 ✗)</div>
<h3>Labeling Convention</h3>
<ul>
  <li>Left branch: element is <b>included</b> (x[k]=1)</li>
  <li>Right branch: element is <b>excluded</b> (x[k]=0)</li>
  <li>✓ = solution found</li>
  <li>✗ = pruned (dead end)</li>
</ul>
<h3>Pruning Rules Applied</h3>
<div class="table-wrap"><table class="ans-table">
<tr><th>Pruning Type</th><th>Condition</th><th>Meaning</th></tr>
<tr><td>Overflow prune</td><td>s + w[k] &gt; M</td><td>Sum exceeds target</td></tr>
<tr><td>Underflow prune</td><td>s + remaining &lt; M</td><td>Cannot reach target even with all remaining elements</td></tr>
</table></div>
<h3>Solutions Found</h3>
<ul>
  <li>{1, 2} → sum = 3 ✓</li>
  <li>{3} → sum = 3 ✓</li>
</ul>
<div class="complexity-box"><span>Time Complexity:</span> O(2ⁿ) without pruning; significantly better with pruning<br><span>Space Complexity:</span> O(n) for recursion stack</div>
`},
  { id:5, mod:1, title:"Compare Backtracking and Branch & Bound", answer: `
<h3>Introduction</h3>
<p>Backtracking and Branch & Bound are both state-space search techniques used to solve combinatorial optimization and decision problems. They differ in their strategies for exploring the search tree.</p>
<h3>Comparison Table</h3>
<div class="table-wrap"><table class="ans-table">
<tr><th>Feature</th><th>Backtracking</th><th>Branch & Bound</th></tr>
<tr><td>Primary use</td><td>Decision/enumeration problems</td><td>Optimization problems</td></tr>
<tr><td>Traversal</td><td>DFS (depth-first)</td><td>BFS, DFS, or LC (least-cost)</td></tr>
<tr><td>Pruning</td><td>By feasibility check</td><td>By bounding function (upper/lower bound)</td></tr>
<tr><td>Goal</td><td>Find all/one feasible solution</td><td>Find optimal solution</td></tr>
<tr><td>Bounding function</td><td>Not used</td><td>Essential — used to eliminate suboptimal branches</td></tr>
<tr><td>Example problems</td><td>N-Queens, Sum of Subsets, Graph Coloring</td><td>0/1 Knapsack, TSP, Assignment Problem</td></tr>
<tr><td>Efficiency</td><td>Faster for feasibility; no cost evaluation</td><td>More intelligent pruning via bounds</td></tr>
<tr><td>Memory usage</td><td>O(depth) — stack only</td><td>Higher — stores live nodes in queue</td></tr>
</table></div>
<h3>Backtracking Example</h3>
<p>N-Queens: Place queens row by row. If a conflict is detected (feasibility fails), backtrack immediately — no notion of "optimality" is needed.</p>
<h3>Branch & Bound Example</h3>
<p>0/1 Knapsack: At each node, compute an upper bound on achievable profit. If this bound ≤ current best solution, prune that branch. Only branches that can possibly improve the best are explored.</p>
<h3>Key Differences in Pruning</h3>
<ul>
  <li><b>Backtracking</b> prunes when a partial solution violates a constraint (infeasibility).</li>
  <li><b>Branch & Bound</b> prunes when the best possible completion of a partial solution is worse than the current best known solution (sub-optimality).</li>
</ul>
<div class="note-box">Both techniques avoid exhaustive enumeration, but Branch & Bound is more powerful for optimization due to its use of bounding functions.</div>
`},
  { id:6, mod:2, title:"Branch and Bound technique with example", answer: `
<h3>Definition</h3>
<p>Branch and Bound (B&B) is a systematic algorithm design paradigm for solving optimization problems. It explores the solution space as a tree, branching on decisions and bounding to prune suboptimal branches.</p>
<h3>Key Concepts</h3>
<ul>
  <li><b>Branching:</b> Splitting the problem into subproblems (children in the tree)</li>
  <li><b>Bounding:</b> Computing an upper/lower bound on the best solution achievable in that subtree</li>
  <li><b>Pruning:</b> Discarding branches whose bound is worse than the current best solution</li>
  <li><b>Live node:</b> A node that has been generated but not yet expanded</li>
  <li><b>Dead node:</b> A node that won't be explored further</li>
  <li><b>E-node:</b> The node currently being expanded</li>
</ul>
<h3>General Algorithm</h3>
<div class="code-block">1. Initialize: Put root node in priority queue
2. Repeat:
   a. Extract node with best bound (E-node)
   b. If E-node is a leaf → check if it's a better solution
   c. Branch: generate children of E-node
   d. For each child:
      - Compute bound
      - If bound is better than current best → add to queue
      - Else → kill the node (prune)
3. Until queue is empty</div>
<h3>Example: 0/1 Knapsack</h3>
<p>Items: W={2,3,4}, P={3,4,5}, Capacity=5</p>
<div class="code-block">Node 1 (root): no items, UB = compute fractional knapsack = 7.25
  Branch: include item 1 (w=2,p=3)  → Node 2, profit=3, UB=7
  Branch: exclude item 1            → Node 3, profit=0, UB=6.67

Node 2 (best UB=7):
  Include item 2 (w=3,p=4) → weight=5, profit=7 ✓ FEASIBLE (best=7)
  Exclude item 2 → Node 5, UB &lt; 7 → Prune

Node 3: UB=6.67 &lt; best=7 → Prune

Optimal: items 1 and 2, profit = 7</div>
<div class="complexity-box"><span>Time Complexity:</span> O(2ⁿ) worst case; much better in practice with good bounding<br><span>Space Complexity:</span> O(2ⁿ) for storing live nodes</div>
`},
  { id:7, mod:2, title:"State-space tree in Branch and Bound", answer: `
<h3>Definition</h3>
<p>The state-space tree in Branch and Bound is an explicit tree where each node represents a partial solution. The root is the empty solution, internal nodes are partial assignments, and leaves are complete solutions.</p>
<h3>Structure of the Tree</h3>
<div class="code-block">         Root (empty solution)
        /          \
  x1=0              x1=1
  /    \            /    \
x2=0   x2=1     x2=0   x2=1
  ...    ...       ...    ...
(leaves = complete solutions)</div>
<h3>Node Types</h3>
<div class="table-wrap"><table class="ans-table">
<tr><th>Node Type</th><th>Description</th></tr>
<tr><td>Live node</td><td>Generated but children not yet explored</td></tr>
<tr><td>E-node (expanding)</td><td>Currently being expanded</td></tr>
<tr><td>Dead node</td><td>Pruned or fully explored — no further expansion</td></tr>
</table></div>
<h3>Bounding at Each Node</h3>
<ul>
  <li>For maximization: compute <b>upper bound (UB)</b>. If UB ≤ current best → prune.</li>
  <li>For minimization: compute <b>lower bound (LB)</b>. If LB ≥ current best → prune.</li>
</ul>
<h3>Example: Job Assignment (2×2)</h3>
<p>Cost matrix (worker→job):</p>
<div class="code-block">       J1  J2
W1  [  9    2 ]
W2  [  6    4 ]</div>
<div class="code-block">Root: LB = 0
├─ W1→J1 (cost 9): LB = 9 + 4 = 13  → solution: cost=13
└─ W1→J2 (cost 2): LB = 2 + 6 = 8   → solution: cost=8 ✓ (OPTIMAL)</div>
<div class="complexity-box"><span>Key insight:</span> The bounding function is what distinguishes B&B from exhaustive search. A tight bound leads to aggressive pruning and fast convergence.</div>
`},
  { id:8, mod:2, title:"Assignment Problem using Branch and Bound", answer: `
<h3>Problem Statement</h3>
<p>Assign n workers to n jobs such that the total cost is minimized. Each worker is assigned exactly one job and each job to exactly one worker.</p>
<h3>Cost Matrix (Example)</h3>
<div class="code-block">       J1  J2  J3  J4
W1  [  9   2   7   8  ]
W2  [  6   4   3   7  ]
W3  [  5   8   1   8  ]
W4  [  7   6   9   4  ]</div>
<h3>Lower Bound Calculation</h3>
<p>At each node, add the minimum element from each unassigned row (and unassigned columns) to compute LB.</p>
<div class="code-block">Root LB:
  Row 1 min = 2, Row 2 min = 3, Row 3 min = 1, Row 4 min = 4
  LB = 2+3+1+4 = 10</div>
<h3>State-Space Tree</h3>
<div class="code-block">Root (LB=10)
├─ W1→J1 (cost 9): 
│    Remaining: rows {2,3,4}, cols {2,3,4}
│    LB = 9 + min(4,3,7) + min(8,1,8) + min(6,9,4) = 9+3+1+4 = 17
│
├─ W1→J2 (cost 2):
│    Remaining: rows {2,3,4}, cols {1,3,4}
│    LB = 2 + min(6,3,7) + min(5,1,8) + min(7,9,4) = 2+3+1+4 = 10
│    → Expand (best LB)
│    ├─ W2→J1: LB = 2+6+min(1,8)+min(9,4)=2+6+1+4=13
│    ├─ W2→J3: LB = 2+3+min(5,8)+min(7,4)=2+3+5+4=14
│    └─ W2→J4: ...
│
└─ W1→J3, W1→J4: LB computed similarly...</div>
<h3>Optimal Solution Found</h3>
<div class="code-block">W1→J2 (2), W2→J3 (3), W3→J1 (5), W4→J4 (4)
Total Cost = 2 + 3 + 5 + 4 = 14</div>
<div class="complexity-box"><span>Time Complexity:</span> O(n!) worst case; typically much less with pruning<br><span>Space Complexity:</span> O(n²) for cost matrix + O(n!) for tree nodes in worst case</div>
`},
  { id:9, mod:2, title:"LC (Least Cost) Branch and Bound strategy", answer: `
<h3>Definition</h3>
<p>LC (Least Cost) Branch and Bound is a variant of Branch and Bound where the E-node (node being expanded) is always the live node with the <b>least cost (or best bound)</b>. It uses a priority queue (min-heap) instead of a stack or FIFO queue.</p>
<h3>Key Idea</h3>
<p>Among all live nodes, always expand the one that is most likely to lead to the optimal solution — i.e., the one with the smallest lower bound (for minimization) or largest upper bound (for maximization).</p>
<h3>Algorithm</h3>
<div class="code-block">1. Put root in priority queue PQ with cost ĉ(root)
2. Repeat:
   a. Extract node x with minimum ĉ(x) from PQ
   b. If x is a solution → report and stop
   c. Generate all children of x
   d. For each child y:
      - Compute ĉ(y)
      - If ĉ(y) &lt; current best → add to PQ
      - Else → kill y
3. Until PQ is empty</div>
<h3>Cost Function</h3>
<p>ĉ(x) = c(x) + h(x) where:</p>
<ul>
  <li>c(x) = cost already incurred to reach node x</li>
  <li>h(x) = estimated cost to reach solution from x (heuristic)</li>
</ul>
<h3>Comparison with FIFO and LIFO B&B</h3>
<div class="table-wrap"><table class="ans-table">
<tr><th>Feature</th><th>FIFO B&B</th><th>LIFO B&B</th><th>LC B&B</th></tr>
<tr><td>Queue type</td><td>Normal queue</td><td>Stack</td><td>Priority queue</td></tr>
<tr><td>Traversal</td><td>BFS</td><td>DFS</td><td>Best-first</td></tr>
<tr><td>Expansion order</td><td>Oldest live node</td><td>Newest live node</td><td>Least cost live node</td></tr>
<tr><td>Optimality</td><td>Finds optimal if costs uniform</td><td>May not be optimal first</td><td>Always finds optimal first</td></tr>
<tr><td>Memory</td><td>High (BFS)</td><td>Low (DFS)</td><td>Moderate to high</td></tr>
</table></div>
<div class="complexity-box"><span>Advantage of LC B&B:</span> Reaches the optimal solution faster by always exploring the most promising node, reducing the number of nodes expanded compared to FIFO or LIFO.</div>
`},
  { id:10, mod:2, title:"Differentiate FIFO, LIFO and LC Branch and Bound", answer: `
<h3>Introduction</h3>
<p>In Branch and Bound, the order in which live nodes are expanded determines the strategy. Three major strategies are FIFO (First-In First-Out), LIFO (Last-In First-Out), and LC (Least Cost).</p>
<h3>FIFO Branch and Bound</h3>
<ul>
  <li>Uses a <b>queue</b> (FIFO order)</li>
  <li>Expands nodes in the order they were generated → BFS traversal</li>
  <li>Finds optimal solution if all costs are equal; otherwise not guaranteed</li>
  <li>High memory usage (stores all nodes at current level)</li>
</ul>
<h3>LIFO Branch and Bound</h3>
<ul>
  <li>Uses a <b>stack</b> (LIFO order)</li>
  <li>Expands most recently generated node → DFS traversal</li>
  <li>Finds a solution quickly but not necessarily optimal first</li>
  <li>Low memory usage O(n)</li>
</ul>
<h3>LC (Least Cost) Branch and Bound</h3>
<ul>
  <li>Uses a <b>priority queue (min-heap)</b></li>
  <li>Always expands the node with the smallest ĉ(x) = c(x) + h(x)</li>
  <li>Guarantees finding the optimal solution first (if h is admissible)</li>
  <li>Best pruning efficiency — fewest nodes expanded</li>
</ul>
<h3>Comparison Table</h3>
<div class="table-wrap"><table class="ans-table">
<tr><th>Property</th><th>FIFO</th><th>LIFO</th><th>LC</th></tr>
<tr><td>Data structure</td><td>Queue</td><td>Stack</td><td>Min-heap</td></tr>
<tr><td>Search strategy</td><td>BFS</td><td>DFS</td><td>Best-first</td></tr>
<tr><td>Next E-node</td><td>Oldest live node</td><td>Newest live node</td><td>Minimum cost node</td></tr>
<tr><td>Optimality</td><td>Not always</td><td>Not always</td><td>Always optimal</td></tr>
<tr><td>Memory</td><td>O(bᵈ)</td><td>O(d)</td><td>O(nodes in PQ)</td></tr>
<tr><td>Speed</td><td>Slow (explores level by level)</td><td>Fast to first solution</td><td>Fast to optimal</td></tr>
<tr><td>Use case</td><td>Uniform cost problems</td><td>Fast feasibility check</td><td>Optimization problems</td></tr>
</table></div>
<div class="note-box">LC Branch and Bound is the most practically useful strategy for optimization problems like TSP, Knapsack, and Assignment Problem.</div>
`},
  { id:11, mod:3, title:"Counting Sort algorithm with example", answer: `
<h3>Definition</h3>
<p>Counting Sort is a non-comparison-based sorting algorithm that counts the occurrences of each distinct element and uses these counts to place each element at its correct position in the output array.</p>
<h3>Algorithm</h3>
<div class="code-block">Algorithm CountingSort(A, n, k):
// A = input array, n = size, k = max element value
  Let C[0..k] = 0         // count array
  Let B[0..n-1] = output array

  Step 1: Count occurrences
    for i = 0 to n-1:
      C[A[i]] = C[A[i]] + 1

  Step 2: Cumulative count
    for i = 1 to k:
      C[i] = C[i] + C[i-1]

  Step 3: Build output (traverse A right to left)
    for i = n-1 down to 0:
      B[C[A[i]] - 1] = A[i]
      C[A[i]] = C[A[i]] - 1

  return B</div>
<h3>Example</h3>
<p>A = {4, 2, 2, 8, 3, 3, 1}, k = 8</p>
<div class="code-block">Step 1 (Count array C):
Index:  0  1  2  3  4  5  6  7  8
C:      0  1  2  2  1  0  0  0  1

Step 2 (Cumulative C):
Index:  0  1  2  3  4  5  6  7  8
C:      0  1  3  5  6  6  6  6  7

Step 3 (Output B, traverse A right to left):
i=6: A[6]=1, B[C[1]-1]=B[0]=1, C[1]=0
i=5: A[5]=3, B[C[3]-1]=B[4]=3, C[3]=4
i=4: A[4]=3, B[C[3]-1]=B[3]=3, C[3]=3
i=3: A[3]=8, B[C[8]-1]=B[6]=8, C[8]=6
i=2: A[2]=2, B[C[2]-1]=B[2]=2, C[2]=2
i=1: A[1]=2, B[C[2]-1]=B[1]=2, C[2]=1
i=0: A[0]=4, B[C[4]-1]=B[5]=4, C[4]=5

Output B = {1, 2, 2, 3, 3, 4, 8}</div>
<div class="complexity-box"><span>Time Complexity:</span> O(n + k) where n = number of elements, k = range of input<br><span>Space Complexity:</span> O(n + k)<br><span>Stable:</span> Yes (right-to-left traversal preserves relative order)<br><span>In-place:</span> No</div>
`},
  { id:12, mod:3, title:"Counting Sort — trace {7,3,5,2,8,1,4,6}", answer: `
<h3>Given</h3>
<p>A = {7, 3, 5, 2, 8, 1, 4, 6}, n = 8, k (max) = 8</p>
<h3>Step 1: Initialize Count Array C[0..8] = 0</h3>
<div class="code-block">Index:  0  1  2  3  4  5  6  7  8
C:      0  0  0  0  0  0  0  0  0</div>
<h3>Step 2: Count Occurrences of Each Element</h3>
<div class="code-block">A[0]=7 → C[7]++
A[1]=3 → C[3]++
A[2]=5 → C[5]++
A[3]=2 → C[2]++
A[4]=8 → C[8]++
A[5]=1 → C[1]++
A[6]=4 → C[4]++
A[7]=6 → C[6]++

After counting:
Index:  0  1  2  3  4  5  6  7  8
C:      0  1  1  1  1  1  1  1  1</div>
<h3>Step 3: Cumulative Count</h3>
<div class="code-block">C[i] = C[i] + C[i-1] for i=1 to 8

Index:  0  1  2  3  4  5  6  7  8
C:      0  1  2  3  4  5  6  7  8</div>
<h3>Step 4: Build Output Array (Right to Left)</h3>
<div class="code-block">i=7: A[7]=6 → B[C[6]-1] = B[5] = 6, C[6]=5
i=6: A[6]=4 → B[C[4]-1] = B[3] = 4, C[4]=3
i=5: A[5]=1 → B[C[1]-1] = B[0] = 1, C[1]=0
i=4: A[4]=8 → B[C[8]-1] = B[7] = 8, C[8]=7
i=3: A[3]=2 → B[C[2]-1] = B[1] = 2, C[2]=1
i=2: A[2]=5 → B[C[5]-1] = B[4] = 5, C[5]=4
i=1: A[1]=3 → B[C[3]-1] = B[2] = 3, C[3]=2
i=0: A[0]=7 → B[C[7]-1] = B[6] = 7, C[7]=6</div>
<h3>Final Sorted Output</h3>
<div class="table-wrap"><table class="ans-table">
<tr><th>Index</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th></tr>
<tr><td>B[]</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td></tr>
</table></div>
<div class="complexity-box"><span>Time:</span> O(n + k) = O(8 + 8) = O(16) = O(n)<br><span>Space:</span> O(n + k)<br><span>Result:</span> {1, 2, 3, 4, 5, 6, 7, 8} ✓</div>
`},
  { id:13, mod:3, title:"Time and space complexity of Counting Sort", answer: `
<h3>Overview</h3>
<p>Counting Sort sorts n elements where values range in [0, k]. Unlike comparison-based sorts, it runs in linear time by using counting instead of comparisons.</p>
<h3>Phase-wise Time Analysis</h3>
<div class="table-wrap"><table class="ans-table">
<tr><th>Phase</th><th>Operation</th><th>Time</th></tr>
<tr><td>Initialize C[]</td><td>Set C[0..k] = 0</td><td>O(k)</td></tr>
<tr><td>Count</td><td>Loop over A[0..n-1]</td><td>O(n)</td></tr>
<tr><td>Cumulative sum</td><td>Loop C[1..k]</td><td>O(k)</td></tr>
<tr><td>Build output</td><td>Loop A[n-1..0]</td><td>O(n)</td></tr>
<tr><td><b>Total</b></td><td></td><td><b>O(n + k)</b></td></tr>
</table></div>
<h3>Space Analysis</h3>
<ul>
  <li>Count array C[0..k]: O(k)</li>
  <li>Output array B[0..n-1]: O(n)</li>
  <li>Total: O(n + k)</li>
</ul>
<h3>Comparison with Other Sorts</h3>
<div class="table-wrap"><table class="ans-table">
<tr><th>Algorithm</th><th>Best</th><th>Average</th><th>Worst</th><th>Space</th><th>Stable</th></tr>
<tr><td>Counting Sort</td><td>O(n+k)</td><td>O(n+k)</td><td>O(n+k)</td><td>O(n+k)</td><td>Yes</td></tr>
<tr><td>Merge Sort</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n)</td><td>Yes</td></tr>
<tr><td>Quick Sort</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n²)</td><td>O(log n)</td><td>No</td></tr>
<tr><td>Heap Sort</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n log n)</td><td>O(1)</td><td>No</td></tr>
</table></div>
<h3>When is Counting Sort Efficient?</h3>
<ul>
  <li>Efficient when k = O(n) — range is proportional to number of elements</li>
  <li>Inefficient when k >> n — large range wastes space and time</li>
  <li>Cannot handle floating-point numbers or negative integers without modification</li>
</ul>
<div class="complexity-box"><span>Best Case:</span> O(n + k) | <span>Average Case:</span> O(n + k) | <span>Worst Case:</span> O(n + k)<br><span>Space:</span> O(n + k) | <span>Stable:</span> Yes | <span>In-place:</span> No</div>
`},
  { id:14, mod:3, title:"Horspool's String Matching Algorithm", answer: `
<h3>Definition</h3>
<p>Horspool's Algorithm is a simplified version of Boyer-Moore string matching. It preprocesses the pattern to build a Shift Table and uses only the bad-character heuristic (based on the last character of the current text window) to determine how far to shift the pattern.</p>
<h3>Shift Table Construction</h3>
<p>For pattern P of length m, over alphabet Σ:</p>
<div class="code-block">shift(c) = m,                    if c not in P[0..m-2]
         = m - 1 - last_index(c) if c in P[0..m-2]
(Note: the last character P[m-1] is treated as if absent)</div>
<h3>Algorithm</h3>
<div class="code-block">Algorithm HorspoolMatching(P, T):
  m = length(P), n = length(T)
  Build ShiftTable from P
  i = m - 1       // position of last char of pattern window
  while i &lt;= n - 1:
    k = 0
    while k &lt;= m-1 and P[m-1-k] == T[i-k]:
      k = k + 1
    if k == m:
      report match at position i - m + 1
    i = i + shift(T[i])</div>
<h3>Example</h3>
<p>Pattern P = "BARBER", Text T = "JIM_SAW_ME_IN_A_BARBERSHOP"</p>
<div class="code-block">Pattern length m = 6
Shift Table:
  B: 6-1-4 = 2   (last B at index 4 in P[0..4])
  A: 6-1-3 = 2   (last A at index 3 in P[0..4])
  R: 6-1-2 = 2   (last R at index 2 in P[0..4])
  E: 6-1-5 = 0   → shift=1 (last E at index 5 = m-1, skip)
       actually: E at index 4 in BARBE → 6-1-4=1
  All others: shift = 6 (m)</div>
<div class="code-block">Alignment 1: T[0..5]="JIM_SA", last char=A → shift=2
Alignment 2: T[2..7]="M_SAW_", last char=W → shift=6
Alignment 3: T[8..13]="ME_IN_", last char=_ → shift=6
Alignment 4: T[14..19]="_BARBE", last char=E → shift=1
Alignment 5: T[15..20]="BARBER" → MATCH at position 15 ✓</div>
<div class="complexity-box"><span>Preprocessing:</span> O(m + |Σ|)<br><span>Best Case:</span> O(n/m) — shifts by m on every step<br><span>Worst Case:</span> O(nm) — all shifts are 1<br><span>Average Case:</span> O(n) sublinear in practice</div>
`},
  { id:15, mod:3, title:"Shift Table in Horspool's Algorithm", answer: `
<h3>Definition</h3>
<p>The Shift Table (also called Bad Character Table) in Horspool's Algorithm specifies how many positions to shift the pattern to the right when a mismatch occurs, based on the character aligned with the last position of the pattern in the text window.</p>
<h3>Construction Rule</h3>
<div class="code-block">For each character c in alphabet Σ:
  shift(c) = m                          if c does not appear in P[0..m-2]
  shift(c) = m - 1 - rightmost_index(c) if c appears in P[0..m-2]

(P[m-1] = last char of pattern is excluded from consideration)</div>
<h3>Example 1: Pattern = "BAOBAB" (m=6)</h3>
<div class="code-block">Pattern:  B  A  O  B  A  B
Index:    0  1  2  3  4  5

Consider P[0..4] = "BAOBA"
  B: last occurrence at index 3 → shift = 6-1-3 = 2
  A: last occurrence at index 4 → shift = 6-1-4 = 1
  O: last occurrence at index 2 → shift = 6-1-2 = 3
  All other chars: shift = 6 (not in P[0..m-2])</div>
<div class="table-wrap"><table class="ans-table">
<tr><th>Character</th><th>Last pos in P[0..m-2]</th><th>Shift = m-1-pos</th></tr>
<tr><td>B</td><td>3</td><td>2</td></tr>
<tr><td>A</td><td>4</td><td>1</td></tr>
<tr><td>O</td><td>2</td><td>3</td></tr>
<tr><td>All others</td><td>—</td><td>6 (= m)</td></tr>
</table></div>
<h3>Example 2: Pattern = "NOT" (m=3)</h3>
<div class="table-wrap"><table class="ans-table">
<tr><th>Character</th><th>Last pos in P[0..1]</th><th>Shift</th></tr>
<tr><td>N</td><td>0</td><td>3-1-0 = 2</td></tr>
<tr><td>O</td><td>1</td><td>3-1-1 = 1</td></tr>
<tr><td>T (= P[m-1])</td><td>not in P[0..1]</td><td>3</td></tr>
<tr><td>All others</td><td>—</td><td>3</td></tr>
</table></div>
<div class="note-box">The last character of the pattern (P[m-1]) is NOT considered when building the shift table — it is treated as absent from P[0..m-2].</div>
`},
  { id:16, mod:3, title:"Naive String Matching vs Horspool's Algorithm", answer: `
<h3>Introduction</h3>
<p>String matching algorithms find all occurrences of a pattern P in a text T. Naive (brute-force) matching checks every alignment, while Horspool's uses preprocessing to skip alignments intelligently.</p>
<h3>Naive String Matching</h3>
<ul>
  <li>Slide pattern over text one position at a time</li>
  <li>At each position, compare all characters left to right</li>
  <li>No preprocessing; simple but slow</li>
</ul>
<div class="code-block">for i = 0 to n-m:
  if T[i..i+m-1] == P[0..m-1]:
    report match at i</div>
<h3>Horspool's Algorithm</h3>
<ul>
  <li>Preprocess pattern to build Shift Table</li>
  <li>Compare pattern right-to-left at each alignment</li>
  <li>On mismatch, shift by shift[T[i+m-1]] (last character of window)</li>
  <li>Can skip multiple positions per step</li>
</ul>
<h3>Comparison Table</h3>
<div class="table-wrap"><table class="ans-table">
<tr><th>Feature</th><th>Naive</th><th>Horspool's</th></tr>
<tr><td>Preprocessing</td><td>None</td><td>O(m + |Σ|)</td></tr>
<tr><td>Comparison direction</td><td>Left to right</td><td>Right to left</td></tr>
<tr><td>Shift per step</td><td>Always 1</td><td>1 to m (based on shift table)</td></tr>
<tr><td>Best case time</td><td>O(n)</td><td>O(n/m)</td></tr>
<tr><td>Worst case time</td><td>O(nm)</td><td>O(nm)</td></tr>
<tr><td>Average case time</td><td>O(n)</td><td>O(n) — sublinear in practice</td></tr>
<tr><td>Extra space</td><td>O(1)</td><td>O(|Σ|) for shift table</td></tr>
<tr><td>Practical speed</td><td>Slow for large texts</td><td>Much faster on average</td></tr>
</table></div>
<h3>Example Comparison</h3>
<p>Pattern "AAA" in text "AAAAAAB" (n=7, m=3):</p>
<ul>
  <li>Naive: 5 alignments × 3 comparisons = up to 15 comparisons</li>
  <li>Horspool: A is in shift table with shift=1, so same as naive in this worst case</li>
  <li>But for random text: Horspool typically shifts by ~m/2 on average → ~2n/m comparisons</li>
</ul>
<div class="note-box">Horspool's excels when the alphabet is large and the pattern is long — the probability of a large shift increases with alphabet size.</div>
`},
  { id:17, mod:4, title:"Floyd-Warshall Algorithm with example", answer: `
<h3>Definition</h3>
<p>Floyd-Warshall is a Dynamic Programming algorithm for finding shortest paths between all pairs of vertices in a weighted directed graph. It works correctly even with negative weight edges (but not negative cycles).</p>
<h3>Key Idea</h3>
<p>D⁽ᵏ⁾[i][j] = shortest path from i to j using only vertices {1, 2, ..., k} as intermediate nodes.</p>
<h3>Recurrence Relation</h3>
<div class="code-block">D⁽⁰⁾[i][j] = w(i,j)   (direct edge weight, ∞ if no edge)
D⁽ᵏ⁾[i][j] = min( D⁽ᵏ⁻¹⁾[i][j],  D⁽ᵏ⁻¹⁾[i][k] + D⁽ᵏ⁻¹⁾[k][j] )
for k = 1 to n</div>
<h3>Algorithm</h3>
<div class="code-block">Algorithm FloydWarshall(W, n):
  D = W   // initialize with direct edge weights
  for k = 1 to n:
    for i = 1 to n:
      for j = 1 to n:
        D[i][j] = min(D[i][j], D[i][k] + D[k][j])
  return D</div>
<h3>Example Graph (4 vertices)</h3>
<div class="code-block">      1    2    3    4
  1 [ 0    3    ∞    7  ]
  2 [ 8    0    2    ∞  ]
  3 [ 5    ∞    0    1  ]
  4 [ 2    ∞    ∞    0  ]</div>
<h3>Iterations</h3>
<div class="code-block">k=1 (through vertex 1):
  D[2][4]: min(∞, D[2][1]+D[1][4]) = min(∞, 8+7) = 15
  D[3][2]: min(∞, D[3][1]+D[1][2]) = min(∞, 5+3) = 8
  ...

k=2 (through vertex 2):
  D[1][3]: min(∞, D[1][2]+D[2][3]) = min(∞, 3+2) = 5
  ...

Final D:
      1    2    3    4
  1 [ 0    3    5    6  ]
  2 [ 8    0    2    3  ]
  3 [ 5    8    0    1  ]
  4 [ 2    5    7    0  ]</div>
<div class="complexity-box"><span>Time Complexity:</span> O(n³) — three nested loops each of size n<br><span>Space Complexity:</span> O(n²) — n×n distance matrix<br><span>Handles negative edges:</span> Yes | <span>Handles negative cycles:</span> No</div>
`},
  { id:18, mod:4, title:"Apply Floyd-Warshall for all-pairs shortest paths", answer: `
<h3>Problem</h3>
<p>Find shortest paths between all pairs of vertices for the graph:</p>
<div class="code-block">Vertices: {1, 2, 3, 4}
Edges: 1→2 (3), 1→4 (7), 2→1 (8), 2→3 (2), 3→1 (5), 3→4 (1), 4→1 (2)</div>
<h3>D⁽⁰⁾ (Initial — direct edges)</h3>
<div class="code-block">     1    2    3    4
1 [  0    3    ∞    7  ]
2 [  8    0    2    ∞  ]
3 [  5    ∞    0    1  ]
4 [  2    ∞    ∞    0  ]</div>
<h3>D⁽¹⁾ — Using vertex 1 as intermediate</h3>
<div class="code-block">D[i][j] = min(D[i][j], D[i][1]+D[1][j])
Changed:
  D[2][2]: min(0, 8+3)=0 (no change)
  D[2][4]: min(∞, 8+7)=15
  D[3][2]: min(∞, 5+3)=8
  D[3][4]: min(1, 5+7)=1 (no change)
  D[4][2]: min(∞, 2+3)=5
  D[4][3]: min(∞, 2+∞)=∞

D⁽¹⁾:     1   2   3   4
    1  [  0   3   ∞   7 ]
    2  [  8   0   2  15 ]
    3  [  5   8   0   1 ]
    4  [  2   5   ∞   0 ]</div>
<h3>D⁽²⁾ — Using vertex 2 as intermediate</h3>
<div class="code-block">D[1][3]: min(∞, D[1][2]+D[2][3]) = min(∞,3+2)=5
D[1][4]: min(7, D[1][2]+D[2][4]) = min(7,3+15)=7
D[4][3]: min(∞, D[4][2]+D[2][3]) = min(∞,5+2)=7

D⁽²⁾:     1   2   3   4
    1  [  0   3   5   7 ]
    2  [  8   0   2  15 ]
    3  [  5   8   0   1 ]
    4  [  2   5   7   0 ]</div>
<h3>D⁽³⁾ — Through vertex 3</h3>
<div class="code-block">D[1][4]: min(7, D[1][3]+D[3][4]) = min(7,5+1)=6
D[2][1]: min(8, D[2][3]+D[3][1]) = min(8,2+5)=7
D[2][4]: min(15,D[2][3]+D[3][4]) = min(15,2+1)=3
D[4][1]: min(2, D[4][3]+D[3][1]) = min(2,7+5)=2</div>
<h3>D⁽⁴⁾ — Final (through vertex 4)</h3>
<div class="code-block">Final D:     1   2   3   4
    1  [  0   3   5   6 ]
    2  [  7   0   2   3 ]
    3  [  3   6   0   1 ]
    4  [  2   5   7   0 ]</div>
<div class="complexity-box"><span>Time:</span> O(n³) = O(4³) = 64 operations<br><span>Space:</span> O(n²) = O(16)</div>
`},
  { id:19, mod:4, title:"Dynamic Programming and its applications", answer: `
<h3>Definition</h3>
<p>Dynamic Programming (DP) is an algorithmic technique that solves complex problems by breaking them into overlapping subproblems, solving each subproblem once, and storing results to avoid redundant computation (memoization/tabulation).</p>
<h3>Principles of Dynamic Programming</h3>
<ul>
  <li><b>Optimal Substructure:</b> The optimal solution to the problem contains optimal solutions to its subproblems</li>
  <li><b>Overlapping Subproblems:</b> The same subproblems are solved multiple times in a naive recursive approach</li>
</ul>
<h3>Approaches</h3>
<div class="table-wrap"><table class="ans-table">
<tr><th>Approach</th><th>Description</th><th>Direction</th></tr>
<tr><td>Top-down (Memoization)</td><td>Recursive + cache results</td><td>Problem → Subproblems</td></tr>
<tr><td>Bottom-up (Tabulation)</td><td>Iterative, fill table from base cases up</td><td>Subproblems → Problem</td></tr>
</table></div>
<h3>Difference: DP vs Divide & Conquer</h3>
<div class="table-wrap"><table class="ans-table">
<tr><th>Feature</th><th>Dynamic Programming</th><th>Divide & Conquer</th></tr>
<tr><td>Subproblems</td><td>Overlapping</td><td>Independent</td></tr>
<tr><td>Reuse results</td><td>Yes (memoize)</td><td>No</td></tr>
<tr><td>Examples</td><td>Knapsack, LCS, Floyd-Warshall</td><td>Merge Sort, Quick Sort</td></tr>
</table></div>
<h3>Applications of Dynamic Programming</h3>
<ul>
  <li><b>0/1 Knapsack Problem:</b> Maximize profit subject to weight constraint</li>
  <li><b>Longest Common Subsequence (LCS):</b> Find longest common subsequence of two strings</li>
  <li><b>Matrix Chain Multiplication:</b> Find optimal way to multiply matrices</li>
  <li><b>All-Pairs Shortest Path (Floyd-Warshall):</b> Shortest paths between all vertex pairs</li>
  <li><b>Optimal Binary Search Tree:</b> Minimize expected search time</li>
  <li><b>Coin Change Problem:</b> Minimum coins for a given amount</li>
</ul>
<h3>Example: Fibonacci using DP</h3>
<div class="code-block">Naive (exponential): fib(5) = fib(4)+fib(3) — recomputes fib(3) twice

DP (tabulation):
  F[0]=0, F[1]=1
  for i=2 to n: F[i] = F[i-1]+F[i-2]
  Time: O(n), Space: O(n)</div>
<div class="complexity-box"><span>Key advantage:</span> Reduces exponential-time problems to polynomial time by eliminating redundant computations through memoization or tabulation.</div>
`},
  { id:20, mod:4, title:"Huffman Coding algorithm and tree construction", answer: `
<h3>Definition</h3>
<p>Huffman Coding is a greedy algorithm for lossless data compression. It assigns variable-length binary codes to symbols — shorter codes to more frequent symbols — minimizing the total number of bits required.</p>
<h3>Algorithm</h3>
<div class="code-block">Algorithm HuffmanCoding(frequencies[]):
1. Create a leaf node for each symbol and add to min-heap
2. While heap has more than one node:
   a. Extract two nodes with minimum frequency: left, right
   b. Create internal node with frequency = left.freq + right.freq
   c. Set left and right as children of new node
   d. Insert new node back into heap
3. The remaining node is the root of the Huffman tree
4. Assign 0 to left branches, 1 to right branches
5. Code for each symbol = path from root to leaf</div>
<h3>Properties</h3>
<ul>
  <li>Prefix-free code: no code is a prefix of another</li>
  <li>Optimal: produces minimum expected code length</li>
  <li>Greedy: always merges two least-frequent nodes</li>
</ul>
<h3>Example: Symbols A=5, B=9, C=12, D=13, E=16, F=45</h3>
<div class="code-block">Step 1: Min-heap = {A:5, B:9, C:12, D:13, E:16, F:45}

Merge A(5)+B(9) → AB:14
Heap: {C:12, D:13, AB:14, E:16, F:45}

Merge C(12)+D(13) → CD:25
Heap: {AB:14, E:16, CD:25, F:45}

Merge AB(14)+E(16) → ABE:30
Heap: {CD:25, ABE:30, F:45}

Merge CD(25)+ABE(30) → CDABE:55
Heap: {F:45, CDABE:55}

Merge F(45)+CDABE(55) → Root:100</div>
<h3>Huffman Tree Structure</h3>
<div class="code-block">           (100)
          /     \
       F(45)   (55)
               /   \
           (25)    (30)
           /  \    /  \
         C(12) D(13) (14) E(16)
                    /   \
                  A(5)  B(9)</div>
<h3>Codes Generated</h3>
<div class="table-wrap"><table class="ans-table">
<tr><th>Symbol</th><th>Freq</th><th>Code</th><th>Bits</th></tr>
<tr><td>F</td><td>45</td><td>0</td><td>1</td></tr>
<tr><td>C</td><td>12</td><td>100</td><td>3</td></tr>
<tr><td>D</td><td>13</td><td>101</td><td>3</td></tr>
<tr><td>A</td><td>5</td><td>1100</td><td>4</td></tr>
<tr><td>B</td><td>9</td><td>1101</td><td>4</td></tr>
<tr><td>E</td><td>16</td><td>111</td><td>3</td></tr>
</table></div>
<div class="complexity-box"><span>Time Complexity:</span> O(n log n) — n extractions, each O(log n) with min-heap<br><span>Space Complexity:</span> O(n) for the tree<br><span>Average bits/symbol:</span> (1×45+3×12+3×13+4×5+4×9+3×16)/100 = 224/100 = 2.24 bits (vs 3 bits fixed)</div>
`},
  { id:21, mod:4, title:"Huffman codes for A=5, B=9, C=12, D=13, E=16, F=45", answer: `
<h3>Given Frequencies</h3>
<div class="table-wrap"><table class="ans-table">
<tr><th>Symbol</th><td>A</td><td>B</td><td>C</td><td>D</td><td>E</td><td>F</td></tr>
<tr><th>Frequency</th><td>5</td><td>9</td><td>12</td><td>13</td><td>16</td><td>45</td></tr>
</table></div>
<h3>Step-by-Step Huffman Tree Construction</h3>
<div class="code-block">Initial min-heap: [A:5, B:9, C:12, D:13, E:16, F:45]

Round 1: Extract A(5), B(9) → create node N1(14)
  Heap: [C:12, D:13, N1:14, E:16, F:45]
  N1 → left=A(5), right=B(9)

Round 2: Extract C(12), D(13) → create node N2(25)
  Heap: [N1:14, E:16, N2:25, F:45]
  N2 → left=C(12), right=D(13)

Round 3: Extract N1(14), E(16) → create node N3(30)
  Heap: [N2:25, N3:30, F:45]
  N3 → left=N1(14), right=E(16)

Round 4: Extract N2(25), N3(30) → create node N4(55)
  Heap: [F:45, N4:55]
  N4 → left=N2(25), right=N3(30)

Round 5: Extract F(45), N4(55) → Root(100)
  Root → left=F(45), right=N4(55)</div>
<h3>Final Huffman Tree</h3>
<div class="code-block">                [100]
               /     \
           F[45]     [55]
                    /    \
                [25]      [30]
               /    \    /    \
            C[12] D[13] [14] E[16]
                        /  \
                      A[5] B[9]

Assign: left=0, right=1</div>
<h3>Huffman Codes</h3>
<div class="table-wrap"><table class="ans-table">
<tr><th>Symbol</th><th>Freq</th><th>Code</th><th>Code Length</th></tr>
<tr><td>F</td><td>45</td><td>0</td><td>1</td></tr>
<tr><td>C</td><td>12</td><td>100</td><td>3</td></tr>
<tr><td>D</td><td>13</td><td>101</td><td>3</td></tr>
<tr><td>A</td><td>5</td><td>1100</td><td>4</td></tr>
<tr><td>B</td><td>9</td><td>1101</td><td>4</td></tr>
<tr><td>E</td><td>16</td><td>111</td><td>3</td></tr>
</table></div>
<h3>Verification</h3>
<div class="code-block">Expected bits = Σ freq × code_length
= 45×1 + 12×3 + 13×3 + 5×4 + 9×4 + 16×3
= 45 + 36 + 39 + 20 + 36 + 48 = 224 bits
Fixed 3-bit encoding = 100×3 = 300 bits
Compression ratio = 224/300 ≈ 74.7%</div>
<div class="complexity-box"><span>Time:</span> O(n log n) | <span>Total bits with Huffman:</span> 224 | <span>Fixed-length bits:</span> 300 | <span>Savings:</span> ~25.3%</div>
`},
  { id:22, mod:4, title:"Kruskal's Algorithm with example", answer: `
<h3>Definition</h3>
<p>Kruskal's Algorithm finds the Minimum Spanning Tree (MST) of a weighted undirected graph. It greedily adds the lowest-weight edge that does not form a cycle, using a Union-Find (Disjoint Set) structure to detect cycles.</p>
<h3>Algorithm</h3>
<div class="code-block">Algorithm Kruskal(G):
1. Sort all edges by weight in ascending order
2. Initialize each vertex as its own component (Union-Find)
3. For each edge (u, v, w) in sorted order:
   a. If Find(u) ≠ Find(v):   // u and v in different components
      - Add edge (u,v) to MST
      - Union(u, v)            // merge components
   b. Else: skip (would form a cycle)
4. Stop when MST has n-1 edges
Return MST</div>
<h3>Example Graph</h3>
<div class="code-block">Vertices: {1,2,3,4,5,6}
Edges (u,v,w): (1,2,6), (1,3,1), (1,4,5), (2,3,5), (2,5,3),
               (3,4,5), (3,5,6), (3,6,4), (4,6,2), (5,6,6)</div>
<h3>Sorted Edges</h3>
<div class="table-wrap"><table class="ans-table">
<tr><th>Edge</th><th>Weight</th><th>Action</th><th>MST Edges</th></tr>
<tr><td>(1,3)</td><td>1</td><td>Add ✓ (different components)</td><td>{(1,3)}</td></tr>
<tr><td>(4,6)</td><td>2</td><td>Add ✓</td><td>{(1,3),(4,6)}</td></tr>
<tr><td>(2,5)</td><td>3</td><td>Add ✓</td><td>{(1,3),(4,6),(2,5)}</td></tr>
<tr><td>(3,6)</td><td>4</td><td>Add ✓ (connects {1,3} and {4,6})</td><td>+ (3,6)</td></tr>
<tr><td>(1,4)</td><td>5</td><td>Skip ✗ (1,3,6,4 already connected)</td><td>—</td></tr>
<tr><td>(2,3)</td><td>5</td><td>Add ✓ (connects {2,5} to main)</td><td>+ (2,3)</td></tr>
<tr><td>(1,2)</td><td>6</td><td>All vertices connected — stop</td><td>Done</td></tr>
</table></div>
<h3>MST Result</h3>
<div class="code-block">MST edges: {(1,3,1), (4,6,2), (2,5,3), (3,6,4), (2,3,5)}
Total weight = 1+2+3+4+5 = 15</div>
<div class="complexity-box"><span>Time Complexity:</span> O(E log E) — dominated by sorting; Union-Find with path compression is O(α(V)) ≈ O(1)<br><span>Space Complexity:</span> O(V + E)</div>
`},
  { id:23, mod:4, title:"MST using Kruskal's Algorithm", answer: `
<h3>Problem</h3>
<p>Construct the Minimum Spanning Tree using Kruskal's algorithm for the graph with 6 vertices and the following edges:</p>
<div class="code-block">Edges: (A,B,4), (A,C,2), (B,C,1), (B,D,5), (C,D,8), (C,E,10),
       (D,E,2), (D,F,6), (E,F,3)</div>
<h3>Step 1: Sort Edges by Weight</h3>
<div class="table-wrap"><table class="ans-table">
<tr><th>#</th><th>Edge</th><th>Weight</th></tr>
<tr><td>1</td><td>B-C</td><td>1</td></tr>
<tr><td>2</td><td>A-C</td><td>2</td></tr>
<tr><td>3</td><td>D-E</td><td>2</td></tr>
<tr><td>4</td><td>E-F</td><td>3</td></tr>
<tr><td>5</td><td>A-B</td><td>4</td></tr>
<tr><td>6</td><td>B-D</td><td>5</td></tr>
<tr><td>7</td><td>D-F</td><td>6</td></tr>
<tr><td>8</td><td>C-D</td><td>8</td></tr>
<tr><td>9</td><td>C-E</td><td>10</td></tr>
</table></div>
<h3>Step 2: Apply Kruskal's</h3>
<div class="table-wrap"><table class="ans-table">
<tr><th>Edge</th><th>Weight</th><th>Cycle?</th><th>Action</th></tr>
<tr><td>B-C</td><td>1</td><td>No</td><td>Add → MST: {B-C}</td></tr>
<tr><td>A-C</td><td>2</td><td>No</td><td>Add → {B-C, A-C}</td></tr>
<tr><td>D-E</td><td>2</td><td>No</td><td>Add → {B-C, A-C, D-E}</td></tr>
<tr><td>E-F</td><td>3</td><td>No</td><td>Add → {B-C, A-C, D-E, E-F}</td></tr>
<tr><td>A-B</td><td>4</td><td>Yes (A-C-B)</td><td>Skip</td></tr>
<tr><td>B-D</td><td>5</td><td>No</td><td>Add → 5 edges = n-1 ✓ STOP</td></tr>
</table></div>
<h3>Final MST</h3>
<div class="code-block">MST edges: B-C(1), A-C(2), D-E(2), E-F(3), B-D(5)
Total MST weight = 1+2+2+3+5 = 13

MST structure:
    A
    |  (2)
    C
    |  (1)
    B
    |  (5)
    D
    |  (2)
    E
    |  (3)
    F</div>
<div class="complexity-box"><span>MST Weight:</span> 13 | <span>Edges in MST:</span> n-1 = 5 | <span>Time:</span> O(E log E)</div>
`},
  { id:24, mod:4, title:"Prim's Algorithm with example", answer: `
<h3>Definition</h3>
<p>Prim's Algorithm finds the Minimum Spanning Tree (MST) of a weighted undirected graph. Starting from an arbitrary vertex, it greedily grows the MST by always adding the minimum-weight edge connecting a vertex in the MST to a vertex outside it.</p>
<h3>Algorithm</h3>
<div class="code-block">Algorithm Prim(G, start):
1. Initialize: MST = {start}, key[start]=0, key[all others]=∞
2. Repeat n-1 times:
   a. Pick vertex u not in MST with minimum key[] value
   b. Add u to MST
   c. For each neighbor v of u not in MST:
      if w(u,v) &lt; key[v]:
        key[v] = w(u,v)
        parent[v] = u
3. MST = {(parent[v], v) for all v ≠ start}</div>
<h3>Example Graph</h3>
<div class="code-block">Vertices: {A, B, C, D, E}
Edges: A-B(2), A-C(3), B-C(1), B-D(4), C-D(5), C-E(6), D-E(7)</div>
<h3>Trace (starting from A)</h3>
<div class="table-wrap"><table class="ans-table">
<tr><th>Step</th><th>MST Vertices</th><th>Edge Added</th><th>Weight</th></tr>
<tr><td>Init</td><td>{A}</td><td>—</td><td>—</td></tr>
<tr><td>1</td><td>{A,B}</td><td>A-B</td><td>2</td></tr>
<tr><td>2</td><td>{A,B,C}</td><td>B-C</td><td>1</td></tr>
<tr><td>3</td><td>{A,B,C,D}</td><td>B-D</td><td>4</td></tr>
<tr><td>4</td><td>{A,B,C,D,E}</td><td>C-E</td><td>6</td></tr>
</table></div>
<div class="code-block">MST edges: A-B(2), B-C(1), B-D(4), C-E(6)
Total weight = 2+1+4+6 = 13</div>
<div class="complexity-box"><span>Time (adjacency matrix):</span> O(V²)<br><span>Time (binary heap + adjacency list):</span> O(E log V)<br><span>Time (Fibonacci heap):</span> O(E + V log V)<br><span>Space:</span> O(V) for key[], parent[], inMST[] arrays</div>
`},
  { id:25, mod:4, title:"Compare Prim's and Kruskal's Algorithms", answer: `
<h3>Introduction</h3>
<p>Both Prim's and Kruskal's algorithms find the Minimum Spanning Tree (MST) of a weighted undirected graph, but use different greedy strategies.</p>
<h3>Comparison Table</h3>
<div class="table-wrap"><table class="ans-table">
<tr><th>Feature</th><th>Prim's Algorithm</th><th>Kruskal's Algorithm</th></tr>
<tr><td>Approach</td><td>Vertex-based (grows MST from a vertex)</td><td>Edge-based (adds cheapest safe edge globally)</td></tr>
<tr><td>Data structure</td><td>Min-heap / priority queue</td><td>Disjoint Set (Union-Find)</td></tr>
<tr><td>Starting point</td><td>Single starting vertex</td><td>Any edge (globally sorted)</td></tr>
<tr><td>Operation</td><td>Add cheapest edge from MST to non-MST vertex</td><td>Add cheapest edge that doesn't form a cycle</td></tr>
<tr><td>Time (matrix)</td><td>O(V²)</td><td>O(E log E)</td></tr>
<tr><td>Time (heap+list)</td><td>O(E log V)</td><td>O(E log E)</td></tr>
<tr><td>Space</td><td>O(V)</td><td>O(E + V)</td></tr>
<tr><td>Best for</td><td>Dense graphs (E ≈ V²)</td><td>Sparse graphs (E ≈ V)</td></tr>
<tr><td>Connectivity</td><td>Requires connected graph</td><td>Works on disconnected graph (gives forest)</td></tr>
<tr><td>Cycle detection</td><td>Implicit (only adds to non-MST vertices)</td><td>Explicit using Union-Find</td></tr>
</table></div>
<h3>Similarity</h3>
<ul>
  <li>Both are greedy algorithms</li>
  <li>Both produce the same MST (though edge selection order differs)</li>
  <li>Both run in polynomial time</li>
  <li>Both work only on undirected weighted graphs</li>
</ul>
<h3>When to Use Which</h3>
<ul>
  <li>Use <b>Prim's</b> when the graph is <b>dense</b> (many edges) — O(V²) is efficient</li>
  <li>Use <b>Kruskal's</b> when the graph is <b>sparse</b> — sorting few edges is fast</li>
</ul>
<div class="note-box">Both algorithms are correct and produce an optimal MST. The choice depends on graph density and available data structures.</div>
`},
  { id:26, mod:5, title:"0/1 Knapsack problem using Dynamic Programming", answer: `
<h3>Problem Statement</h3>
<p>Given n items each with weight wᵢ and profit pᵢ, and a knapsack of capacity W, select items to maximize total profit without exceeding weight capacity. Each item is either taken (1) or not taken (0) — no fractions allowed.</p>
<h3>DP Formulation</h3>
<div class="code-block">Let V[i][w] = maximum profit using items {1..i} with capacity w

Base cases:
  V[0][w] = 0  for all w   (no items)
  V[i][0] = 0  for all i   (zero capacity)

Recurrence:
  V[i][w] = V[i-1][w]                      if wᵢ > w (can't include item i)
           = max(V[i-1][w],                 if wᵢ ≤ w
                 pᵢ + V[i-1][w - wᵢ])</div>
<h3>Algorithm</h3>
<div class="code-block">Algorithm Knapsack01(p[], w[], n, W):
  for i = 0 to n:
    for wt = 0 to W:
      if i==0 or wt==0:
        V[i][wt] = 0
      else if w[i] &lt;= wt:
        V[i][wt] = max(V[i-1][wt], p[i] + V[i-1][wt-w[i]])
      else:
        V[i][wt] = V[i-1][wt]
  return V[n][W]</div>
<h3>Backtracking to Find Selected Items</h3>
<div class="code-block">w = W, i = n
while i > 0 and w > 0:
  if V[i][w] != V[i-1][w]:
    include item i
    w = w - w[i]
  i = i - 1</div>
<div class="complexity-box"><span>Time Complexity:</span> O(nW) — two nested loops<br><span>Space Complexity:</span> O(nW) for the DP table (can be reduced to O(W))<br><span>Note:</span> Not truly polynomial — pseudo-polynomial since it depends on W which is a value, not number of bits</div>
`},
  { id:27, mod:5, title:"0/1 Knapsack — W={2,3,4,5}, P={3,4,5,6}, Cap=5", answer: `
<h3>Given</h3>
<div class="table-wrap"><table class="ans-table">
<tr><th>Item</th><th>1</th><th>2</th><th>3</th><th>4</th></tr>
<tr><td>Weight</td><td>2</td><td>3</td><td>4</td><td>5</td></tr>
<tr><td>Profit</td><td>3</td><td>4</td><td>5</td><td>6</td></tr>
</table></div>
<p>Capacity W = 5, n = 4</p>
<h3>DP Table V[i][w]</h3>
<div class="table-wrap"><table class="ans-table">
<tr><th>Item \ Cap</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr>
<tr><td>0 (no items)</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td></tr>
<tr><td>1 (w=2,p=3)</td><td>0</td><td>0</td><td>3</td><td>3</td><td>3</td><td>3</td></tr>
<tr><td>2 (w=3,p=4)</td><td>0</td><td>0</td><td>3</td><td>4</td><td>4</td><td>7</td></tr>
<tr><td>3 (w=4,p=5)</td><td>0</td><td>0</td><td>3</td><td>4</td><td>5</td><td>7</td></tr>
<tr><td>4 (w=5,p=6)</td><td>0</td><td>0</td><td>3</td><td>4</td><td>5</td><td>7</td></tr>
</table></div>
<h3>Key Calculations</h3>
<div class="code-block">V[2][5]: w₂=3 ≤ 5
  max(V[1][5], p₂+V[1][5-3]) = max(3, 4+V[1][2]) = max(3, 4+3) = 7 ✓

V[3][5]: w₃=4 ≤ 5
  max(V[2][5], p₃+V[2][5-4]) = max(7, 5+V[2][1]) = max(7, 5+0) = 7

V[4][5]: w₄=5 ≤ 5
  max(V[3][5], p₄+V[3][5-5]) = max(7, 6+V[3][0]) = max(7, 6+0) = 7</div>
<h3>Optimal Profit = V[4][5] = 7</h3>
<h3>Backtracking to Find Items Included</h3>
<div class="code-block">Start: i=4, w=5
  V[4][5]=7 == V[3][5]=7 → item 4 NOT included
i=3, w=5
  V[3][5]=7 == V[2][5]=7 → item 3 NOT included
i=2, w=5
  V[2][5]=7 ≠ V[1][5]=3 → item 2 INCLUDED, w=5-3=2
i=1, w=2
  V[1][2]=3 ≠ V[0][2]=0 → item 1 INCLUDED, w=2-2=0</div>
<h3>Result</h3>
<p>Selected items: Item 1 (w=2, p=3) and Item 2 (w=3, p=4)</p>
<p>Total weight = 2+3 = 5 ≤ 5 ✓ | Total profit = 3+4 = <b>7</b> ✓</p>
<div class="complexity-box"><span>Time:</span> O(nW) = O(4×5) = O(20)<br><span>Space:</span> O(nW) = O(20) for DP table</div>
`},
  { id:28, mod:5, title:"Recurrence relation for 0/1 Knapsack DP", answer: `
<h3>Problem Definition</h3>
<p>Given n items with weights w[1..n] and profits p[1..n], and knapsack capacity W, find the maximum profit achievable without exceeding capacity W, with each item either fully included or excluded.</p>
<h3>DP State Definition</h3>
<p>Let <b>V[i][w]</b> = maximum profit obtainable using first i items with weight limit w.</p>
<h3>Recurrence Relation</h3>
<div class="code-block">Base Cases:
  V[i][0] = 0        for all i = 0, 1, ..., n   (zero capacity → zero profit)
  V[0][w] = 0        for all w = 0, 1, ..., W   (no items → zero profit)

Recursive Case:
  For i = 1 to n and w = 0 to W:

  If w[i] > w (item i too heavy to include):
    V[i][w] = V[i-1][w]

  If w[i] ≤ w (item i can be included):
    V[i][w] = max( V[i-1][w],             ← exclude item i
                   p[i] + V[i-1][w-w[i]] ) ← include item i

Answer: V[n][W]</div>
<h3>Interpretation</h3>
<div class="table-wrap"><table class="ans-table">
<tr><th>Term</th><th>Meaning</th></tr>
<tr><td>V[i-1][w]</td><td>Best profit without item i (exclude)</td></tr>
<tr><td>p[i] + V[i-1][w-w[i]]</td><td>Profit of item i + best profit of remaining capacity (include)</td></tr>
<tr><td>max(...)</td><td>Take whichever decision gives higher profit</td></tr>
</table></div>
<h3>Optimal Substructure Proof</h3>
<p>The optimal solution either includes item n or not:</p>
<ul>
  <li>If item n is <b>excluded</b>: optimal value = V[n-1][W]</li>
  <li>If item n is <b>included</b>: optimal value = p[n] + V[n-1][W-w[n]]</li>
</ul>
<p>Taking the max of both gives V[n][W]. This confirms optimal substructure holds.</p>
<div class="complexity-box"><span>Time:</span> O(nW) — filling n×W table, each cell O(1)<br><span>Space:</span> O(nW) full table; O(W) if only previous row needed</div>
`},
  { id:29, mod:5, title:"Dijkstra's Algorithm with example", answer: `
<h3>Definition</h3>
<p>Dijkstra's Algorithm finds the shortest path from a single source vertex to all other vertices in a weighted graph with non-negative edge weights.</p>
<h3>Algorithm</h3>
<div class="code-block">Algorithm Dijkstra(G, source):
1. dist[source] = 0; dist[all others] = ∞
2. visited = {} (empty set)
3. Repeat until all vertices visited:
   a. Pick u = unvisited vertex with minimum dist[]
   b. Add u to visited
   c. For each neighbor v of u:
      if dist[u] + w(u,v) &lt; dist[v]:
        dist[v] = dist[u] + w(u,v)
        parent[v] = u
4. Return dist[], parent[]</div>
<h3>Example Graph (source = A)</h3>
<div class="code-block">Edges: A-B(4), A-C(2), B-C(1), B-D(5), C-D(8), C-E(10), D-E(2), D-F(6)</div>
<h3>Trace</h3>
<div class="table-wrap"><table class="ans-table">
<tr><th>Step</th><th>Vertex</th><th>dist[A]</th><th>dist[B]</th><th>dist[C]</th><th>dist[D]</th><th>dist[E]</th><th>dist[F]</th></tr>
<tr><td>Init</td><td>—</td><td>0</td><td>∞</td><td>∞</td><td>∞</td><td>∞</td><td>∞</td></tr>
<tr><td>1</td><td>A</td><td>0</td><td>4</td><td>2</td><td>∞</td><td>∞</td><td>∞</td></tr>
<tr><td>2</td><td>C</td><td>0</td><td>3</td><td>2</td><td>10</td><td>12</td><td>∞</td></tr>
<tr><td>3</td><td>B</td><td>0</td><td>3</td><td>2</td><td>8</td><td>12</td><td>∞</td></tr>
<tr><td>4</td><td>D</td><td>0</td><td>3</td><td>2</td><td>8</td><td>10</td><td>14</td></tr>
<tr><td>5</td><td>E</td><td>0</td><td>3</td><td>2</td><td>8</td><td>10</td><td>14</td></tr>
<tr><td>6</td><td>F</td><td>0</td><td>3</td><td>2</td><td>8</td><td>10</td><td>14</td></tr>
</table></div>
<h3>Shortest Paths from A</h3>
<div class="code-block">A→A: 0
A→B: 3  (A→C→B)
A→C: 2  (A→C)
A→D: 8  (A→C→B→D)
A→E: 10 (A→C→B→D→E)
A→F: 14 (A→C→B→D→F)</div>
<div class="complexity-box"><span>Time (adjacency matrix):</span> O(V²)<br><span>Time (binary heap + adj list):</span> O((V+E) log V)<br><span>Space:</span> O(V) for dist[] and parent[] arrays<br><span>Limitation:</span> Does not work with negative weight edges (use Bellman-Ford instead)</div>
`},
  { id:30, mod:5, title:"Shortest path from source using Dijkstra's", answer: `
<h3>Problem</h3>
<p>Find shortest paths from source vertex 1 in the following graph:</p>
<div class="code-block">Edges: 1-2(10), 1-3(3), 2-3(1), 2-4(2), 3-2(4), 3-4(8), 3-5(2), 4-5(7), 5-4(9)</div>
<h3>Initialization</h3>
<div class="code-block">dist = [0, ∞, ∞, ∞, ∞]   (source=1, 0-indexed: dist[0]=0)
parent = [-1, -1, -1, -1, -1]
visited = {}</div>
<h3>Step-by-Step Execution</h3>
<div class="table-wrap"><table class="ans-table">
<tr><th>Iter</th><th>Extract</th><th>Neighbors updated</th><th>dist[1..5]</th></tr>
<tr><td>1</td><td>1 (dist=0)</td><td>dist[2]=10, dist[3]=3</td><td>[0, 10, 3, ∞, ∞]</td></tr>
<tr><td>2</td><td>3 (dist=3)</td><td>dist[2]=min(10,3+4)=7, dist[4]=11, dist[5]=5</td><td>[0, 7, 3, 11, 5]</td></tr>
<tr><td>3</td><td>5 (dist=5)</td><td>dist[4]=min(11,5+9)=11 (no change)</td><td>[0, 7, 3, 11, 5]</td></tr>
<tr><td>4</td><td>2 (dist=7)</td><td>dist[3]: already visited; dist[4]=min(11,7+2)=9</td><td>[0, 7, 3, 9, 5]</td></tr>
<tr><td>5</td><td>4 (dist=9)</td><td>dist[5]=min(5,9+7)=5 (no change)</td><td>[0, 7, 3, 9, 5]</td></tr>
</table></div>
<h3>Final Shortest Distances from Vertex 1</h3>
<div class="table-wrap"><table class="ans-table">
<tr><th>Vertex</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td></tr>
<tr><th>Distance</th><td>0</td><td>7</td><td>3</td><td>9</td><td>5</td></tr>
<tr><th>Path</th><td>—</td><td>1→3→2</td><td>1→3</td><td>1→3→2→4</td><td>1→3→5</td></tr>
</table></div>
<div class="complexity-box"><span>Time:</span> O(V²) with adjacency matrix = O(25) here<br><span>Result verified:</span> All shortest paths found correctly ✓</div>
`},
  { id:31, mod:6, title:"P and NP classes with examples", answer: `
<h3>Definition of P</h3>
<p>P (Polynomial time) is the class of decision problems that can be <b>solved</b> by a deterministic Turing machine in polynomial time O(nᵏ) for some constant k.</p>
<ul>
  <li>Problems solvable "efficiently"</li>
  <li>Examples: Sorting, Shortest path (Dijkstra), Matrix multiplication, Primality testing, MST</li>
</ul>
<h3>Definition of NP</h3>
<p>NP (Nondeterministic Polynomial time) is the class of decision problems where a proposed solution can be <b>verified</b> in polynomial time, even if finding the solution may take exponential time.</p>
<ul>
  <li>Problems whose solutions are easy to verify but possibly hard to find</li>
  <li>Examples: Satisfiability (SAT), Hamiltonian Path, Subset Sum, Graph Coloring, Clique</li>
</ul>
<h3>Key Relationship</h3>
<div class="code-block">P ⊆ NP
(Every problem solvable in polynomial time is also verifiable in polynomial time)

The million-dollar question: P = NP? (unsolved — Clay Millennium Prize Problem)</div>
<h3>Comparison Table</h3>
<div class="table-wrap"><table class="ans-table">
<tr><th>Feature</th><th>P</th><th>NP</th></tr>
<tr><td>What's efficient</td><td>Solving the problem</td><td>Verifying a solution</td></tr>
<tr><td>Machine model</td><td>Deterministic TM</td><td>Nondeterministic TM</td></tr>
<tr><td>Relationship</td><td>P ⊆ NP</td><td>NP ⊇ P</td></tr>
<tr><td>Example</td><td>Shortest path, Sorting</td><td>TSP, SAT, Hamiltonian cycle</td></tr>
</table></div>
<h3>Example Illustration</h3>
<p>Subset Sum: Given {3,7,1,8,5}, does any subset sum to 14?</p>
<ul>
  <li><b>Finding</b> the subset: potentially exponential (check 2ⁿ subsets)</li>
  <li><b>Verifying</b> {1,8,5}: simply add 1+8+5=14 ✓ — polynomial time</li>
  <li>Therefore Subset Sum ∈ NP</li>
</ul>
<div class="note-box">All P problems are in NP, but it is unknown whether all NP problems can be solved (not just verified) in polynomial time.</div>
`},
  { id:32, mod:6, title:"NP-Complete problems with examples", answer: `
<h3>Definition</h3>
<p>A problem X is NP-Complete if:</p>
<ul>
  <li>X ∈ NP (solution is verifiable in polynomial time), AND</li>
  <li>Every problem in NP can be polynomially reduced to X (X is NP-Hard)</li>
</ul>
<p>NP-Complete problems are the "hardest" problems in NP. If any NP-Complete problem can be solved in polynomial time, then P = NP.</p>
<h3>How to Prove NP-Completeness</h3>
<div class="code-block">To show Y is NP-Complete:
1. Show Y ∈ NP (describe a polynomial-time verifier)
2. Choose a known NP-Complete problem X
3. Show X ≤ₚ Y (X polynomial-time reduces to Y)
4. Conclude Y is NP-Hard → combined with step 1: Y is NP-Complete</div>
<h3>Important NP-Complete Problems</h3>
<div class="table-wrap"><table class="ans-table">
<tr><th>Problem</th><th>Description</th><th>Verifier</th></tr>
<tr><td>SAT (Cook's theorem)</td><td>Is there an assignment satisfying a boolean formula?</td><td>Evaluate formula with given assignment</td></tr>
<tr><td>3-SAT</td><td>SAT restricted to clauses of 3 literals</td><td>Check each clause</td></tr>
<tr><td>Hamiltonian Cycle</td><td>Does graph have a cycle visiting each vertex once?</td><td>Check permutation is valid cycle</td></tr>
<tr><td>TSP (decision)</td><td>Is there a tour of cost ≤ k?</td><td>Verify tour cost ≤ k</td></tr>
<tr><td>Graph Coloring (k-color)</td><td>Can graph be k-colored with no adjacent same color?</td><td>Check each edge has different endpoint colors</td></tr>
<tr><td>Clique</td><td>Does graph contain a clique of size k?</td><td>Verify k vertices are all connected</td></tr>
<tr><td>Subset Sum</td><td>Does subset of given set sum to target?</td><td>Sum the subset</td></tr>
</table></div>
<h3>Cook-Levin Theorem</h3>
<p>SAT was the first problem proven to be NP-Complete (Cook, 1971). All other NP-Complete problems were shown complete via reduction from SAT or 3-SAT.</p>
<div class="note-box">NP-Complete problems are practically important because no polynomial-time algorithm is known for any of them. They are solved using approximation algorithms, heuristics, or exponential algorithms with pruning.</div>
`},
  { id:33, mod:6, title:"NP-Hard problems with examples", answer: `
<h3>Definition</h3>
<p>A problem H is NP-Hard if every problem in NP can be polynomially reduced to H. NP-Hard problems are at least as hard as the hardest NP problems.</p>
<ul>
  <li>NP-Hard problems are not necessarily in NP</li>
  <li>They may not even be decision problems (can be optimization/function problems)</li>
  <li>They may not have polynomial verifiers</li>
</ul>
<h3>Key Distinction</h3>
<div class="code-block">NP-Complete = NP ∩ NP-Hard
(NP-Complete problems are both in NP AND NP-Hard)

NP-Hard but NOT NP-Complete: problems that are at least as hard as NP-Complete
but are harder — even verifying a solution may take super-polynomial time.</div>
<h3>Examples of NP-Hard Problems</h3>
<div class="table-wrap"><table class="ans-table">
<tr><th>Problem</th><th>Type</th><th>Why NP-Hard</th></tr>
<tr><td>TSP (optimization)</td><td>Optimization</td><td>Decision version is NP-Complete; optimization ≥ decision</td></tr>
<tr><td>Halting Problem</td><td>Undecidable</td><td>Undecidable (harder than NP)</td></tr>
<tr><td>Optimal Scheduling</td><td>Optimization</td><td>Decision version is NP-Complete</td></tr>
<tr><td>Graph Coloring (minimize colors)</td><td>Optimization</td><td>Decision version (k-color?) is NP-Complete</td></tr>
<tr><td>Max Clique (size of max clique)</td><td>Optimization</td><td>Decision version is NP-Complete</td></tr>
</table></div>
<h3>Relationship Diagram</h3>
<div class="code-block">All problems
└─ NP-Hard problems (at least as hard as NP)
   ├─ NP-Complete (NP-Hard ∩ NP) — in NP, verifiable in poly time
   └─ Strictly NP-Hard — NOT in NP (undecidable or harder than NP)</div>
<h3>Practical Handling of NP-Hard Problems</h3>
<ul>
  <li><b>Approximation algorithms:</b> Find near-optimal solution in polynomial time</li>
  <li><b>Heuristics:</b> Greedy or local search methods</li>
  <li><b>Parameterized algorithms:</b> Efficient for small parameter values</li>
  <li><b>Exact exponential algorithms:</b> Branch & Bound with pruning</li>
</ul>
<div class="note-box">NP-Hard is a difficulty class, not a membership class. A problem is NP-Hard if it is "at least as hard as NP", whether or not it is in NP itself.</div>
`},
  { id:34, mod:6, title:"P vs NP vs NP-Complete vs NP-Hard", answer: `
<h3>Introduction</h3>
<p>These four classes form the foundation of computational complexity theory, classifying problems by how hard they are to solve and verify.</p>
<h3>Definitions Summary</h3>
<div class="table-wrap"><table class="ans-table">
<tr><th>Class</th><th>Definition</th><th>Key Property</th></tr>
<tr><td>P</td><td>Solvable in deterministic polynomial time</td><td>Efficiently solvable</td></tr>
<tr><td>NP</td><td>Solution verifiable in polynomial time</td><td>Efficiently verifiable</td></tr>
<tr><td>NP-Complete</td><td>In NP AND every NP problem reduces to it</td><td>Hardest in NP; if any solved in poly time → P=NP</td></tr>
<tr><td>NP-Hard</td><td>Every NP problem reduces to it (not necessarily in NP)</td><td>At least as hard as NP-Complete; may not be in NP</td></tr>
</table></div>
<h3>Venn Diagram (assuming P ≠ NP)</h3>
<div class="code-block">┌──────────────────────────────────────────────┐
│                   NP-Hard                    │
│  ┌────────────────────────────────────────┐  │
│  │            NP                          │  │
│  │  ┌─────────────────────┐              │  │
│  │  │    NP-Complete      │              │  │
│  │  │  ┌─────────┐        │              │  │
│  │  │  │    P    │        │              │  │
│  │  │  └─────────┘        │              │  │
│  │  └─────────────────────┘              │  │
│  └────────────────────────────────────────┘  │
└──────────────────────────────────────────────┘</div>
<h3>Examples of Each Class</h3>
<div class="table-wrap"><table class="ans-table">
<tr><th>Class</th><th>Examples</th></tr>
<tr><td>P</td><td>Sorting, Shortest path (Dijkstra), MST (Prim/Kruskal), Binary search</td></tr>
<tr><td>NP (not in P, if P≠NP)</td><td>Subset Sum, Vertex Cover (decision), Graph Coloring (decision)</td></tr>
<tr><td>NP-Complete</td><td>SAT, 3-SAT, Hamiltonian Cycle, TSP (decision), Clique, 0/1 Knapsack (decision)</td></tr>
<tr><td>NP-Hard (not NP-Complete)</td><td>TSP (optimization), Halting problem, QSAT</td></tr>
</table></div>
<h3>Relationships</h3>
<ul>
  <li>P ⊆ NP ⊆ NP-Hard</li>
  <li>NP-Complete = NP ∩ NP-Hard</li>
  <li>If P = NP: P = NP = NP-Complete (all collapse into one class)</li>
  <li>Most researchers believe P ≠ NP, but it is unproven</li>
</ul>
<div class="note-box">This is one of the most important open problems in computer science. A proof that P=NP or P≠NP would win a $1,000,000 Clay Millennium Prize.</div>
`},
  { id:35, mod:6, title:"Polynomial-time reduction with example", answer: `
<h3>Definition</h3>
<p>A polynomial-time reduction from problem A to problem B (written A ≤ₚ B) is a polynomial-time computable function f such that for every instance x of A, x ∈ A if and only if f(x) ∈ B.</p>
<p>Meaning: If we can solve B efficiently, we can use f to solve A efficiently by transforming A-instances to B-instances.</p>
<h3>Formal Definition</h3>
<div class="code-block">A ≤ₚ B means:
  There exists a function f computable in polynomial time such that:
  x ∈ A  ⟺  f(x) ∈ B

Consequence: If B ∈ P, then A ∈ P
             If A is NP-Hard, then B is NP-Hard</div>
<h3>Purpose in Complexity Theory</h3>
<ul>
  <li>Proving NP-Completeness: show known NP-Complete problem reduces to new problem</li>
  <li>Showing relative hardness: A ≤ₚ B means "B is at least as hard as A"</li>
  <li>Proving no polynomial algorithm for A implies none for B (if A ≤ₚ B)</li>
</ul>
<h3>Example: 3-SAT ≤ₚ Clique</h3>
<p>Show that if Clique is in P, then 3-SAT is in P.</p>
<div class="code-block">3-SAT instance: φ = (x₁∨¬x₂∨x₃) ∧ (¬x₁∨x₂∨x₃) ∧ (x₁∨x₂∨¬x₃)
                  3 clauses, each with 3 literals

Reduction f(φ): Build graph G as follows:
  - For each clause Cᵢ, create 3 nodes (one per literal)
  - Add edge between nodes in different clauses if:
    they are NOT complements (not xᵢ and ¬xᵢ)
  
φ is satisfiable ⟺ G has a clique of size k = 3 (number of clauses)</div>
<div class="code-block">Example graph G from φ above (3 clauses → need clique of size 3):
  Clause 1: {x₁, ¬x₂, x₃}  → nodes 1a, 1b, 1c
  Clause 2: {¬x₁, x₂, x₃}  → nodes 2a, 2b, 2c
  Clause 3: {x₁, x₂, ¬x₃}  → nodes 3a, 3b, 3c

  Edges: 1a-2b, 1a-2c, 1b-2a, 1b-2c, 1c-2a, 1c-2b, ...
  (no edges within same clause, no edges between complements)
  
  Satisfying assignment x₁=T,x₂=T,x₃=T corresponds to clique {1a,2c,3b}
  (x₁ from clause 1, x₃ from clause 2, x₂ from clause 3)</div>
<h3>Another Example: Independent Set ≤ₚ Clique</h3>
<div class="code-block">G has an independent set of size k
⟺ complement graph Ḡ has a clique of size k

Reduction: f(G, k) = (Ḡ, k)   [compute complement in O(V²)]
This is a polynomial-time reduction.</div>
<div class="complexity-box"><span>Key insight:</span> Reductions preserve hardness upward — if A ≤ₚ B and A is NP-Hard, then B is NP-Hard. This is how we prove new problems are NP-Complete.</div>
`}
];
