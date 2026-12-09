// Questions for class W4. Edit the text, then upload this file to GitHub (same name).
// Fields: t title, lv topic, d description, i input, o output, x example, s default stdin, f format note, h hidden main() used to run LeetCode-style classes ({C} = Solution(). prefix).
window.PROBLEMS=[
 {
   "t": "GCD",
   "lv": "Math",
   "d": "Write two functions that compute the greatest common divisor (GCD) of two integers using the Euclidean algorithm: gcd_recursive(a, b) and gcd_iterative(a, b). Read two numbers and print the GCD found by each function.",
   "i": "One line with two positive integers a and b.",
   "o": "Print two lines:\nRecursive GCD: <value>\nIterative GCD: <value>",
   "x": "Input:\n48 18\nOutput:\nRecursive GCD: 6\nIterative GCD: 6\n48 mod 18 = 12, 18 mod 12 = 6, 12 mod 6 = 0, so the GCD is 6.",
   "s": "48 18",
   "f": "Format: a b. Euclid: gcd(a, 0) = a, otherwise gcd(a, b) = gcd(b, a % b). Write a complete program with main()."
 },
 {
   "t": "LCM",
   "lv": "Math",
   "d": "The least common multiple is LCM(a, b) = |a * b| / GCD(a, b). Write a recursive function for the GCD and a function lcm(a, b) that uses it. Read two numbers and print their GCD and their LCM.",
   "i": "One line with two positive integers a and b.",
   "o": "Print two lines:\nRecursive GCD: <value>\nLCM: <value>",
   "x": "Input:\n12 18\nOutput:\nRecursive GCD: 6\nLCM: 36\n12 * 18 / 6 = 36.",
   "s": "12 18",
   "f": "Format: a b. To avoid overflow compute (a / gcd) * b and use long long. Write a complete program with main()."
 },
 {
   "t": "findIntersection (line and line)",
   "lv": "Geometry",
   "d": "Two lines are given in slope-intercept form: y = m1*x + c1 and y = m2*x + c2. Determine whether they intersect at one point, are parallel, or are the same line.",
   "i": "First line: m1 c1 (slope and intercept of line 1).\nSecond line: m2 c2 (slope and intercept of line 2).",
   "o": "If the lines meet at one point print: The lines intersect at (x, y)\nIf they are the same line print: The lines are the same (infinite intersections).\nIf they are parallel print: The lines are parallel and do not intersect.",
   "x": "Input:\n-1 4\n1 0\nOutput:\nThe lines intersect at (2, 2)\ny = -x + 4 and y = x meet at x = (c2 - c1) / (m1 - m2) = 2, then y = m1*x + c1 = 2.",
   "s": "-1 4\n1 0",
   "f": "Format: m1 c1, then m2 c2 (use double). If m1 == m2 the lines are parallel or the same; otherwise x = (c2 - c1) / (m1 - m2). Write a complete program with main()."
 },
 {
   "t": "Knapsack",
   "lv": "Dynamic programming",
   "d": "There are n items. Item i has a weight and a value. A bag can carry total weight at most capacity. Each item can be taken at most once (0/1 knapsack). Write a recursive function kSackRec(w, weight, value, dp, index) with memoization (a 2D dp table filled with -1) that returns the maximum total value that fits in the bag. For every item you either take it or skip it.",
   "i": "First line: n, the number of items.\nSecond line: n integers, the weights.\nThird line: n integers, the values.\nFourth line: capacity of the bag.",
   "o": "Print the maximum total value.",
   "x": "Input:\n3\n6 4 15\n100 80 1000\n10\nOutput:\n180\nThe item with weight 15 is too heavy. Taking the items with weights 6 and 4 (total weight 10) gives 100 + 80 = 180.",
   "s": "3\n6 4 15\n100 80 1000\n10",
   "f": "Format: n, then the weights, then the values, then the capacity. Use vector<int> weight, vector<int> value and vector<vector<int>> dp(n, vector<int>(capacity + 1, -1)). Write a complete program with main()."
 }
];
