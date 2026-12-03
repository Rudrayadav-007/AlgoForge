export interface SeedProblem {
  id: string;
  title: string;
  description: string;
  difficulty: "EASY" | "MEDIUM" | "HARD";
  tags: string[];
  constraints: string;
  hints: string;
  editorial: string;
  testCases: { input: string; output: string }[];
  examples: {
    JAVASCRIPT: { input: string; output: string; explanation: string };
    PYTHON: { input: string; output: string; explanation: string };
    JAVA: { input: string; output: string; explanation: string };
  };
  codeSnippets: {
    JAVASCRIPT: string;
    PYTHON: string;
    JAVA: string;
  };
  referenceSolutions: {
    JAVASCRIPT: string;
    PYTHON: string;
    JAVA: string;
  };
}

export const CLASSIC_DSA_PROBLEMS: SeedProblem[] = [
  {
    id: "seed_prob_01_two_sum",
    title: "Two Sum",
    description:
      "Given an array of integers nums and an integer target, return the two 0-based indices i and j (i < j) such that nums[i] + nums[j] == target, separated by a single space. You may assume that each input has exactly one solution, and you may not use the same element twice.",
    difficulty: "EASY",
    tags: ["Array", "Hash Table"],
    constraints:
      "2 <= nums.length <= 10^4\n-10^9 <= nums[i] <= 10^9\n-10^9 <= target <= 10^9\nOnly one valid answer exists.",
    hints:
      "Use a hash map to store each number's index as you iterate. For each value x, check if (target - x) has already been seen.",
    editorial:
      "A single pass with a hash map solves Two Sum in O(n) time and O(n) space by storing previously visited numbers and looking up the complement target - nums[i] in O(1) average time.",
    testCases: [
      { input: "2 7 11 15\n9", output: "0 1" },
      { input: "3 2 4\n6", output: "1 2" },
      { input: "3 3\n6", output: "0 1" },
      { input: "-1 -2 -3 -4 -5\n-8", output: "2 4" },
    ],
    examples: {
      JAVASCRIPT: {
        input: "nums = [2, 7, 11, 15], target = 9",
        output: "0 1",
        explanation: "Because nums[0] + nums[1] == 9, we output 0 1.",
      },
      PYTHON: {
        input: "nums = [3, 2, 4], target = 6",
        output: "1 2",
        explanation: "Because nums[1] + nums[2] == 6, we output 1 2.",
      },
      JAVA: {
        input: "nums = [3, 3], target = 6",
        output: "0 1",
        explanation: "Because nums[0] + nums[1] == 6, we output 0 1.",
      },
    },
    codeSnippets: {
      JAVASCRIPT: `const fs = require("fs");

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
function twoSum(nums, target) {
  // Write your code here
  return [];
}

const lines = fs.readFileSync(0, "utf8").trim().split(/\\r?\\n/);
const nums = lines[0].trim().split(/\\s+/).map(Number);
const target = parseInt(lines[1].trim(), 10);
console.log(twoSum(nums, target).join(" "));`,
      PYTHON: `import sys

class Solution:
    def twoSum(self, nums: list[int], target: int) -> list[int]:
        # Write your code here
        return []

if __name__ == "__main__":
    lines = sys.stdin.read().strip().splitlines()
    nums = list(map(int, lines[0].split()))
    target = int(lines[1].strip())
    res = Solution().twoSum(nums, target)
    print(f"{res[0]} {res[1]}")`,
      JAVA: `import java.util.*;

public class Main {
    public static int[] twoSum(int[] nums, int target) {
        // Write your code here
        return new int[]{};
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parts = sc.nextLine().trim().split("\\\\s+");
        int[] nums = new int[parts.length];
        for (int i = 0; i < parts.length; i++) {
            nums[i] = Integer.parseInt(parts[i]);
        }
        int target = Integer.parseInt(sc.nextLine().trim());
        int[] res = twoSum(nums, target);
        System.out.println(res[0] + " " + res[1]);
    }
}`,
    },
    referenceSolutions: {
      JAVASCRIPT: `const fs = require("fs");

function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const comp = target - nums[i];
    if (seen.has(comp)) {
      return [seen.get(comp), i];
    }
    seen.set(nums[i], i);
  }
  return [];
}

const lines = fs.readFileSync(0, "utf8").trim().split(/\\r?\\n/);
const nums = lines[0].trim().split(/\\s+/).map(Number);
const target = parseInt(lines[1].trim(), 10);
console.log(twoSum(nums, target).join(" "));`,
      PYTHON: `import sys

class Solution:
    def twoSum(self, nums: list[int], target: int) -> list[int]:
        seen = {}
        for i, num in enumerate(nums):
            comp = target - num
            if comp in seen:
                return [seen[comp], i]
            seen[num] = i
        return []

if __name__ == "__main__":
    lines = sys.stdin.read().strip().splitlines()
    nums = list(map(int, lines[0].split()))
    target = int(lines[1].strip())
    res = Solution().twoSum(nums, target)
    print(f"{res[0]} {res[1]}")`,
      JAVA: `import java.util.*;

public class Main {
    public static int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int comp = target - nums[i];
            if (seen.containsKey(comp)) {
                return new int[]{seen.get(comp), i};
            }
            seen.put(nums[i], i);
        }
        return new int[]{};
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parts = sc.nextLine().trim().split("\\\\s+");
        int[] nums = new int[parts.length];
        for (int i = 0; i < parts.length; i++) {
            nums[i] = Integer.parseInt(parts[i]);
        }
        int target = Integer.parseInt(sc.nextLine().trim());
        int[] res = twoSum(nums, target);
        System.out.println(res[0] + " " + res[1]);
    }
}`,
    },
  },
  {
    id: "seed_prob_02_valid_palindrome",
    title: "Valid Palindrome",
    description:
      "A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Alphanumeric characters include letters and numbers. Given a string s, print true if it is a palindrome, or false otherwise.",
    difficulty: "EASY",
    tags: ["String", "Two Pointers"],
    constraints:
      "1 <= s.length <= 2 * 10^5\ns consists only of printable ASCII characters.",
    hints:
      "Use two pointers starting at the left and right ends of the string, skipping non-alphanumeric characters and comparing lowercase characters.",
    editorial:
      "Scanning from both ends with two pointers checks whether filtered alphanumeric characters match in O(n) time and O(1) extra space.",
    testCases: [
      { input: "A man, a plan, a canal: Panama", output: "true" },
      { input: "race a car", output: "false" },
      { input: " ", output: "true" },
      { input: "0P", output: "false" },
    ],
    examples: {
      JAVASCRIPT: {
        input: 's = "A man, a plan, a canal: Panama"',
        output: "true",
        explanation: '"amanaplanacanalpanama" is a palindrome.',
      },
      PYTHON: {
        input: 's = "race a car"',
        output: "false",
        explanation: '"raceacar" is not a palindrome.',
      },
      JAVA: {
        input: 's = " "',
        output: "true",
        explanation:
          "After removing non-alphanumeric characters, s is empty, which reads the same forward and backward.",
      },
    },
    codeSnippets: {
      JAVASCRIPT: `const fs = require("fs");

/**
 * @param {string} s
 * @return {boolean}
 */
function isPalindrome(s) {
  // Write your code here
  return false;
}

const input = fs.readFileSync(0, "utf8").replace(/\\r?\\n$/, "");
console.log(isPalindrome(input) ? "true" : "false");`,
      PYTHON: `import sys

class Solution:
    def isPalindrome(self, s: str) -> bool:
        # Write your code here
        return False

if __name__ == "__main__":
    s = sys.stdin.read().rstrip("\\r\\n")
    print(str(Solution().isPalindrome(s)).lower())`,
      JAVA: `import java.util.Scanner;

public class Main {
    public static boolean isPalindrome(String s) {
        // Write your code here
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String input = sc.hasNextLine() ? sc.nextLine() : "";
        System.out.println(isPalindrome(input) ? "true" : "false");
    }
}`,
    },
    referenceSolutions: {
      JAVASCRIPT: `const fs = require("fs");

function isPalindrome(s) {
  const cleaned = s.toLowerCase().replace(/[^a-z0-9]/g, "");
  let left = 0;
  let right = cleaned.length - 1;
  while (left < right) {
    if (cleaned[left] !== cleaned[right]) return false;
    left++;
    right--;
  }
  return true;
}

const input = fs.readFileSync(0, "utf8").replace(/\\r?\\n$/, "");
console.log(isPalindrome(input) ? "true" : "false");`,
      PYTHON: `import sys

class Solution:
    def isPalindrome(self, s: str) -> bool:
        filtered = [c.lower() for c in s if c.isalnum()]
        return filtered == filtered[::-1]

if __name__ == "__main__":
    s = sys.stdin.read().rstrip("\\r\\n")
    print(str(Solution().isPalindrome(s)).lower())`,
      JAVA: `import java.util.Scanner;

public class Main {
    public static boolean isPalindrome(String s) {
        String cleaned = s.replaceAll("[^a-zA-Z0-9]", "").toLowerCase();
        int left = 0, right = cleaned.length() - 1;
        while (left < right) {
            if (cleaned.charAt(left) != cleaned.charAt(right)) return false;
            left++;
            right--;
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String input = sc.hasNextLine() ? sc.nextLine() : "";
        System.out.println(isPalindrome(input) ? "true" : "false");
    }
}`,
    },
  },
  {
    id: "seed_prob_03_valid_parentheses",
    title: "Valid Parentheses",
    description:
      "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid. An input string is valid if open brackets are closed by the same type of brackets, open brackets are closed in the correct order, and every close bracket has a corresponding open bracket of the same type.",
    difficulty: "EASY",
    tags: ["String", "Stack"],
    constraints:
      "1 <= s.length <= 10^4\ns consists of parentheses only '()[]{}'.",
    hints:
      "Use a stack. Push opening brackets onto the stack, and when a closing bracket appears, verify it matches the top of the stack.",
    editorial:
      "A stack tracks unmatched opening brackets in LIFO order, ensuring each closing bracket pairs with the most recent unclosed opening bracket in O(n) time.",
    testCases: [
      { input: "()", output: "true" },
      { input: "()[]{}", output: "true" },
      { input: "(]", output: "false" },
      { input: "([)]", output: "false" },
      { input: "{[]}", output: "true" },
    ],
    examples: {
      JAVASCRIPT: {
        input: 's = "()[]{}"',
        output: "true",
        explanation: "Every opening bracket is closed in the proper order.",
      },
      PYTHON: {
        input: 's = "(]"',
        output: "false",
        explanation: "The closing bracket ']' does not match '('.",
      },
      JAVA: {
        input: 's = "{[]}"',
        output: "true",
        explanation: "Nested brackets are closed in reverse order of opening.",
      },
    },
    codeSnippets: {
      JAVASCRIPT: `const fs = require("fs");

/**
 * @param {string} s
 * @return {boolean}
 */
function isValid(s) {
  // Write your code here
  return false;
}

const s = fs.readFileSync(0, "utf8").trim();
console.log(isValid(s) ? "true" : "false");`,
      PYTHON: `import sys

class Solution:
    def isValid(self, s: str) -> bool:
        # Write your code here
        return False

if __name__ == "__main__":
    s = sys.stdin.read().strip()
    print(str(Solution().isValid(s)).lower())`,
      JAVA: `import java.util.*;

public class Main {
    public static boolean isValid(String s) {
        // Write your code here
        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine().trim();
        System.out.println(isValid(s) ? "true" : "false");
    }
}`,
    },
    referenceSolutions: {
      JAVASCRIPT: `const fs = require("fs");

function isValid(s) {
  const stack = [];
  const pairs = { ")": "(", "]": "[", "}": "{" };
  for (const ch of s) {
    if (ch === "(" || ch === "[" || ch === "{") {
      stack.push(ch);
    } else if (stack.pop() !== pairs[ch]) {
      return false;
    }
  }
  return stack.length === 0;
}

const s = fs.readFileSync(0, "utf8").trim();
console.log(isValid(s) ? "true" : "false");`,
      PYTHON: `import sys

class Solution:
    def isValid(self, s: str) -> bool:
        stack = []
        pairs = {")": "(", "]": "[", "}": "{"}
        for ch in s:
            if ch in "([{":
                stack.append(ch)
            elif not stack or stack.pop() != pairs.get(ch):
                return False
        return len(stack) == 0

if __name__ == "__main__":
    s = sys.stdin.read().strip()
    print(str(Solution().isValid(s)).lower())`,
      JAVA: `import java.util.*;

public class Main {
    public static boolean isValid(String s) {
        Deque<Character> stack = new ArrayDeque<>();
        for (char ch : s.toCharArray()) {
            if (ch == '(' || ch == '[' || ch == '{') {
                stack.push(ch);
            } else {
                if (stack.isEmpty()) return false;
                char open = stack.pop();
                if ((ch == ')' && open != '(') ||
                    (ch == ']' && open != '[') ||
                    (ch == '}' && open != '{')) {
                    return false;
                }
            }
        }
        return stack.isEmpty();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine().trim();
        System.out.println(isValid(s) ? "true" : "false");
    }
}`,
    },
  },
  {
    id: "seed_prob_04_climbing_stairs",
    title: "Climbing Stairs",
    description:
      "You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
    difficulty: "EASY",
    tags: ["Dynamic Programming", "Math", "Memoization"],
    constraints: "1 <= n <= 45",
    hints:
      "To reach step n, you must arrive from step n - 1 or step n - 2. Sum the ways to reach those two steps.",
    editorial:
      "The recurrence ways(n) = ways(n - 1) + ways(n - 2) matches the Fibonacci sequence and can be computed iteratively in O(n) time and O(1) space.",
    testCases: [
      { input: "2", output: "2" },
      { input: "3", output: "3" },
      { input: "4", output: "5" },
      { input: "5", output: "8" },
      { input: "10", output: "89" },
    ],
    examples: {
      JAVASCRIPT: {
        input: "n = 2",
        output: "2",
        explanation: "There are two ways: (1 + 1) and (2).",
      },
      PYTHON: {
        input: "n = 3",
        output: "3",
        explanation: "There are three ways: (1+1+1), (1+2), and (2+1).",
      },
      JAVA: {
        input: "n = 4",
        output: "5",
        explanation: "There are five distinct ways to climb 4 steps.",
      },
    },
    codeSnippets: {
      JAVASCRIPT: `const fs = require("fs");

/**
 * @param {number} n
 * @return {number}
 */
function climbStairs(n) {
  // Write your code here
  return 0;
}

const n = parseInt(fs.readFileSync(0, "utf8").trim(), 10);
console.log(climbStairs(n));`,
      PYTHON: `import sys

class Solution:
    def climbStairs(self, n: int) -> int:
        # Write your code here
        return 0

if __name__ == "__main__":
    n = int(sys.stdin.read().strip())
    print(Solution().climbStairs(n))`,
      JAVA: `import java.util.Scanner;

public class Main {
    public static int climbStairs(int n) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = Integer.parseInt(sc.nextLine().trim());
        System.out.println(climbStairs(n));
    }
}`,
    },
    referenceSolutions: {
      JAVASCRIPT: `const fs = require("fs");

function climbStairs(n) {
  if (n <= 2) return n;
  let prev2 = 1;
  let prev1 = 2;
  for (let i = 3; i <= n; i++) {
    const cur = prev1 + prev2;
    prev2 = prev1;
    prev1 = cur;
  }
  return prev1;
}

const n = parseInt(fs.readFileSync(0, "utf8").trim(), 10);
console.log(climbStairs(n));`,
      PYTHON: `import sys

class Solution:
    def climbStairs(self, n: int) -> int:
        if n <= 2:
            return n
        prev2, prev1 = 1, 2
        for _ in range(3, n + 1):
            prev2, prev1 = prev1, prev1 + prev2
        return prev1

if __name__ == "__main__":
    n = int(sys.stdin.read().strip())
    print(Solution().climbStairs(n))`,
      JAVA: `import java.util.Scanner;

public class Main {
    public static int climbStairs(int n) {
        if (n <= 2) return n;
        int prev2 = 1, prev1 = 2;
        for (int i = 3; i <= n; i++) {
            int cur = prev1 + prev2;
            prev2 = prev1;
            prev1 = cur;
        }
        return prev1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = Integer.parseInt(sc.nextLine().trim());
        System.out.println(climbStairs(n));
    }
}`,
    },
  },
  {
    id: "seed_prob_05_best_time_stock",
    title: "Best Time to Buy and Sell Stock",
    description:
      "You are given an array prices where prices[i] is the price of a given stock on the ith day. You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock. Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.",
    difficulty: "EASY",
    tags: ["Array", "Dynamic Programming", "Greedy"],
    constraints: "1 <= prices.length <= 10^5\n0 <= prices[i] <= 10^4",
    hints:
      "Track the minimum stock price seen so far as you scan left to right, and compute the best profit if sold on the current day.",
    editorial:
      "Maintaining the running minimum price allows calculating the maximum profit in a single O(n) pass with O(1) extra space.",
    testCases: [
      { input: "7 1 5 3 6 4", output: "5" },
      { input: "7 6 4 3 1", output: "0" },
      { input: "2 4 1", output: "2" },
      { input: "1 2", output: "1" },
    ],
    examples: {
      JAVASCRIPT: {
        input: "prices = [7, 1, 5, 3, 6, 4]",
        output: "5",
        explanation: "Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6 - 1 = 5.",
      },
      PYTHON: {
        input: "prices = [7, 6, 4, 3, 1]",
        output: "0",
        explanation: "No profitable transaction is possible, so max profit is 0.",
      },
      JAVA: {
        input: "prices = [2, 4, 1]",
        output: "2",
        explanation: "Buy at price 2 and sell at price 4 for a profit of 2.",
      },
    },
    codeSnippets: {
      JAVASCRIPT: `const fs = require("fs");

/**
 * @param {number[]} prices
 * @return {number}
 */
function maxProfit(prices) {
  // Write your code here
  return 0;
}

const prices = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(maxProfit(prices));`,
      PYTHON: `import sys

class Solution:
    def maxProfit(self, prices: list[int]) -> int:
        # Write your code here
        return 0

if __name__ == "__main__":
    prices = list(map(int, sys.stdin.read().split()))
    print(Solution().maxProfit(prices))`,
      JAVA: `import java.util.*;

public class Main {
    public static int maxProfit(int[] prices) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parts = sc.nextLine().trim().split("\\\\s+");
        int[] prices = new int[parts.length];
        for (int i = 0; i < parts.length; i++) {
            prices[i] = Integer.parseInt(parts[i]);
        }
        System.out.println(maxProfit(prices));
    }
}`,
    },
    referenceSolutions: {
      JAVASCRIPT: `const fs = require("fs");

function maxProfit(prices) {
  let minPrice = Infinity;
  let best = 0;
  for (const p of prices) {
    if (p < minPrice) minPrice = p;
    else if (p - minPrice > best) best = p - minPrice;
  }
  return best;
}

const prices = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(maxProfit(prices));`,
      PYTHON: `import sys

class Solution:
    def maxProfit(self, prices: list[int]) -> int:
        min_price = float("inf")
        best = 0
        for p in prices:
            if p < min_price:
                min_price = p
            elif p - min_price > best:
                best = p - min_price
        return best

if __name__ == "__main__":
    prices = list(map(int, sys.stdin.read().split()))
    print(Solution().maxProfit(prices))`,
      JAVA: `import java.util.*;

public class Main {
    public static int maxProfit(int[] prices) {
        int minPrice = Integer.MAX_VALUE;
        int best = 0;
        for (int p : prices) {
            if (p < minPrice) minPrice = p;
            else if (p - minPrice > best) best = p - minPrice;
        }
        return best;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parts = sc.nextLine().trim().split("\\\\s+");
        int[] prices = new int[parts.length];
        for (int i = 0; i < parts.length; i++) {
            prices[i] = Integer.parseInt(parts[i]);
        }
        System.out.println(maxProfit(prices));
    }
}`,
    },
  },
  {
    id: "seed_prob_06_max_subarray",
    title: "Maximum Subarray",
    description:
      "Given an integer array nums, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.",
    difficulty: "MEDIUM",
    tags: ["Array", "Dynamic Programming", "Divide and Conquer"],
    constraints: "1 <= nums.length <= 10^5\n-10^4 <= nums[i] <= 10^4",
    hints:
      "At each index, decide whether to extend the previous subarray sum or start a new subarray at the current element (Kadane's algorithm).",
    editorial:
      "Kadane's algorithm maintains currentSum = max(nums[i], currentSum + nums[i]) and tracks the global maximum in O(n) time and O(1) space.",
    testCases: [
      { input: "-2 1 -3 4 -1 2 1 -5 4", output: "6" },
      { input: "1", output: "1" },
      { input: "5 4 -1 7 8", output: "23" },
      { input: "-3 -2 -5 -1", output: "-1" },
    ],
    examples: {
      JAVASCRIPT: {
        input: "nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]",
        output: "6",
        explanation: "The subarray [4, -1, 2, 1] has the largest sum 6.",
      },
      PYTHON: {
        input: "nums = [5, 4, -1, 7, 8]",
        output: "23",
        explanation: "The entire array [5, 4, -1, 7, 8] has the largest sum 23.",
      },
      JAVA: {
        input: "nums = [-3, -2, -5, -1]",
        output: "-1",
        explanation: "The single-element subarray [-1] has the largest sum -1.",
      },
    },
    codeSnippets: {
      JAVASCRIPT: `const fs = require("fs");

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxSubArray(nums) {
  // Write your code here
  return 0;
}

const nums = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(maxSubArray(nums));`,
      PYTHON: `import sys

class Solution:
    def maxSubArray(self, nums: list[int]) -> int:
        # Write your code here
        return 0

if __name__ == "__main__":
    nums = list(map(int, sys.stdin.read().split()))
    print(Solution().maxSubArray(nums))`,
      JAVA: `import java.util.*;

public class Main {
    public static int maxSubArray(int[] nums) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parts = sc.nextLine().trim().split("\\\\s+");
        int[] nums = new int[parts.length];
        for (int i = 0; i < parts.length; i++) {
            nums[i] = Integer.parseInt(parts[i]);
        }
        System.out.println(maxSubArray(nums));
    }
}`,
    },
    referenceSolutions: {
      JAVASCRIPT: `const fs = require("fs");

function maxSubArray(nums) {
  let cur = nums[0];
  let best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    cur = Math.max(nums[i], cur + nums[i]);
    best = Math.max(best, cur);
  }
  return best;
}

const nums = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(maxSubArray(nums));`,
      PYTHON: `import sys

class Solution:
    def maxSubArray(self, nums: list[int]) -> int:
        cur = best = nums[0]
        for x in nums[1:]:
            cur = max(x, cur + x)
            best = max(best, cur)
        return best

if __name__ == "__main__":
    nums = list(map(int, sys.stdin.read().split()))
    print(Solution().maxSubArray(nums))`,
      JAVA: `import java.util.*;

public class Main {
    public static int maxSubArray(int[] nums) {
        int cur = nums[0];
        int best = nums[0];
        for (int i = 1; i < nums.length; i++) {
            cur = Math.max(nums[i], cur + nums[i]);
            best = Math.max(best, cur);
        }
        return best;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parts = sc.nextLine().trim().split("\\\\s+");
        int[] nums = new int[parts.length];
        for (int i = 0; i < parts.length; i++) {
            nums[i] = Integer.parseInt(parts[i]);
        }
        System.out.println(maxSubArray(nums));
    }
}`,
    },
  },
  {
    id: "seed_prob_07_longest_substring",
    title: "Longest Substring Without Repeating Characters",
    description:
      "Given a string s, find the length of the longest substring without duplicate characters.",
    difficulty: "MEDIUM",
    tags: ["Hash Table", "String", "Sliding Window"],
    constraints:
      "0 <= s.length <= 5 * 10^4\ns consists of English letters, digits, symbols and spaces.",
    hints:
      "Maintain a sliding window [left, right] and a map storing the latest index of each character to jump left past duplicates.",
    editorial:
      "A sliding window paired with a character-to-last-index map finds the longest unique substring in O(n) time and O(min(n, charset)) space.",
    testCases: [
      { input: "abcabcbb", output: "3" },
      { input: "bbbbb", output: "1" },
      { input: "pwwkew", output: "3" },
      { input: "dvdf", output: "3" },
    ],
    examples: {
      JAVASCRIPT: {
        input: 's = "abcabcbb"',
        output: "3",
        explanation: 'The answer is "abc", with length 3.',
      },
      PYTHON: {
        input: 's = "bbbbb"',
        output: "1",
        explanation: 'The answer is "b", with length 1.',
      },
      JAVA: {
        input: 's = "pwwkew"',
        output: "3",
        explanation: 'The answer is "wke", with length 3.',
      },
    },
    codeSnippets: {
      JAVASCRIPT: `const fs = require("fs");

/**
 * @param {string} s
 * @return {number}
 */
function lengthOfLongestSubstring(s) {
  // Write your code here
  return 0;
}

const s = fs.readFileSync(0, "utf8").replace(/\\r?\\n$/, "");
console.log(lengthOfLongestSubstring(s));`,
      PYTHON: `import sys

class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        # Write your code here
        return 0

if __name__ == "__main__":
    s = sys.stdin.read().rstrip("\\r\\n")
    print(Solution().lengthOfLongestSubstring(s))`,
      JAVA: `import java.util.*;

public class Main {
    public static int lengthOfLongestSubstring(String s) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        System.out.println(lengthOfLongestSubstring(s));
    }
}`,
    },
    referenceSolutions: {
      JAVASCRIPT: `const fs = require("fs");

function lengthOfLongestSubstring(s) {
  const lastSeen = new Map();
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    if (lastSeen.has(ch) && lastSeen.get(ch) >= left) {
      left = lastSeen.get(ch) + 1;
    }
    lastSeen.set(ch, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}

const s = fs.readFileSync(0, "utf8").replace(/\\r?\\n$/, "");
console.log(lengthOfLongestSubstring(s));`,
      PYTHON: `import sys

class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        last_seen = {}
        left = 0
        best = 0
        for right, ch in enumerate(s):
            if ch in last_seen and last_seen[ch] >= left:
                left = last_seen[ch] + 1
            last_seen[ch] = right
            best = max(best, right - left + 1)
        return best

if __name__ == "__main__":
    s = sys.stdin.read().rstrip("\\r\\n")
    print(Solution().lengthOfLongestSubstring(s))`,
      JAVA: `import java.util.*;

public class Main {
    public static int lengthOfLongestSubstring(String s) {
        Map<Character, Integer> lastSeen = new HashMap<>();
        int left = 0, best = 0;
        for (int right = 0; right < s.length(); right++) {
            char ch = s.charAt(right);
            if (lastSeen.containsKey(ch) && lastSeen.get(ch) >= left) {
                left = lastSeen.get(ch) + 1;
            }
            lastSeen.put(ch, right);
            best = Math.max(best, right - left + 1);
        }
        return best;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        System.out.println(lengthOfLongestSubstring(s));
    }
}`,
    },
  },
  {
    id: "seed_prob_08_container_water",
    title: "Container With Most Water",
    description:
      "You are given an integer array height of length n. There are n vertical lines drawn such that the two endpoints of the ith line are (i, 0) and (i, height[i]). Find two lines that together with the x-axis form a container, such that the container contains the most water. Return the maximum amount of water a container can store.",
    difficulty: "MEDIUM",
    tags: ["Array", "Two Pointers", "Greedy"],
    constraints: "2 <= n <= 10^5\n0 <= height[i] <= 10^4",
    hints:
      "Start with two pointers at the widest ends (0 and n - 1). Always move the pointer pointing to the shorter line inward.",
    editorial:
      "Because area is limited by the shorter vertical line, moving the taller line inward can never increase area for that width. Greedily advancing the shorter pointer finds the maximum in O(n) time and O(1) space.",
    testCases: [
      { input: "1 8 6 2 5 4 8 3 7", output: "49" },
      { input: "1 1", output: "1" },
      { input: "4 3 2 1 4", output: "16" },
      { input: "1 2 1", output: "2" },
    ],
    examples: {
      JAVASCRIPT: {
        input: "height = [1, 8, 6, 2, 5, 4, 8, 3, 7]",
        output: "49",
        explanation: "Lines at index 1 (height 8) and index 8 (height 7) hold min(8,7) * 7 = 49.",
      },
      PYTHON: {
        input: "height = [4, 3, 2, 1, 4]",
        output: "16",
        explanation: "Lines at index 0 and index 4 hold min(4,4) * 4 = 16.",
      },
      JAVA: {
        input: "height = [1, 1]",
        output: "1",
        explanation: "Two adjacent lines of height 1 hold 1 unit of water.",
      },
    },
    codeSnippets: {
      JAVASCRIPT: `const fs = require("fs");

/**
 * @param {number[]} height
 * @return {number}
 */
function maxArea(height) {
  // Write your code here
  return 0;
}

const height = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(maxArea(height));`,
      PYTHON: `import sys

class Solution:
    def maxArea(self, height: list[int]) -> int:
        # Write your code here
        return 0

if __name__ == "__main__":
    height = list(map(int, sys.stdin.read().split()))
    print(Solution().maxArea(height))`,
      JAVA: `import java.util.*;

public class Main {
    public static int maxArea(int[] height) {
        // Write your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parts = sc.nextLine().trim().split("\\\\s+");
        int[] height = new int[parts.length];
        for (int i = 0; i < parts.length; i++) {
            height[i] = Integer.parseInt(parts[i]);
        }
        System.out.println(maxArea(height));
    }
}`,
    },
    referenceSolutions: {
      JAVASCRIPT: `const fs = require("fs");

function maxArea(height) {
  let left = 0;
  let right = height.length - 1;
  let best = 0;
  while (left < right) {
    const area = Math.min(height[left], height[right]) * (right - left);
    if (area > best) best = area;
    if (height[left] < height[right]) left++;
    else right--;
  }
  return best;
}

const height = fs.readFileSync(0, "utf8").trim().split(/\\s+/).map(Number);
console.log(maxArea(height));`,
      PYTHON: `import sys

class Solution:
    def maxArea(self, height: list[int]) -> int:
        left, right = 0, len(height) - 1
        best = 0
        while left < right:
            area = min(height[left], height[right]) * (right - left)
            if area > best:
                best = area
            if height[left] < height[right]:
                left += 1
            else:
                right -= 1
        return best

if __name__ == "__main__":
    height = list(map(int, sys.stdin.read().split()))
    print(Solution().maxArea(height))`,
      JAVA: `import java.util.*;

public class Main {
    public static int maxArea(int[] height) {
        int left = 0, right = height.length - 1, best = 0;
        while (left < right) {
            int area = Math.min(height[left], height[right]) * (right - left);
            if (area > best) best = area;
            if (height[left] < height[right]) left++;
            else right--;
        }
        return best;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] parts = sc.nextLine().trim().split("\\\\s+");
        int[] height = new int[parts.length];
        for (int i = 0; i < parts.length; i++) {
            height[i] = Integer.parseInt(parts[i]);
        }
        System.out.println(maxArea(height));
    }
}`,
    },
  },
];
