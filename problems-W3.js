// Questions for class W3. Edit the text, then upload this file to GitHub (same name).
// Fields: t title, lv topic, d description, i input, o output, x example, s default stdin, f format note, h hidden main() used to run LeetCode-style classes ({C} = Solution(). prefix).
window.PROBLEMS=[
 {
   "t": "Maximum GCD",
   "lv": "Math",
   "d": "For each test case you are given an integer n. Consider all pairs of distinct integers a and b with 1 <= a < b <= n. Find the largest possible value of gcd(a, b) over all such pairs.",
   "i": "The first line contains t, the number of test cases.\nEach of the next t lines contains one integer n (2 <= n <= 10^6).",
   "o": "For each test case print the maximum possible gcd(a, b) on its own line.",
   "x": "Input:\n2\n3\n5\nOutput:\n1\n2\nFor n = 5 the best pair is (2, 4) with gcd 2. In general the answer is floor(n / 2).",
   "s": "2\n3\n5",
   "f": "Format: t, then t lines each with n. Write a complete program with main()."
 },
 {
   "t": "LCM",
   "lv": "Math",
   "d": "Given an integer b, consider every integer a from 1 to 10^18 and compute lcm(a, b) / a. Determine how many distinct values this expression can take.",
   "i": "One integer b (1 <= b <= 10^10).",
   "o": "Print the number of distinct values of lcm(a, b) / a.",
   "x": "Input:\n12\nOutput:\n6\nThe possible values are the positive divisors of 12: 1, 2, 3, 4, 6, 12. So the answer is the number of divisors of b.",
   "s": "12",
   "f": "Format: one number b. Use long long. Write a complete program with main()."
 },
 {
   "t": "findCircleLineIntersection",
   "lv": "Geometry",
   "d": "A circle and a line are given. Depending on their positions there may be no intersection, one tangent point, or two intersection points. Find how many intersection points exist and their coordinates.",
   "i": "First line: h k r, the circle center (h, k) and radius r.\nSecond line: A B C, the line Ax + By + C = 0.",
   "o": "Print the number of intersection points: 0, 1 or 2.\nIf there are points, print each one on its own line as: x y (2 decimal places). When there are two points, print the one with the smaller x first (smaller y if x is equal).",
   "x": "Input:\n0 0 5\n0 1 0\nOutput:\n2\n-5.00 0.00\n5.00 0.00\nThe line y = 0 passes through the center, so it meets the circle at both ends of a diameter.",
   "s": "0 0 5\n0 1 0",
   "f": "Format: h k r, then A B C. Use double and compare the distance with r using a small epsilon (1e-9). Write a complete program with main()."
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
