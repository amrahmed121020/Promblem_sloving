// Questions for class W3. Edit the text, then upload this file to GitHub (same name).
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
   "d": "There are n items. Item i has weight w_i and value v_i. You have a bag that can carry total weight at most W. Each item can be taken at most once (0/1 knapsack). Find the maximum total value you can carry.",
   "i": "First line: n and W (1 <= n <= 100, 1 <= W <= 10^4).\nThen n lines, each with w_i and v_i.",
   "o": "Print the maximum total value.",
   "x": "Input:\n3 50\n10 60\n20 100\n30 120\nOutput:\n220\nTake the items with weights 20 and 30 (values 100 + 120 = 220).",
   "s": "3 50\n10 60\n20 100\n30 120",
   "f": "Format: n W, then n lines of: weight value. Write a complete program with main()."
 }
];
