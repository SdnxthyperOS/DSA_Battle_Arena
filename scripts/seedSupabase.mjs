import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Helper to load .env file
function loadEnv() {
  const envPath = path.resolve(__dirname, '../.env');
  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf8');
    for (const line of envContent.split('\n')) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const [key, ...values] = trimmed.split('=');
      const val = values.join('=').trim().replace(/^["']|["']$/g, '');
      if (key && !process.env[key.trim()]) {
        process.env[key.trim()] = val;
      }
    }
  }
}

loadEnv();

const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceKey) {
  console.error('\n❌ Missing Supabase Credentials!');
  console.error('Please set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in your .env file or environment.');
  console.error('Example:');
  console.error('  SUPABASE_URL=https://your-project.supabase.co');
  console.error('  SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIs...\n');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceKey, {
  auth: { persistSession: false },
});

const SEED_PLAYERS = [
  {
    "id": "dev",
    "name": "DEV",
    "nickname": "Algorithm Apex",
    "color": "#3B82F6",
    "role": "C++ Speed Demon & Graph Specialist",
    "bio": "Competitive coder focused on Striver A2Z roadmap and rapid LeetCode Hard conquering.",
    "preferred_languages": [
      "C++",
      "Python",
      "TypeScript"
    ]
  },
  {
    "id": "prithi",
    "name": "PRITHI",
    "nickname": "Logic Architect",
    "color": "#EC4899",
    "role": "Dynamic Programming & Recursion Expert",
    "bio": "Systematic learner mastering DP patterns and clean Java implementations.",
    "preferred_languages": [
      "Java",
      "Python"
    ]
  },
  {
    "id": "saggy",
    "name": "SAGGY",
    "nickname": "Code Vanguard",
    "color": "#10B981",
    "role": "Trees, Heaps & Polyglot Warrior",
    "bio": "Balancing breadth with deep medium mastery in Go & C++.",
    "preferred_languages": [
      "Go",
      "C++",
      "JavaScript"
    ]
  },
  {
    "id": "sd",
    "name": "SD",
    "nickname": "Shadow Striker",
    "color": "#8B5CF6",
    "role": "Binary Search & Monotonic Stack Strategist",
    "bio": "Challenging algorithmic problems daily. Ready for season battle.",
    "preferred_languages": [
      "Python",
      "Rust",
      "C++"
    ]
  }
];
const SEED_TOPICS = [
  {
    "id": "step-1",
    "step_number": 1,
    "title": "Learn the Basics",
    "subtitle": "Language Basics, Patterns, Basic Math, STL & Recursion/Hashing",
    "order_index": 1,
    "icon": "Layers"
  },
  {
    "id": "step-2",
    "step_number": 2,
    "title": "Learn Important Sorting Techniques",
    "subtitle": "Selection, Bubble, Insertion, Merge & Quick Sort Mastery",
    "order_index": 2,
    "icon": "ArrowDownUp"
  },
  {
    "id": "step-3",
    "step_number": 3,
    "title": "Solve Problems on Arrays",
    "subtitle": "Easy, Medium & Hard Array Patterns (Kadane, 3Sum, Inversions)",
    "order_index": 3,
    "icon": "LayoutGrid"
  },
  {
    "id": "step-4",
    "step_number": 4,
    "title": "Binary Search",
    "subtitle": "1D, 2D Arrays & Search Space Optimization",
    "order_index": 4,
    "icon": "Search"
  },
  {
    "id": "step-5",
    "step_number": 5,
    "title": "Strings (Basic and Medium)",
    "subtitle": "Anagrams, Palindromes, Isomorphic & String Manipulations",
    "order_index": 5,
    "icon": "Type"
  },
  {
    "id": "step-6",
    "step_number": 6,
    "title": "Learn LinkedList",
    "subtitle": "Single LL, Double LL, Fast/Slow Pointers, LRU/LFU Cache",
    "order_index": 6,
    "icon": "Link"
  },
  {
    "id": "step-7",
    "step_number": 7,
    "title": "Recursion (PatternWise)",
    "subtitle": "Subsequences, Combinations, N-Queens & Backtracking",
    "order_index": 7,
    "icon": "GitFork"
  },
  {
    "id": "step-8",
    "step_number": 8,
    "title": "Bit Manipulation",
    "subtitle": "Bitwise Tricks, Power Sets, Single Numbers & XOR Properties",
    "order_index": 8,
    "icon": "Binary"
  },
  {
    "id": "step-9",
    "step_number": 9,
    "title": "Stack and Queues",
    "subtitle": "Monotonic Stacks, Infix/Postfix, Sliding Window Maximum & Histograms",
    "order_index": 9,
    "icon": "Database"
  },
  {
    "id": "step-10",
    "step_number": 10,
    "title": "Sliding Window & Two Pointer",
    "subtitle": "Fixed & Variable Windows, Substring Problems & At Most K",
    "order_index": 10,
    "icon": "Maximize2"
  },
  {
    "id": "step-11",
    "step_number": 11,
    "title": "Heaps & Priority Queue",
    "subtitle": "Min/Max Heaps, Merging K Lists, Median Streaming & Top K",
    "order_index": 11,
    "icon": "ListFilter"
  },
  {
    "id": "step-12",
    "step_number": 12,
    "title": "Greedy Algorithms",
    "subtitle": "Intervals, Scheduling, Jump Game & Coin Change",
    "order_index": 12,
    "icon": "TrendingUp"
  },
  {
    "id": "step-13",
    "step_number": 13,
    "title": "Binary Trees",
    "subtitle": "Traversals, Views, Path Sums, Morris Traversal & LCA",
    "order_index": 13,
    "icon": "Network"
  },
  {
    "id": "step-14",
    "step_number": 14,
    "title": "Binary Search Trees",
    "subtitle": "BST Properties, Construction, Balancing, Iterator & Two Sum",
    "order_index": 14,
    "icon": "GitBranch"
  },
  {
    "id": "step-15",
    "step_number": 15,
    "title": "Graphs",
    "subtitle": "BFS/DFS, Dijkstra, Topo Sort, Bellman Ford, MST & Disjoint Set",
    "order_index": 15,
    "icon": "Share2"
  },
  {
    "id": "step-16",
    "step_number": 16,
    "title": "Dynamic Programming",
    "subtitle": "1D, 2D Grids, Subsequences, Stocks, LIS & MCM Patterns",
    "order_index": 16,
    "icon": "Cpu"
  },
  {
    "id": "step-17",
    "step_number": 17,
    "title": "Tries",
    "subtitle": "Prefix Trees, Word Search, Distinct Substrings & Bitwise Tries",
    "order_index": 17,
    "icon": "FolderTree"
  },
  {
    "id": "step-18",
    "step_number": 18,
    "title": "Strings (Advanced / Hard)",
    "subtitle": "Rabin Karp, Z-Algorithm, KMP Algorithm & Longest Happy Prefix",
    "order_index": 18,
    "icon": "FileCode"
  }
];
const SEED_PROBLEMS = [
  {
    "id": "prob-1",
    "title": "Input Output",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/c/c-basic-input-output/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Things to Know in C++/Java/Python or any language"
    ]
  },
  {
    "id": "prob-2",
    "title": "Cpp Basics",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/what-are-arrays-strings",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Things to Know in C++/Java/Python or any language"
    ]
  },
  {
    "id": "prob-3",
    "title": "If ElseIf",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/if-else/if-else-statements/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Things to Know in C++/Java/Python or any language"
    ]
  },
  {
    "id": "prob-4",
    "title": "Switch Case",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/switch-case/switch-case-statements/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Things to Know in C++/Java/Python or any language"
    ]
  },
  {
    "id": "prob-5",
    "title": "What are arrays, strings?",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/what-are-arrays-strings",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Things to Know in C++/Java/Python or any language"
    ]
  },
  {
    "id": "prob-6",
    "title": "For loops",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/for-loop/understanding-for-loop/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Things to Know in C++/Java/Python or any language"
    ]
  },
  {
    "id": "prob-7",
    "title": "While loops",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/while-loop/while-loops-in-programming/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Things to Know in C++/Java/Python or any language"
    ]
  },
  {
    "id": "prob-8",
    "title": "Functions (Pass by Reference and Value)",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/functions-pass-by-reference-and-value",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Things to Know in C++/Java/Python or any language"
    ]
  },
  {
    "id": "prob-9",
    "title": "Theory with examples",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/time-complexity/time-and-space-complexity-strivers-a2z-dsa-course/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Things to Know in C++/Java/Python or any language"
    ]
  },
  {
    "id": "prob-10",
    "title": "Easy and Medium",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/strivers-a2z-dsa-course/must-do-pattern-problems-before-starting-dsa/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Build-up Logical Thinking"
    ]
  },
  {
    "id": "prob-11",
    "title": "Hard",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/strivers-a2z-dsa-course/must-do-pattern-problems-before-starting-dsa/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Build-up Logical Thinking"
    ]
  },
  {
    "id": "prob-12",
    "title": "Pattern 1",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/strivers-a2z-dsa-course/must-do-pattern-problems-before-starting-dsa/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Patterns"
    ]
  },
  {
    "id": "prob-13",
    "title": "Pattern 2",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/strivers-a2z-dsa-course/must-do-pattern-problems-before-starting-dsa/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Patterns"
    ]
  },
  {
    "id": "prob-14",
    "title": "Pattern 3",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/strivers-a2z-dsa-course/must-do-pattern-problems-before-starting-dsa/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Patterns"
    ]
  },
  {
    "id": "prob-15",
    "title": "Pattern 4",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/strivers-a2z-dsa-course/must-do-pattern-problems-before-starting-dsa/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Patterns"
    ]
  },
  {
    "id": "prob-16",
    "title": "Pattern 5",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/strivers-a2z-dsa-course/must-do-pattern-problems-before-starting-dsa/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Patterns"
    ]
  },
  {
    "id": "prob-17",
    "title": "Pattern 6",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/strivers-a2z-dsa-course/must-do-pattern-problems-before-starting-dsa/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Patterns"
    ]
  },
  {
    "id": "prob-18",
    "title": "Pattern 7",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/strivers-a2z-dsa-course/must-do-pattern-problems-before-starting-dsa/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Patterns"
    ]
  },
  {
    "id": "prob-19",
    "title": "Pattern 8",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/strivers-a2z-dsa-course/must-do-pattern-problems-before-starting-dsa/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Patterns"
    ]
  },
  {
    "id": "prob-20",
    "title": "Pattern 9",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/strivers-a2z-dsa-course/must-do-pattern-problems-before-starting-dsa/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Patterns"
    ]
  },
  {
    "id": "prob-21",
    "title": "Pattern 10",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/strivers-a2z-dsa-course/must-do-pattern-problems-before-starting-dsa/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Patterns"
    ]
  },
  {
    "id": "prob-22",
    "title": "Pattern 11",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/strivers-a2z-dsa-course/must-do-pattern-problems-before-starting-dsa/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Patterns"
    ]
  },
  {
    "id": "prob-23",
    "title": "Pattern 12",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/strivers-a2z-dsa-course/must-do-pattern-problems-before-starting-dsa/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Patterns"
    ]
  },
  {
    "id": "prob-24",
    "title": "Pattern 13",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/strivers-a2z-dsa-course/must-do-pattern-problems-before-starting-dsa/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Patterns"
    ]
  },
  {
    "id": "prob-25",
    "title": "Pattern 14",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/strivers-a2z-dsa-course/must-do-pattern-problems-before-starting-dsa/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Patterns"
    ]
  },
  {
    "id": "prob-26",
    "title": "Pattern 15",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/strivers-a2z-dsa-course/must-do-pattern-problems-before-starting-dsa/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Patterns"
    ]
  },
  {
    "id": "prob-27",
    "title": "Pattern 16",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/strivers-a2z-dsa-course/must-do-pattern-problems-before-starting-dsa/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Patterns"
    ]
  },
  {
    "id": "prob-28",
    "title": "Pattern 17",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/strivers-a2z-dsa-course/must-do-pattern-problems-before-starting-dsa/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Patterns"
    ]
  },
  {
    "id": "prob-29",
    "title": "Pattern 18",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/strivers-a2z-dsa-course/must-do-pattern-problems-before-starting-dsa/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Patterns"
    ]
  },
  {
    "id": "prob-30",
    "title": "Pattern 19",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/strivers-a2z-dsa-course/must-do-pattern-problems-before-starting-dsa/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Patterns"
    ]
  },
  {
    "id": "prob-31",
    "title": "Pattern 20",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/strivers-a2z-dsa-course/must-do-pattern-problems-before-starting-dsa/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Patterns"
    ]
  },
  {
    "id": "prob-32",
    "title": "Pattern 21",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/strivers-a2z-dsa-course/must-do-pattern-problems-before-starting-dsa/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Patterns"
    ]
  },
  {
    "id": "prob-33",
    "title": "Pattern 22",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/strivers-a2z-dsa-course/must-do-pattern-problems-before-starting-dsa/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Patterns"
    ]
  },
  {
    "id": "prob-34",
    "title": "STL",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/c/c-stl-tutorial-most-frequent-used-stl-containers/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Learn STL/Java-Collections or similar thing in your             language"
    ]
  },
  {
    "id": "prob-35",
    "title": "Java Collections",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/java-collections",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Learn STL/Java-Collections or similar thing in your             language"
    ]
  },
  {
    "id": "prob-36",
    "title": "Count all Digits of a Number",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/count-digits-in-a-number/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Know Basic Maths"
    ]
  },
  {
    "id": "prob-37",
    "title": "Reverse a number",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/reverse-integer/",
    "striver_url": "https://takeuforward.org/maths/reverse-digits-of-a-number",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Know Basic Maths"
    ]
  },
  {
    "id": "prob-38",
    "title": "Palindrome Number",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/palindrome-number/",
    "striver_url": "https://takeuforward.org/data-structure/check-if-a-number-is-palindrome-or-not/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Know Basic Maths"
    ]
  },
  {
    "id": "prob-39",
    "title": "GCD of Two Numbers",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/find-gcd-of-two-numbers/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Know Basic Maths"
    ]
  },
  {
    "id": "prob-40",
    "title": "Check if the Number is Armstrong",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/armstrong-number/",
    "striver_url": "https://takeuforward.org/maths/check-if-a-number-is-armstrong-number-or-not/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Know Basic Maths"
    ]
  },
  {
    "id": "prob-41",
    "title": "Print all Divisors",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/print-all-divisors-of-a-given-number/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Know Basic Maths"
    ]
  },
  {
    "id": "prob-42",
    "title": "Check for Prime Number",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/check-if-a-number-is-prime-or-not/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Know Basic Maths"
    ]
  },
  {
    "id": "prob-43",
    "title": "Understand recursion by print something N times",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/recursion/introduction-to-recursion-understand-recursion-by-printing-something-n-times/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Learn Basic Recursion"
    ]
  },
  {
    "id": "prob-44",
    "title": "Print name N times using recursion",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/recursion/print-name-n-times-using-recursion/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Learn Basic Recursion"
    ]
  },
  {
    "id": "prob-45",
    "title": "Print 1 to N using Recursion",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/recursion/print-1-to-n-using-recursion/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Learn Basic Recursion"
    ]
  },
  {
    "id": "prob-46",
    "title": "Print N to 1 using Recursion",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/recursion/print-n-to-1-using-recursion/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Learn Basic Recursion"
    ]
  },
  {
    "id": "prob-47",
    "title": "Sum of First N Numbers",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/sum-of-first-n-natural-numbers/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Learn Basic Recursion"
    ]
  },
  {
    "id": "prob-48",
    "title": "Factorial of a given number",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/factorial-of-a-number-iterative-and-recursive",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Learn Basic Recursion"
    ]
  },
  {
    "id": "prob-49",
    "title": "Reverse an array",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/reverse-a-given-array/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Learn Basic Recursion"
    ]
  },
  {
    "id": "prob-50",
    "title": "Check if String is Palindrome or Not",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/valid-palindrome/",
    "striver_url": "https://takeuforward.org/data-structure/check-if-the-given-string-is-palindrome-or-not/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Learn Basic Recursion"
    ]
  },
  {
    "id": "prob-51",
    "title": "Fibonacci Number",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/fibonacci-number/",
    "striver_url": "https://takeuforward.org/arrays/print-fibonacci-series-up-to-nth-term/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Learn Basic Recursion"
    ]
  },
  {
    "id": "prob-52",
    "title": "Basic Hashing",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/hashing/hashing-maps-time-complexity-collisions-division-rule-of-hashing-strivers-a2z-dsa-course/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Learn Basic Hashing"
    ]
  },
  {
    "id": "prob-53",
    "title": "Counting Frequencies of Array Elements",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/count-frequency-of-each-element-in-the-array/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Learn Basic Hashing"
    ]
  },
  {
    "id": "prob-54",
    "title": "Highest Occurring Element in an Array",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/frequency-of-the-most-frequent-element/",
    "striver_url": "https://takeuforward.org/arrays/find-the-highest-lowest-frequency-element/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Learn Basic Hashing"
    ]
  },
  {
    "id": "prob-55",
    "title": "Selection Sort",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/sorting/selection-sort-algorithm/",
    "striver_topic_id": "step-2",
    "tags": [
      "Learn Important Sorting Techniques",
      "Sorting-I"
    ]
  },
  {
    "id": "prob-56",
    "title": "Bubble Sort",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/bubble-sort-algorithm/",
    "striver_topic_id": "step-2",
    "tags": [
      "Learn Important Sorting Techniques",
      "Sorting-I"
    ]
  },
  {
    "id": "prob-57",
    "title": "Insertion Sorting",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/insertion-sort-algorithm/",
    "striver_topic_id": "step-2",
    "tags": [
      "Learn Important Sorting Techniques",
      "Sorting-I"
    ]
  },
  {
    "id": "prob-58",
    "title": "Merge Sorting",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/merge-sort-algorithm/",
    "striver_topic_id": "step-2",
    "tags": [
      "Learn Important Sorting Techniques",
      "Sorting-II"
    ]
  },
  {
    "id": "prob-59",
    "title": "Recursive Bubble Sort",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/arrays/recursive-bubble-sort-algorithm/",
    "striver_topic_id": "step-2",
    "tags": [
      "Learn Important Sorting Techniques",
      "Sorting-II"
    ]
  },
  {
    "id": "prob-60",
    "title": "Recursive Insertion Sort",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/arrays/recursive-insertion-sort-algorithm/",
    "striver_topic_id": "step-2",
    "tags": [
      "Learn Important Sorting Techniques",
      "Sorting-II"
    ]
  },
  {
    "id": "prob-61",
    "title": "Quick Sorting",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/quick-sort-algorithm/",
    "striver_topic_id": "step-2",
    "tags": [
      "Learn Important Sorting Techniques",
      "Sorting-II"
    ]
  },
  {
    "id": "prob-62",
    "title": "Largest Element",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/find-the-largest-element-in-an-array/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Easy"
    ]
  },
  {
    "id": "prob-63",
    "title": "Second Largest Element",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/find-second-smallest-and-second-largest-element-in-an-array/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Easy"
    ]
  },
  {
    "id": "prob-64",
    "title": "Check if the Array is Sorted II",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/check-if-array-is-sorted-and-rotated/#:~:text=Input%3A%20nums%20%3D%20%5B2%2C,no%20rotation)%20to%20make%20nums.",
    "striver_url": "https://takeuforward.org/data-structure/check-if-an-array-is-sorted/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Easy"
    ]
  },
  {
    "id": "prob-65",
    "title": "Remove duplicates from Sorted array",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/remove-duplicates-from-sorted-array/#:~:text=Input%3A%20nums%20%3D%20%5B0%2C,%2C%203%2C%20and%204%20respectively.",
    "striver_url": "https://takeuforward.org/data-structure/remove-duplicates-in-place-from-sorted-array/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Easy"
    ]
  },
  {
    "id": "prob-66",
    "title": "Left Rotate Array by One",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/rotate-array/",
    "striver_url": "https://takeuforward.org/data-structure/left-rotate-the-array-by-one/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Easy"
    ]
  },
  {
    "id": "prob-67",
    "title": "Left Rotate Array by K Places",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/rotate-array/",
    "striver_url": "https://takeuforward.org/data-structure/rotate-array-by-k-elements/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Easy"
    ]
  },
  {
    "id": "prob-68",
    "title": "Move Zeros to End",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/move-zeroes/",
    "striver_url": "https://takeuforward.org/data-structure/move-all-zeros-to-the-end-of-the-array/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Easy"
    ]
  },
  {
    "id": "prob-69",
    "title": "Linear Search",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/linear-search-in-c/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Easy"
    ]
  },
  {
    "id": "prob-70",
    "title": "Union of two sorted arrays",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/union-of-two-sorted-arrays/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Easy"
    ]
  },
  {
    "id": "prob-71",
    "title": "Find missing number",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://www.geeksforgeeks.org/find-the-missing-number/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Easy"
    ]
  },
  {
    "id": "prob-72",
    "title": "Maximum Consecutive Ones",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/max-consecutive-ones/",
    "striver_url": "https://takeuforward.org/data-structure/count-maximum-consecutive-ones-in-the-array/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Easy"
    ]
  },
  {
    "id": "prob-73",
    "title": "Find the number that appears once, and other numbers twice.",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/single-number/",
    "striver_url": "https://takeuforward.org/arrays/find-the-number-that-appears-once-and-the-other-numbers-twice/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Easy"
    ]
  },
  {
    "id": "prob-74",
    "title": "Longest subarray with given sum K(positives)",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/longest-subarray-with-given-sum-k/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Easy"
    ]
  },
  {
    "id": "prob-75",
    "title": "Longest subarray with sum K",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/length-of-the-longest-subarray-with-zero-sum/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Easy"
    ]
  },
  {
    "id": "prob-76",
    "title": "Two Sum",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/two-sum/",
    "striver_url": "https://takeuforward.org/data-structure/two-sum-check-if-a-pair-with-given-sum-exists-in-array/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Medium"
    ]
  },
  {
    "id": "prob-77",
    "title": "Sort an array of 0's 1's and 2's",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/sort-colors/",
    "striver_url": "https://takeuforward.org/data-structure/sort-an-array-of-0s-1s-and-2s/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Medium"
    ]
  },
  {
    "id": "prob-78",
    "title": "Majority Element-I",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/majority-element/",
    "striver_url": "https://takeuforward.org/data-structure/find-the-majority-element-that-occurs-more-than-n-2-times/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Medium"
    ]
  },
  {
    "id": "prob-79",
    "title": "Kadane's Algorithm",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/maximum-subarray/",
    "striver_url": "https://takeuforward.org/data-structure/kadanes-algorithm-maximum-subarray-sum-in-an-array/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Medium"
    ]
  },
  {
    "id": "prob-80",
    "title": "Print subarray with maximum subarray sum (extended version of above problem)",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/kadanes-algorithm-maximum-subarray-sum-in-an-array/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Medium"
    ]
  },
  {
    "id": "prob-81",
    "title": "Stock Buy and Sell",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
    "striver_url": "https://takeuforward.org/data-structure/stock-buy-and-sell/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Medium"
    ]
  },
  {
    "id": "prob-82",
    "title": "Rearrange array elements by sign",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/rearrange-array-elements-by-sign/",
    "striver_url": "https://takeuforward.org/arrays/rearrange-array-elements-by-sign/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Medium"
    ]
  },
  {
    "id": "prob-83",
    "title": "Next Permutation",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/next-permutation/",
    "striver_url": "https://takeuforward.org/data-structure/next_permutation-find-next-lexicographically-greater-permutation/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Medium"
    ]
  },
  {
    "id": "prob-84",
    "title": "Leaders in an Array",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/leaders-in-an-array/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Medium"
    ]
  },
  {
    "id": "prob-85",
    "title": "Longest Consecutive Sequence in an Array",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/longest-consecutive-sequence/solution/",
    "striver_url": "https://takeuforward.org/data-structure/longest-consecutive-sequence-in-an-array/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Medium"
    ]
  },
  {
    "id": "prob-86",
    "title": "Set Matrix Zeroes",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/set-matrix-zeroes/",
    "striver_url": "https://takeuforward.org/data-structure/set-matrix-zero/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Medium"
    ]
  },
  {
    "id": "prob-87",
    "title": "Rotate matrix by 90 degrees",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/rotate-image/",
    "striver_url": "https://takeuforward.org/data-structure/rotate-image-by-90-degree/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Medium"
    ]
  },
  {
    "id": "prob-88",
    "title": "Print the matrix in spiral manner",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/spiral-matrix/",
    "striver_url": "https://takeuforward.org/data-structure/spiral-traversal-of-matrix/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Medium"
    ]
  },
  {
    "id": "prob-89",
    "title": "Count subarrays with given sum",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/subarray-sum-equals-k/",
    "striver_url": "https://takeuforward.org/arrays/count-subarray-sum-equals-k/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Medium"
    ]
  },
  {
    "id": "prob-90",
    "title": "Pascal's Triangle I",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/pascals-triangle/",
    "striver_url": "https://takeuforward.org/data-structure/program-to-generate-pascals-triangle",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Hard"
    ]
  },
  {
    "id": "prob-91",
    "title": "Majority Element-II",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/majority-element-ii/",
    "striver_url": "https://takeuforward.org/data-structure/majority-elementsn-3-times-find-the-elements-that-appears-more-than-n-3-times-in-the-array/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Hard"
    ]
  },
  {
    "id": "prob-92",
    "title": "3 Sum",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/3sum/",
    "striver_url": "https://takeuforward.org/data-structure/3-sum-find-triplets-that-add-up-to-a-zero/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Hard"
    ]
  },
  {
    "id": "prob-93",
    "title": "4 Sum",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/4sum/",
    "striver_url": "https://takeuforward.org/data-structure/4-sum-find-quads-that-add-up-to-a-target-value/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Hard"
    ]
  },
  {
    "id": "prob-94",
    "title": "Largest Subarray with Sum 0",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/length-of-the-longest-subarray-with-zero-sum/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Hard"
    ]
  },
  {
    "id": "prob-95",
    "title": "Count subarrays with given xor K",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/count-the-number-of-subarrays-with-given-xor-k/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Hard"
    ]
  },
  {
    "id": "prob-96",
    "title": "Merge Overlapping Subintervals",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/merge-intervals/",
    "striver_url": "https://takeuforward.org/data-structure/merge-overlapping-sub-intervals/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Hard"
    ]
  },
  {
    "id": "prob-97",
    "title": "Merge two sorted arrays without extra space",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/merge-sorted-array/",
    "striver_url": "https://takeuforward.org/data-structure/merge-two-sorted-arrays-without-extra-space/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Hard"
    ]
  },
  {
    "id": "prob-98",
    "title": "Find the repeating and missing number",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/find-the-repeating-and-missing-numbers/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Hard"
    ]
  },
  {
    "id": "prob-99",
    "title": "Count Inversions",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/count-inversions-in-an-array",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Hard"
    ]
  },
  {
    "id": "prob-100",
    "title": "Reverse Pairs",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/reverse-pairs/",
    "striver_url": "https://takeuforward.org/data-structure/count-reverse-pairs/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Hard"
    ]
  },
  {
    "id": "prob-101",
    "title": "Maximum Product Subarray in an Array",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/maximum-product-subarray/",
    "striver_url": "https://takeuforward.org/data-structure/maximum-product-subarray-in-an-array/",
    "striver_topic_id": "step-3",
    "tags": [
      "Solve Problems on Arrays",
      "Hard"
    ]
  },
  {
    "id": "prob-102",
    "title": "Search X in sorted array",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/binary-search/",
    "striver_url": "https://takeuforward.org/data-structure/binary-search-explained/",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "BS on 1D Arrays"
    ]
  },
  {
    "id": "prob-103",
    "title": "Lower Bound",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/arrays/implement-lower-bound-bs-2/",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "BS on 1D Arrays"
    ]
  },
  {
    "id": "prob-104",
    "title": "Upper Bound",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/arrays/implement-upper-bound/",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "BS on 1D Arrays"
    ]
  },
  {
    "id": "prob-105",
    "title": "Search insert position",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/search-insert-position/#:~:text=Search%20Insert%20Position%20%2D%20LeetCode\\u0026text=Given%20a%20sorted%20array%20of,(log%20n)%20runtime%20complexity.",
    "striver_url": "https://takeuforward.org/arrays/search-insert-position/",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "BS on 1D Arrays"
    ]
  },
  {
    "id": "prob-106",
    "title": "Floor and Ceil in Sorted Array",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/arrays/floor-and-ceil-in-sorted-array/",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "BS on 1D Arrays"
    ]
  },
  {
    "id": "prob-107",
    "title": "First and last occurrence",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/",
    "striver_url": "https://takeuforward.org/data-structure/last-occurrence-in-a-sorted-array/",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "BS on 1D Arrays"
    ]
  },
  {
    "id": "prob-108",
    "title": "Count Occurrences in a Sorted Array",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/count-occurrences-in-sorted-array/",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "BS on 1D Arrays"
    ]
  },
  {
    "id": "prob-109",
    "title": "Search in rotated sorted array-I",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/search-in-rotated-sorted-array/",
    "striver_url": "https://takeuforward.org/data-structure/search-element-in-a-rotated-sorted-array/",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "BS on 1D Arrays"
    ]
  },
  {
    "id": "prob-110",
    "title": "Search in rotated sorted array-II",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/search-in-rotated-sorted-array-ii/",
    "striver_url": "https://takeuforward.org/arrays/search-element-in-rotated-sorted-array-ii",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "BS on 1D Arrays"
    ]
  },
  {
    "id": "prob-111",
    "title": "Find minimum in Rotated Sorted Array",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/",
    "striver_url": "https://takeuforward.org/data-structure/minimum-in-rotated-sorted-array/",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "BS on 1D Arrays"
    ]
  },
  {
    "id": "prob-112",
    "title": "Find out how many times the array is rotated",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/arrays/find-out-how-many-times-the-array-has-been-rotated/",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "BS on 1D Arrays"
    ]
  },
  {
    "id": "prob-113",
    "title": "Single element in a Sorted Array",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/single-element-in-a-sorted-array/",
    "striver_url": "https://takeuforward.org/data-structure/search-single-element-in-a-sorted-array/",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "BS on 1D Arrays"
    ]
  },
  {
    "id": "prob-114",
    "title": "Find peak element",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/find-peak-element/#:~:text=Find%20Peak%20Element%20%2D%20LeetCode\\u0026text=A%20peak%20element%20is%20an,to%20any%20of%20the%20peaks.",
    "striver_url": "https://takeuforward.org/data-structure/peak-element-in-array/",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "BS on 1D Arrays"
    ]
  },
  {
    "id": "prob-115",
    "title": "Find square root of a number",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/binary-search/finding-sqrt-of-a-number-using-binary-search/",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "BS on Answers"
    ]
  },
  {
    "id": "prob-116",
    "title": "Find Nth root of a number",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/nth-root-of-a-number-using-binary-search/",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "BS on Answers"
    ]
  },
  {
    "id": "prob-117",
    "title": "Koko eating bananas",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/koko-eating-bananas/",
    "striver_url": "https://takeuforward.org/binary-search/koko-eating-bananas/",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "BS on Answers"
    ]
  },
  {
    "id": "prob-118",
    "title": "Minimum days to make M bouquets",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/",
    "striver_url": "https://takeuforward.org/arrays/minimum-days-to-make-m-bouquets/",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "BS on Answers"
    ]
  },
  {
    "id": "prob-119",
    "title": "Find the smallest divisor",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/",
    "striver_url": "https://takeuforward.org/arrays/find-the-smallest-divisor-given-a-threshold/",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "BS on Answers"
    ]
  },
  {
    "id": "prob-120",
    "title": "Capacity to Ship Packages Within D Days",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/",
    "striver_url": "https://takeuforward.org/arrays/capacity-to-ship-packages-within-d-days/",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "BS on Answers"
    ]
  },
  {
    "id": "prob-121",
    "title": "Kth Missing Positive Number",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/kth-missing-positive-number/#:~:text=Given%20an%20array%20arr%20of,13%2C...%5D.",
    "striver_url": "https://takeuforward.org/arrays/kth-missing-positive-number/",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "BS on Answers"
    ]
  },
  {
    "id": "prob-122",
    "title": "Aggressive Cows",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/aggressive-cows-detailed-solution/",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "BS on Answers"
    ]
  },
  {
    "id": "prob-123",
    "title": "Book Allocation Problem",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/allocate-minimum-number-of-pages/",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "BS on Answers"
    ]
  },
  {
    "id": "prob-124",
    "title": "Split array - largest sum",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/split-array-largest-sum/",
    "striver_url": "https://takeuforward.org/arrays/split-array-largest-sum/",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "BS on Answers"
    ]
  },
  {
    "id": "prob-125",
    "title": "Painter's Partition",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/arrays/painters-partition-problem/",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "BS on Answers"
    ]
  },
  {
    "id": "prob-126",
    "title": "Minimize Max Distance to Gas Station",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/minimize-max-distance-to-gas-station/",
    "striver_url": "https://takeuforward.org/arrays/minimise-maximum-distance-between-gas-stations/",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "BS on Answers"
    ]
  },
  {
    "id": "prob-127",
    "title": "Median of 2 sorted arrays",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/median-of-two-sorted-arrays/",
    "striver_url": null,
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "BS on Answers"
    ]
  },
  {
    "id": "prob-128",
    "title": "Kth element of 2 sorted arrays",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/k-th-element-of-two-sorted-arrays/",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "BS on Answers"
    ]
  },
  {
    "id": "prob-129",
    "title": "Find row with maximum 1's",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/arrays/find-the-row-with-maximum-number-of-1s/",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "BS on 2D Arrays"
    ]
  },
  {
    "id": "prob-130",
    "title": "Search in a 2D matrix",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/search-a-2d-matrix/",
    "striver_url": "https://takeuforward.org/data-structure/search-in-a-sorted-2d-matrix/",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "BS on 2D Arrays"
    ]
  },
  {
    "id": "prob-131",
    "title": "Search in 2D matrix - II",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/search-a-2d-matrix-ii/",
    "striver_url": "https://takeuforward.org/arrays/search-in-a-row-and-column-wise-sorted-matrix/",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "BS on 2D Arrays"
    ]
  },
  {
    "id": "prob-132",
    "title": "Find Peak Element - II",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/find-a-peak-element-ii/",
    "striver_url": "https://takeuforward.org/data-structure/find-peak-element-2d-matrix",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "BS on 2D Arrays"
    ]
  },
  {
    "id": "prob-133",
    "title": "Matrix Median",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/median-of-row-wise-sorted-matrix/",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "BS on 2D Arrays"
    ]
  },
  {
    "id": "prob-134",
    "title": "Remove Outermost Parentheses",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/remove-outermost-parentheses/",
    "striver_url": "https://takeuforward.org/data-structure/remove-outermost-parentheses",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Basic and Easy String Problems"
    ]
  },
  {
    "id": "prob-135",
    "title": "Reverse words in a given string / Palindrome Check",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/reverse-words-in-a-string/",
    "striver_url": "https://takeuforward.org/data-structure/reverse-words-in-a-string/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Basic and Easy String Problems"
    ]
  },
  {
    "id": "prob-136",
    "title": "Largest Odd Number in a String",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/largest-odd-number-in-string/",
    "striver_url": "https://takeuforward.org/data-structure/largest-odd-number-in-a-string",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Basic and Easy String Problems"
    ]
  },
  {
    "id": "prob-137",
    "title": "Longest Common Prefix",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/longest-common-prefix/",
    "striver_url": "https://takeuforward.org/data-structure/longest-common-prefix",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Basic and Easy String Problems"
    ]
  },
  {
    "id": "prob-138",
    "title": "Isomorphic String",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/isomorphic-strings/",
    "striver_url": "https://takeuforward.org/data-structure/isomorphic-string",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Basic and Easy String Problems"
    ]
  },
  {
    "id": "prob-139",
    "title": "Rotate String",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/rotate-string/",
    "striver_url": "https://takeuforward.org/data-structure/check-if-one-string-is-rotation-of-another",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Basic and Easy String Problems"
    ]
  },
  {
    "id": "prob-140",
    "title": "Check if two strings are anagram of each other",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/valid-anagram/#:~:text=Given%20two%20strings%20s%20and,the%20original%20letters%20exactly%20once.\\u0026text=Constraints%3A,.length%20%3C%3D%205%20*%2010",
    "striver_url": "https://takeuforward.org/data-structure/check-if-two-strings-are-anagrams-of-each-other/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Basic and Easy String Problems"
    ]
  },
  {
    "id": "prob-141",
    "title": "Sort Characters by Frequency",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/sort-characters-by-frequency/",
    "striver_url": "https://takeuforward.org/data-structure/sort-characters-by-frequency",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Medium String Problems"
    ]
  },
  {
    "id": "prob-142",
    "title": "Maximum Nesting Depth of the Parentheses",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/maximum-nesting-depth-of-the-parentheses/",
    "striver_url": "https://takeuforward.org/data-structure/maximum-nesting-depth-of-parenthesis",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Medium String Problems"
    ]
  },
  {
    "id": "prob-143",
    "title": "Roman to Integer",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/roman-to-integer/",
    "striver_url": "https://takeuforward.org/data-structure/roman-numerals-to-integer",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Medium String Problems"
    ]
  },
  {
    "id": "prob-144",
    "title": "String to Integer (atoi)",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/string-to-integer-atoi/",
    "striver_url": "https://takeuforward.org/data-structure/recursive-implementation-of-atoi",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Medium String Problems"
    ]
  },
  {
    "id": "prob-145",
    "title": "Count Number of Substrings",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/count-number-of-substrings",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Medium String Problems"
    ]
  },
  {
    "id": "prob-146",
    "title": "Longest Palindromic Substring",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/longest-palindromic-substring/",
    "striver_url": null,
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Medium String Problems"
    ]
  },
  {
    "id": "prob-147",
    "title": "Sum of Beauty of All Substrings",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/sum-of-beauty-of-all-substrings/",
    "striver_url": "https://takeuforward.org/data-structure/sum-of-beauty-of-all-substring",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Medium String Problems"
    ]
  },
  {
    "id": "prob-148",
    "title": "Reverse every word in a string",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/reverse-words-in-a-string/",
    "striver_url": "https://takeuforward.org/data-structure/reverse-words-in-a-string/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Medium String Problems"
    ]
  },
  {
    "id": "prob-149",
    "title": "Introduction to Singly LinkedList",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/linked-list/linked-list-introduction",
    "striver_topic_id": "step-6",
    "tags": [
      "Learn LinkedList",
      "Learn 1D LinkedList"
    ]
  },
  {
    "id": "prob-150",
    "title": "Insertion at the head of Linked List",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/linked-list/insert-at-the-head-of-a-linked-list",
    "striver_topic_id": "step-6",
    "tags": [
      "Learn LinkedList",
      "Learn 1D LinkedList"
    ]
  },
  {
    "id": "prob-151",
    "title": "Deletion of the head of LL",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/delete-node-in-a-linked-list/",
    "striver_url": "https://takeuforward.org/data-structure/delete-last-node-of-linked-list/",
    "striver_topic_id": "step-6",
    "tags": [
      "Learn LinkedList",
      "Learn 1D LinkedList"
    ]
  },
  {
    "id": "prob-152",
    "title": "Find the length of the Linked List",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/linked-list/find-the-length-of-a-linked-list",
    "striver_topic_id": "step-6",
    "tags": [
      "Learn LinkedList",
      "Learn 1D LinkedList"
    ]
  },
  {
    "id": "prob-153",
    "title": "Search in Linked List",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/linked-list/search-an-element-in-a-linked-list",
    "striver_topic_id": "step-6",
    "tags": [
      "Learn LinkedList",
      "Learn 1D LinkedList"
    ]
  },
  {
    "id": "prob-154",
    "title": "Introduction to Doubly LL",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/linked-list/introduction-to-doubly-linked-list",
    "striver_topic_id": "step-6",
    "tags": [
      "Learn LinkedList",
      "Learn Doubly LinkedList"
    ]
  },
  {
    "id": "prob-155",
    "title": "Insert node before head in Doubly Linked List",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/insert-at-end-of-doubly-linked-list/",
    "striver_topic_id": "step-6",
    "tags": [
      "Learn LinkedList",
      "Learn Doubly LinkedList"
    ]
  },
  {
    "id": "prob-156",
    "title": "Delete head of Doubly Linked List",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/delete-last-node-of-a-doubly-linked-list/",
    "striver_topic_id": "step-6",
    "tags": [
      "Learn LinkedList",
      "Learn Doubly LinkedList"
    ]
  },
  {
    "id": "prob-157",
    "title": "Reverse a Doubly Linked List",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/reverse-a-doubly-linked-list/",
    "striver_topic_id": "step-6",
    "tags": [
      "Learn LinkedList",
      "Learn Doubly LinkedList"
    ]
  },
  {
    "id": "prob-158",
    "title": "Middle of a LinkedList [TortoiseHare Method]",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/middle-of-the-linked-list/",
    "striver_url": "https://takeuforward.org/data-structure/find-middle-element-in-a-linked-list/",
    "striver_topic_id": "step-6",
    "tags": [
      "Learn LinkedList",
      "Medium Problems of LL"
    ]
  },
  {
    "id": "prob-159",
    "title": "Reverse a LinkedList [Iterative]",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/reverse-linked-list/",
    "striver_url": "https://takeuforward.org/data-structure/reverse-a-linked-list/",
    "striver_topic_id": "step-6",
    "tags": [
      "Learn LinkedList",
      "Medium Problems of LL"
    ]
  },
  {
    "id": "prob-160",
    "title": "Reverse a LL",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/reverse-linked-list/",
    "striver_url": "https://takeuforward.org/data-structure/reverse-a-linked-list/",
    "striver_topic_id": "step-6",
    "tags": [
      "Learn LinkedList",
      "Medium Problems of LL"
    ]
  },
  {
    "id": "prob-161",
    "title": "Detect a loop in LL",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/linked-list-cycle/",
    "striver_url": "https://takeuforward.org/data-structure/detect-a-cycle-in-a-linked-list/",
    "striver_topic_id": "step-6",
    "tags": [
      "Learn LinkedList",
      "Medium Problems of LL"
    ]
  },
  {
    "id": "prob-162",
    "title": "Find the starting point in LL",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/linked-list-cycle-ii/",
    "striver_url": "https://takeuforward.org/data-structure/starting-point-of-loop-in-a-linked-list/",
    "striver_topic_id": "step-6",
    "tags": [
      "Learn LinkedList",
      "Medium Problems of LL"
    ]
  },
  {
    "id": "prob-163",
    "title": "Length of loop in LL",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/linked-list/length-of-loop-in-linked-list",
    "striver_topic_id": "step-6",
    "tags": [
      "Learn LinkedList",
      "Medium Problems of LL"
    ]
  },
  {
    "id": "prob-164",
    "title": "Check if LL is palindrome or not",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/palindrome-linked-list/",
    "striver_url": "https://takeuforward.org/data-structure/check-if-given-linked-list-is-plaindrome/",
    "striver_topic_id": "step-6",
    "tags": [
      "Learn LinkedList",
      "Medium Problems of LL"
    ]
  },
  {
    "id": "prob-165",
    "title": "Segregate odd and even nodes in Linked List",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/odd-even-linked-list/",
    "striver_url": "https://takeuforward.org/data-structure/segregate-even-and-odd-nodes-in-linkedlist",
    "striver_topic_id": "step-6",
    "tags": [
      "Learn LinkedList",
      "Medium Problems of LL"
    ]
  },
  {
    "id": "prob-166",
    "title": "Remove Nth node from the back of the LL",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/remove-nth-node-from-end-of-list/",
    "striver_url": "https://takeuforward.org/data-structure/remove-n-th-node-from-the-end-of-a-linked-list/",
    "striver_topic_id": "step-6",
    "tags": [
      "Learn LinkedList",
      "Medium Problems of LL"
    ]
  },
  {
    "id": "prob-167",
    "title": "Delete the middle node in LL",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/#:~:text=You%20are%20given%20the%20head,than%20or%20equal%20to%20x%20.",
    "striver_url": "https://takeuforward.org/linked-list/delete-the-middle-node-of-the-linked-list",
    "striver_topic_id": "step-6",
    "tags": [
      "Learn LinkedList",
      "Medium Problems of LL"
    ]
  },
  {
    "id": "prob-168",
    "title": "Sort LL",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/sort-list/",
    "striver_url": "https://takeuforward.org/linked-list/sort-a-linked-list",
    "striver_topic_id": "step-6",
    "tags": [
      "Learn LinkedList",
      "Medium Problems of LL"
    ]
  },
  {
    "id": "prob-169",
    "title": "Sort a Linked List of 0's 1's and 2's",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/sort-a-linked-list-of-0s-1s-and-2s-by-changing-links",
    "striver_topic_id": "step-6",
    "tags": [
      "Learn LinkedList",
      "Medium Problems of LL"
    ]
  },
  {
    "id": "prob-170",
    "title": "Find the intersection point of Y LL",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/intersection-of-two-linked-lists/",
    "striver_url": "https://takeuforward.org/data-structure/find-intersection-of-two-linked-lists/",
    "striver_topic_id": "step-6",
    "tags": [
      "Learn LinkedList",
      "Medium Problems of LL"
    ]
  },
  {
    "id": "prob-171",
    "title": "Add one to a number represented by LL",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/add-1-to-a-number-represented-by-ll",
    "striver_topic_id": "step-6",
    "tags": [
      "Learn LinkedList",
      "Medium Problems of LL"
    ]
  },
  {
    "id": "prob-172",
    "title": "Add two numbers in Linked List",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/add-two-numbers/",
    "striver_url": "https://takeuforward.org/data-structure/add-two-numbers-represented-as-linked-lists/",
    "striver_topic_id": "step-6",
    "tags": [
      "Learn LinkedList",
      "Medium Problems of LL"
    ]
  },
  {
    "id": "prob-173",
    "title": "Delete all occurrences of a key in DLL",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/delete-all-occurrences-of-a-key-in-dll",
    "striver_topic_id": "step-6",
    "tags": [
      "Learn LinkedList",
      "Medium Problems of DLL"
    ]
  },
  {
    "id": "prob-174",
    "title": "Find Pairs with Given Sum in Doubly Linked List",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/find-pairs-with-given-sum-in-doubly-linked-list",
    "striver_topic_id": "step-6",
    "tags": [
      "Learn LinkedList",
      "Medium Problems of DLL"
    ]
  },
  {
    "id": "prob-175",
    "title": "Remove duplicates from sorted DLL",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/remove-duplicates-from-sorted-dll",
    "striver_topic_id": "step-6",
    "tags": [
      "Learn LinkedList",
      "Medium Problems of DLL"
    ]
  },
  {
    "id": "prob-176",
    "title": "Reverse LL in group of given size K",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/reverse-nodes-in-k-group/",
    "striver_url": "https://takeuforward.org/data-structure/reverse-linked-list-in-groups-of-size-k/",
    "striver_topic_id": "step-6",
    "tags": [
      "Learn LinkedList",
      "Hard Problems of LL"
    ]
  },
  {
    "id": "prob-177",
    "title": "Rotate a LL",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/rotate-list/description/",
    "striver_url": "https://takeuforward.org/data-structure/rotate-a-linked-list/",
    "striver_topic_id": "step-6",
    "tags": [
      "Learn LinkedList",
      "Hard Problems of LL"
    ]
  },
  {
    "id": "prob-178",
    "title": "Flattening of LL",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/flattening-a-linked-list/",
    "striver_topic_id": "step-6",
    "tags": [
      "Learn LinkedList",
      "Hard Problems of LL"
    ]
  },
  {
    "id": "prob-179",
    "title": "Clone a LL with random and next pointer",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/copy-list-with-random-pointer/",
    "striver_url": "https://takeuforward.org/data-structure/clone-linked-list-with-random-and-next-pointer/",
    "striver_topic_id": "step-6",
    "tags": [
      "Learn LinkedList",
      "Hard Problems of LL"
    ]
  },
  {
    "id": "prob-180",
    "title": "Recursive Implementation of atoi()",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/string-to-integer-atoi/",
    "striver_url": "https://takeuforward.org/data-structure/recursive-implementation-of-atoi",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Get a Strong Hold"
    ]
  },
  {
    "id": "prob-181",
    "title": "Pow(x, n)",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/powx-n/",
    "striver_url": "https://takeuforward.org/data-structure/implement-powxn-x-raised-to-the-power-n/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Get a Strong Hold"
    ]
  },
  {
    "id": "prob-182",
    "title": "Count Good Numbers",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/count-good-numbers/",
    "striver_url": "https://takeuforward.org/data-structure/count-good-numbers",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Get a Strong Hold"
    ]
  },
  {
    "id": "prob-183",
    "title": "Sort a stack using recursion",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/sort-a-stack",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Get a Strong Hold"
    ]
  },
  {
    "id": "prob-184",
    "title": "Reverse a Stack",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/reverse-a-stack-using-recursion",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Get a Strong Hold"
    ]
  },
  {
    "id": "prob-185",
    "title": "Generate Binary Strings Without Consecutive 1s",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/generate-all-binary-strings",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Subsequences Pattern"
    ]
  },
  {
    "id": "prob-186",
    "title": "Generate Parentheses",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/generate-parentheses/",
    "striver_url": "https://takeuforward.org/data-structure/generate-parenthesis",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Subsequences Pattern"
    ]
  },
  {
    "id": "prob-187",
    "title": "Power Set",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/power-set-print-all-the-possible-subsequences-of-the-string/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Subsequences Pattern"
    ]
  },
  {
    "id": "prob-188",
    "title": "Learn All Patterns of Subsequences (Theory)",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/learn-all-patterns-of-subsequences-theory",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Subsequences Pattern"
    ]
  },
  {
    "id": "prob-189",
    "title": "Count all subsequences with sum K",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/count-all-subsequences-with-sum-k",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Subsequences Pattern"
    ]
  },
  {
    "id": "prob-190",
    "title": "Check if there exists a subsequence with sum K",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/check-if-there-exists-a-subsequence-with-sum-k",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Subsequences Pattern"
    ]
  },
  {
    "id": "prob-191",
    "title": "Combination Sum",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/combination-sum/",
    "striver_url": "https://takeuforward.org/data-structure/combination-sum-1/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Subsequences Pattern"
    ]
  },
  {
    "id": "prob-192",
    "title": "Combination Sum II",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/combination-sum-ii/",
    "striver_url": "https://takeuforward.org/data-structure/combination-sum-ii-find-all-unique-combinations/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Subsequences Pattern"
    ]
  },
  {
    "id": "prob-193",
    "title": "Subsets I",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/subset-sum-sum-of-all-subsets/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Subsequences Pattern"
    ]
  },
  {
    "id": "prob-194",
    "title": "Subsets II",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/subsets-ii/",
    "striver_url": "https://takeuforward.org/data-structure/subset-ii-print-all-the-unique-subsets/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Subsequences Pattern"
    ]
  },
  {
    "id": "prob-195",
    "title": "Combination Sum III",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/combination-sum-iii/",
    "striver_url": "https://takeuforward.org/data-structure/combination-sum-iii",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Subsequences Pattern"
    ]
  },
  {
    "id": "prob-196",
    "title": "Letter Combinations of a Phone Number",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/letter-combinations-of-a-phone-number/",
    "striver_url": "https://takeuforward.org/data-structure/letter-combinations-of-a-phone-number",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Subsequences Pattern"
    ]
  },
  {
    "id": "prob-197",
    "title": "Palindrome partitioning",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": null,
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Trying out all Combos / Hard"
    ]
  },
  {
    "id": "prob-198",
    "title": "Word Search",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/word-search/",
    "striver_url": "https://takeuforward.org/data-structure/word-search-leetcode/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Trying out all Combos / Hard"
    ]
  },
  {
    "id": "prob-199",
    "title": "N Queen",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/n-queens/",
    "striver_url": "https://takeuforward.org/data-structure/n-queen-problem-return-all-distinct-solutions-to-the-n-queens-puzzle/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Trying out all Combos / Hard"
    ]
  },
  {
    "id": "prob-200",
    "title": "Rat in a Maze",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/rat-in-a-maze/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Trying out all Combos / Hard"
    ]
  },
  {
    "id": "prob-201",
    "title": "Word Break",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": null,
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Trying out all Combos / Hard"
    ]
  },
  {
    "id": "prob-202",
    "title": "M Coloring Problem",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/m-coloring-problem/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Trying out all Combos / Hard"
    ]
  },
  {
    "id": "prob-203",
    "title": "Sudoku Solver",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/sudoku-solver/",
    "striver_url": "https://takeuforward.org/data-structure/sudoku-solver/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Trying out all Combos / Hard"
    ]
  },
  {
    "id": "prob-204",
    "title": "Expression Add Operators",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/expression-add-operators/",
    "striver_url": "https://takeuforward.org/data-structure/expression-add-operators",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Trying out all Combos / Hard"
    ]
  },
  {
    "id": "prob-205",
    "title": "Introduction to Bits and Tricks",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/introduction-to-bit-manipulation-theory",
    "striver_topic_id": "step-8",
    "tags": [
      "Bit Manipulation",
      "Learn Bit Manipulation"
    ]
  },
  {
    "id": "prob-206",
    "title": "Check if the i-th bit is Set or Not",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/check-if-the-i-th-bit-is-set-or-not",
    "striver_topic_id": "step-8",
    "tags": [
      "Bit Manipulation",
      "Learn Bit Manipulation"
    ]
  },
  {
    "id": "prob-207",
    "title": "Check if a Number is Odd or Not",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/check-if-a-number-is-odd-or-not",
    "striver_topic_id": "step-8",
    "tags": [
      "Bit Manipulation",
      "Learn Bit Manipulation"
    ]
  },
  {
    "id": "prob-208",
    "title": "Check if a Number is Power of 2 or Not",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/power-of-two/",
    "striver_url": "https://takeuforward.org/data-structure/check-if-a-number-is-power-of-2-or-not",
    "striver_topic_id": "step-8",
    "tags": [
      "Bit Manipulation",
      "Learn Bit Manipulation"
    ]
  },
  {
    "id": "prob-209",
    "title": "Count the Number of Set Bits",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/count-the-number-of-set-bits",
    "striver_topic_id": "step-8",
    "tags": [
      "Bit Manipulation",
      "Learn Bit Manipulation"
    ]
  },
  {
    "id": "prob-210",
    "title": "Set/Unset the rightmost unset bit",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/set-the-rightmost-bit",
    "striver_topic_id": "step-8",
    "tags": [
      "Bit Manipulation",
      "Learn Bit Manipulation"
    ]
  },
  {
    "id": "prob-211",
    "title": "Swap Two Numbers",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/swap-two-numbers",
    "striver_topic_id": "step-8",
    "tags": [
      "Bit Manipulation",
      "Learn Bit Manipulation"
    ]
  },
  {
    "id": "prob-212",
    "title": "Divide two numbers without multiplication and division",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/divide-two-integers/",
    "striver_url": "https://takeuforward.org/data-structure/divide-two-integers-without-using-multiplication-division-and-mod-operator",
    "striver_topic_id": "step-8",
    "tags": [
      "Bit Manipulation",
      "Learn Bit Manipulation"
    ]
  },
  {
    "id": "prob-213",
    "title": "Minimum Bit Flips to Convert Number",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/minimum-bit-flips-to-convert-number/",
    "striver_url": "https://takeuforward.org/data-structure/count-number-of-bits-to-be-flipped-to-convert-a-to-b",
    "striver_topic_id": "step-8",
    "tags": [
      "Bit Manipulation",
      "Interview Problems"
    ]
  },
  {
    "id": "prob-214",
    "title": "Single Number - I",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/single-number/",
    "striver_url": "https://takeuforward.org/arrays/find-the-number-that-appears-once-and-the-other-numbers-twice/",
    "striver_topic_id": "step-8",
    "tags": [
      "Bit Manipulation",
      "Interview Problems"
    ]
  },
  {
    "id": "prob-215",
    "title": "Power Set Bit Manipulation",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/subsets/",
    "striver_url": "https://takeuforward.org/bit-manipulation/power-set-bit-manipulation",
    "striver_topic_id": "step-8",
    "tags": [
      "Bit Manipulation",
      "Interview Problems"
    ]
  },
  {
    "id": "prob-216",
    "title": "XOR of numbers in a given range",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/find-xor-of-numbers-from-l-to-r",
    "striver_topic_id": "step-8",
    "tags": [
      "Bit Manipulation",
      "Interview Problems"
    ]
  },
  {
    "id": "prob-217",
    "title": "Single Number - III",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/find-the-two-numbers-appearing-odd-number-of-times",
    "striver_topic_id": "step-8",
    "tags": [
      "Bit Manipulation",
      "Interview Problems"
    ]
  },
  {
    "id": "prob-218",
    "title": "Print Prime Factors of a Number",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/find-the-two-numbers-appearing-odd-number-of-times",
    "striver_topic_id": "step-8",
    "tags": [
      "Bit Manipulation",
      "Advanced Maths"
    ]
  },
  {
    "id": "prob-219",
    "title": "Divisors of a Number",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/print-all-divisors-of-a-given-number/",
    "striver_topic_id": "step-8",
    "tags": [
      "Bit Manipulation",
      "Advanced Maths"
    ]
  },
  {
    "id": "prob-220",
    "title": "Count primes in range L to R",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/count-primes/",
    "striver_url": "https://takeuforward.org/data-structure/sieve-of-eratosthenes",
    "striver_topic_id": "step-8",
    "tags": [
      "Bit Manipulation",
      "Advanced Maths"
    ]
  },
  {
    "id": "prob-221",
    "title": "Prime factorisation of a Number",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/find-the-two-numbers-appearing-odd-number-of-times",
    "striver_topic_id": "step-8",
    "tags": [
      "Bit Manipulation",
      "Advanced Maths"
    ]
  },
  {
    "id": "prob-222",
    "title": "Pow(x,n)",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/powx-n/",
    "striver_url": "https://takeuforward.org/data-structure/implement-powxn-x-raised-to-the-power-n/",
    "striver_topic_id": "step-8",
    "tags": [
      "Bit Manipulation",
      "Advanced Maths"
    ]
  },
  {
    "id": "prob-223",
    "title": "Implement Stack using Arrays",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/implement-stack-using-array/",
    "striver_topic_id": "step-9",
    "tags": [
      "Stack and Queues",
      "Learning"
    ]
  },
  {
    "id": "prob-224",
    "title": "Implement Queue using Arrays",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/implement-queue-using-array/",
    "striver_topic_id": "step-9",
    "tags": [
      "Stack and Queues",
      "Learning"
    ]
  },
  {
    "id": "prob-225",
    "title": "Implement Stack using Queue",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/implement-stack-using-queues/",
    "striver_url": "https://takeuforward.org/data-structure/implement-stack-using-single-queue",
    "striver_topic_id": "step-9",
    "tags": [
      "Stack and Queues",
      "Learning"
    ]
  },
  {
    "id": "prob-226",
    "title": "Implement Queue using Stack",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/implement-queue-using-stacks/",
    "striver_url": "https://takeuforward.org/data-structure/implement-queue-using-stack/",
    "striver_topic_id": "step-9",
    "tags": [
      "Stack and Queues",
      "Learning"
    ]
  },
  {
    "id": "prob-227",
    "title": "Implement stack using Linkedlist",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/implement-stack-using-linked-list/",
    "striver_topic_id": "step-9",
    "tags": [
      "Stack and Queues",
      "Learning"
    ]
  },
  {
    "id": "prob-228",
    "title": "Implement queue using Linkedlist",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/implement-queue-using-linked-list/",
    "striver_topic_id": "step-9",
    "tags": [
      "Stack and Queues",
      "Learning"
    ]
  },
  {
    "id": "prob-229",
    "title": "Balanced Paranthesis",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/valid-parentheses/",
    "striver_url": "https://takeuforward.org/data-structure/check-for-balanced-parentheses/",
    "striver_topic_id": "step-9",
    "tags": [
      "Stack and Queues",
      "Learning"
    ]
  },
  {
    "id": "prob-230",
    "title": "Implement Min Stack",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/min-stack/",
    "striver_url": "https://takeuforward.org/data-structure/implement-min-stack-o2n-and-on-space-complexity/",
    "striver_topic_id": "step-9",
    "tags": [
      "Stack and Queues",
      "Learning"
    ]
  },
  {
    "id": "prob-231",
    "title": "Infix to Postfix Conversion",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/infix-to-postfix/",
    "striver_topic_id": "step-9",
    "tags": [
      "Stack and Queues",
      "Prefix, Infix, PostFix Conversion Problems"
    ]
  },
  {
    "id": "prob-232",
    "title": "Prefix to Infix Conversion",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/prefix-to-infix-conversion",
    "striver_topic_id": "step-9",
    "tags": [
      "Stack and Queues",
      "Prefix, Infix, PostFix Conversion Problems"
    ]
  },
  {
    "id": "prob-233",
    "title": "Prefix to Postfix Conversion",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/prefix-to-postfix-conversion",
    "striver_topic_id": "step-9",
    "tags": [
      "Stack and Queues",
      "Prefix, Infix, PostFix Conversion Problems"
    ]
  },
  {
    "id": "prob-234",
    "title": "Postfix to Prefix Conversion",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/postfix-to-prefix-conversion",
    "striver_topic_id": "step-9",
    "tags": [
      "Stack and Queues",
      "Prefix, Infix, PostFix Conversion Problems"
    ]
  },
  {
    "id": "prob-235",
    "title": "Postfix to Infix Conversion",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/postfix-to-infix",
    "striver_topic_id": "step-9",
    "tags": [
      "Stack and Queues",
      "Prefix, Infix, PostFix Conversion Problems"
    ]
  },
  {
    "id": "prob-236",
    "title": "Infix to Prefix Conversion",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/infix-to-prefix/",
    "striver_topic_id": "step-9",
    "tags": [
      "Stack and Queues",
      "Prefix, Infix, PostFix Conversion Problems"
    ]
  },
  {
    "id": "prob-237",
    "title": "Next Greater Element",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/next-greater-element-i/",
    "striver_url": "https://takeuforward.org/data-structure/next-greater-element-using-stack/",
    "striver_topic_id": "step-9",
    "tags": [
      "Stack and Queues",
      "Monotonic Stack/Queue Problems [VVV. Imp]"
    ]
  },
  {
    "id": "prob-238",
    "title": "Next Greater Element - 2",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/next-greater-element-ii/",
    "striver_url": "https://takeuforward.org/data-structure/next-greater-element-2",
    "striver_topic_id": "step-9",
    "tags": [
      "Stack and Queues",
      "Monotonic Stack/Queue Problems [VVV. Imp]"
    ]
  },
  {
    "id": "prob-239",
    "title": "Next Smaller Element",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/next-smaller-element",
    "striver_topic_id": "step-9",
    "tags": [
      "Stack and Queues",
      "Monotonic Stack/Queue Problems [VVV. Imp]"
    ]
  },
  {
    "id": "prob-240",
    "title": "Number of Greater Elements to the Right",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/number-of-nges-to-the-right",
    "striver_topic_id": "step-9",
    "tags": [
      "Stack and Queues",
      "Monotonic Stack/Queue Problems [VVV. Imp]"
    ]
  },
  {
    "id": "prob-241",
    "title": "Trapping Rainwater",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/trapping-rain-water/",
    "striver_url": "https://takeuforward.org/data-structure/trapping-rainwater/",
    "striver_topic_id": "step-9",
    "tags": [
      "Stack and Queues",
      "Monotonic Stack/Queue Problems [VVV. Imp]"
    ]
  },
  {
    "id": "prob-242",
    "title": "Sum of Subarray Minimums",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/sum-of-subarray-minimums/",
    "striver_url": "https://takeuforward.org/data-structure/sum-of-subarray-minimums",
    "striver_topic_id": "step-9",
    "tags": [
      "Stack and Queues",
      "Monotonic Stack/Queue Problems [VVV. Imp]"
    ]
  },
  {
    "id": "prob-243",
    "title": "Asteroid Collision",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/asteroid-collision/",
    "striver_url": "https://takeuforward.org/data-structure/asteroid-collision",
    "striver_topic_id": "step-9",
    "tags": [
      "Stack and Queues",
      "Monotonic Stack/Queue Problems [VVV. Imp]"
    ]
  },
  {
    "id": "prob-244",
    "title": "Sum of Subarray Ranges",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/sum-of-subarray-ranges/",
    "striver_url": "https://takeuforward.org/data-structure/sum-of-subarray-ranges",
    "striver_topic_id": "step-9",
    "tags": [
      "Stack and Queues",
      "Monotonic Stack/Queue Problems [VVV. Imp]"
    ]
  },
  {
    "id": "prob-245",
    "title": "Remove K Digits",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/remove-k-digits/",
    "striver_url": "https://takeuforward.org/data-structure/remove-k-digits",
    "striver_topic_id": "step-9",
    "tags": [
      "Stack and Queues",
      "Monotonic Stack/Queue Problems [VVV. Imp]"
    ]
  },
  {
    "id": "prob-246",
    "title": "Largest rectangle in a histogram",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/largest-rectangle-in-histogram/",
    "striver_url": "https://takeuforward.org/data-structure/area-of-largest-rectangle-in-histogram/",
    "striver_topic_id": "step-9",
    "tags": [
      "Stack and Queues",
      "Monotonic Stack/Queue Problems [VVV. Imp]"
    ]
  },
  {
    "id": "prob-247",
    "title": "Maximum Rectangles",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/maximal-rectangle/",
    "striver_url": "https://takeuforward.org/data-structure/maximum-rectangle-area-with-all-1s-dp-on-rectangles-dp-55/",
    "striver_topic_id": "step-9",
    "tags": [
      "Stack and Queues",
      "Monotonic Stack/Queue Problems [VVV. Imp]"
    ]
  },
  {
    "id": "prob-248",
    "title": "Sliding Window Maximum",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/sliding-window-maximum/",
    "striver_url": "https://takeuforward.org/data-structure/sliding-window-maximum/",
    "striver_topic_id": "step-9",
    "tags": [
      "Stack and Queues",
      "Implementation Problems"
    ]
  },
  {
    "id": "prob-249",
    "title": "Stock span problem",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/online-stock-span/",
    "striver_url": "https://takeuforward.org/data-structure/stock-span-problem",
    "striver_topic_id": "step-9",
    "tags": [
      "Stack and Queues",
      "Implementation Problems"
    ]
  },
  {
    "id": "prob-250",
    "title": "Celebrity Problem",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/accounts/login/?next=/problems/find-the-celebrity/",
    "striver_url": "https://takeuforward.org/data-structure/celebrity-problem",
    "striver_topic_id": "step-9",
    "tags": [
      "Stack and Queues",
      "Implementation Problems"
    ]
  },
  {
    "id": "prob-251",
    "title": "LRU Cache",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/program-for-least-recently-used-lru-page-replacement-algorithm",
    "striver_topic_id": "step-9",
    "tags": [
      "Stack and Queues",
      "Implementation Problems"
    ]
  },
  {
    "id": "prob-252",
    "title": "LFU Cache",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/lfu-cache/",
    "striver_url": "https://takeuforward.org/data-structure/lfu-cache",
    "striver_topic_id": "step-9",
    "tags": [
      "Stack and Queues",
      "Implementation Problems"
    ]
  },
  {
    "id": "prob-253",
    "title": "Longest Substring Without Repeating Characters",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
    "striver_url": "https://takeuforward.org/data-structure/length-of-longest-substring-without-any-repeating-character/",
    "striver_topic_id": "step-10",
    "tags": [
      "Sliding Window & Two Pointer",
      "Medium Problems"
    ]
  },
  {
    "id": "prob-254",
    "title": "Max Consecutive Ones III",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/max-consecutive-ones-iii/",
    "striver_url": "https://takeuforward.org/data-structure/max-consecutive-ones-iii",
    "striver_topic_id": "step-10",
    "tags": [
      "Sliding Window & Two Pointer",
      "Medium Problems"
    ]
  },
  {
    "id": "prob-255",
    "title": "Fruit Into Baskets",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/fruit-into-baskets/description/",
    "striver_url": "https://takeuforward.org/data-structure/fruit-into-baskets",
    "striver_topic_id": "step-10",
    "tags": [
      "Sliding Window & Two Pointer",
      "Medium Problems"
    ]
  },
  {
    "id": "prob-256",
    "title": "Longest Repeating Character Replacement",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/longest-repeating-character-replacement/",
    "striver_url": "https://takeuforward.org/data-structure/longest-repeating-character-replacement",
    "striver_topic_id": "step-10",
    "tags": [
      "Sliding Window & Two Pointer",
      "Medium Problems"
    ]
  },
  {
    "id": "prob-257",
    "title": "Binary Subarrays With Sum",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/binary-subarrays-with-sum/",
    "striver_url": "https://takeuforward.org/data-structure/binary-subarray-with-sum",
    "striver_topic_id": "step-10",
    "tags": [
      "Sliding Window & Two Pointer",
      "Medium Problems"
    ]
  },
  {
    "id": "prob-258",
    "title": "Count number of Nice subarrays",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/count-number-of-nice-subarrays/",
    "striver_url": "https://takeuforward.org/data-structure/count-number-of-nice-subarrays",
    "striver_topic_id": "step-10",
    "tags": [
      "Sliding Window & Two Pointer",
      "Medium Problems"
    ]
  },
  {
    "id": "prob-259",
    "title": "Number of Substrings Containing All Three Characters",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/number-of-substrings-containing-all-three-characters/",
    "striver_url": "https://takeuforward.org/data-structure/number-of-substring-containing-all-three-characters",
    "striver_topic_id": "step-10",
    "tags": [
      "Sliding Window & Two Pointer",
      "Medium Problems"
    ]
  },
  {
    "id": "prob-260",
    "title": "Maximum Points You Can Obtain from Cards",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/",
    "striver_url": "https://takeuforward.org/data-structure/maximum-point-you-can-obtain-from-cards",
    "striver_topic_id": "step-10",
    "tags": [
      "Sliding Window & Two Pointer",
      "Medium Problems"
    ]
  },
  {
    "id": "prob-261",
    "title": "Longest Substring With At Most K Distinct Characters",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters/",
    "striver_url": "https://takeuforward.org/data-structure/longest-substring-with-at-most-k-distinct-characters",
    "striver_topic_id": "step-10",
    "tags": [
      "Sliding Window & Two Pointer",
      "Hard Problems"
    ]
  },
  {
    "id": "prob-262",
    "title": "Subarrays with K Different Integers",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/subarrays-with-k-different-integers/",
    "striver_url": "https://takeuforward.org/data-structure/subarray-with-k-different-integers",
    "striver_topic_id": "step-10",
    "tags": [
      "Sliding Window & Two Pointer",
      "Hard Problems"
    ]
  },
  {
    "id": "prob-263",
    "title": "Minimum Window Substring",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/minimum-window-substring/",
    "striver_url": null,
    "striver_topic_id": "step-10",
    "tags": [
      "Sliding Window & Two Pointer",
      "Hard Problems"
    ]
  },
  {
    "id": "prob-264",
    "title": "Minimum Window Subsequence",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/minimum-window-subsequence/",
    "striver_url": null,
    "striver_topic_id": "step-10",
    "tags": [
      "Sliding Window & Two Pointer",
      "Hard Problems"
    ]
  },
  {
    "id": "prob-265",
    "title": "Heaps (Theory Video)",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/introduction-to-priority-queues-using-binary-heaps",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Learning"
    ]
  },
  {
    "id": "prob-266",
    "title": "Implement Min Heap",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": null,
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Learning"
    ]
  },
  {
    "id": "prob-267",
    "title": "Check if an array represents a min heap",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/check-if-an-array-represents-a-min-heap",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Learning"
    ]
  },
  {
    "id": "prob-268",
    "title": "Convert Min Heap to Max Heap",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": null,
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Learning"
    ]
  },
  {
    "id": "prob-269",
    "title": "K-th Largest element in an array",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/kth-largest-smallest-element-in-an-array/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Medium Problems"
    ]
  },
  {
    "id": "prob-270",
    "title": "Kth smallest element in an array [use priority queue]",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/kth-largest-smallest-element-in-an-array/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Medium Problems"
    ]
  },
  {
    "id": "prob-271",
    "title": "Sort K sorted array",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/sort-k-sorted-array",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Medium Problems"
    ]
  },
  {
    "id": "prob-272",
    "title": "Merge K sorted Lists",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/merge-k-sorted-lists/",
    "striver_url": "https://takeuforward.org/data-structure/merge-m-sorted-lists",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Medium Problems"
    ]
  },
  {
    "id": "prob-273",
    "title": "Replace Elements by Their Rank",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/replace-elements-by-its-rank-in-the-array/",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Medium Problems"
    ]
  },
  {
    "id": "prob-274",
    "title": "Task Scheduler",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/task-scheduler/",
    "striver_url": "https://takeuforward.org/data-structure/task-scheduler",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Medium Problems"
    ]
  },
  {
    "id": "prob-275",
    "title": "Hand of Straights",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/hand-of-straights/",
    "striver_url": "https://takeuforward.org/data-structure/hands-of-straights",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Medium Problems"
    ]
  },
  {
    "id": "prob-276",
    "title": "Design Twitter",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/design-twitter/",
    "striver_url": "https://takeuforward.org/data-structure/design-twitter",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Hard Problems"
    ]
  },
  {
    "id": "prob-277",
    "title": "Minimum Cost to Connect Sticks",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/minimum-cost-to-connect-sticks",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Hard Problems"
    ]
  },
  {
    "id": "prob-278",
    "title": "Kth largest element in a stream of running integers",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/kth-largest-element-in-a-stream/#:~:text=Implement%20KthLargest%20class%3A,largest%20element%20in%20the%20stream.",
    "striver_url": "https://takeuforward.org/data-structure/kth-largest-element-in-a-stream-of-running-integers",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Hard Problems"
    ]
  },
  {
    "id": "prob-279",
    "title": "Maximum Sum Combination",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/maximum-sum-combination",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Hard Problems"
    ]
  },
  {
    "id": "prob-280",
    "title": "Find Median from Data Stream",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/find-median-from-data-stream/",
    "striver_url": "https://takeuforward.org/data-structure/find-median-from-data-stream",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Hard Problems"
    ]
  },
  {
    "id": "prob-281",
    "title": "Top K Frequent Elements",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/top-k-frequent-elements/",
    "striver_url": "https://takeuforward.org/data-structure/top-k-frequent-elements",
    "striver_topic_id": "step-1",
    "tags": [
      "Learn the Basics",
      "Hard Problems"
    ]
  },
  {
    "id": "prob-282",
    "title": "Assign Cookies",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/assign-cookies/",
    "striver_url": "https://takeuforward.org/data-structure/assign-cookies",
    "striver_topic_id": "step-12",
    "tags": [
      "Greedy Algorithms",
      "Easy Problems"
    ]
  },
  {
    "id": "prob-283",
    "title": "Fractional Knapsack",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/fractional-knapsack-problem-greedy-approach/",
    "striver_topic_id": "step-12",
    "tags": [
      "Greedy Algorithms",
      "Easy Problems"
    ]
  },
  {
    "id": "prob-284",
    "title": "Lemonade Change",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/lemonade-change/",
    "striver_url": "https://takeuforward.org/Greedy/lemonade-change",
    "striver_topic_id": "step-12",
    "tags": [
      "Greedy Algorithms",
      "Easy Problems"
    ]
  },
  {
    "id": "prob-285",
    "title": "Valid Paranthesis Checker",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/valid-parenthesis-string/",
    "striver_url": "https://takeuforward.org/data-structure/valid-paranthesis-checker",
    "striver_topic_id": "step-12",
    "tags": [
      "Greedy Algorithms",
      "Easy Problems"
    ]
  },
  {
    "id": "prob-286",
    "title": "N meetings in one room",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/n-meetings-in-one-room/",
    "striver_topic_id": "step-12",
    "tags": [
      "Greedy Algorithms",
      "Medium/Hard"
    ]
  },
  {
    "id": "prob-287",
    "title": "Jump Game - I",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/jump-game/",
    "striver_url": "https://takeuforward.org/Greedy/jump-game-i",
    "striver_topic_id": "step-12",
    "tags": [
      "Greedy Algorithms",
      "Medium/Hard"
    ]
  },
  {
    "id": "prob-288",
    "title": "Jump Game II",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/jump-game-ii/",
    "striver_url": "https://takeuforward.org/data-structure/jump-game-2",
    "striver_topic_id": "step-12",
    "tags": [
      "Greedy Algorithms",
      "Medium/Hard"
    ]
  },
  {
    "id": "prob-289",
    "title": "Minimum number of platforms required for a railway",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/minimum-number-of-platforms-required-for-a-railway/",
    "striver_topic_id": "step-12",
    "tags": [
      "Greedy Algorithms",
      "Medium/Hard"
    ]
  },
  {
    "id": "prob-290",
    "title": "Job sequencing Problem",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/job-sequencing-problem/",
    "striver_topic_id": "step-12",
    "tags": [
      "Greedy Algorithms",
      "Medium/Hard"
    ]
  },
  {
    "id": "prob-291",
    "title": "Candy",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/candy/",
    "striver_url": "https://takeuforward.org/data-structure/candy",
    "striver_topic_id": "step-12",
    "tags": [
      "Greedy Algorithms",
      "Medium/Hard"
    ]
  },
  {
    "id": "prob-292",
    "title": "Shortest Job First",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/Greedy/shortest-job-first-or-sjf-cpu-scheduling",
    "striver_topic_id": "step-12",
    "tags": [
      "Greedy Algorithms",
      "Medium/Hard"
    ]
  },
  {
    "id": "prob-293",
    "title": "Program for Least Recently Used (LRU) Page Replacement Algorithm",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/program-for-least-recently-used-lru-page-replacement-algorithm",
    "striver_topic_id": "step-12",
    "tags": [
      "Greedy Algorithms",
      "Medium/Hard"
    ]
  },
  {
    "id": "prob-294",
    "title": "Insert Interval",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/insert-interval/",
    "striver_url": "https://takeuforward.org/?s=Insert+Interval",
    "striver_topic_id": "step-12",
    "tags": [
      "Greedy Algorithms",
      "Medium/Hard"
    ]
  },
  {
    "id": "prob-295",
    "title": "Merge Intervals",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/merge-intervals/",
    "striver_url": "https://takeuforward.org/data-structure/merge-overlapping-sub-intervals/",
    "striver_topic_id": "step-12",
    "tags": [
      "Greedy Algorithms",
      "Medium/Hard"
    ]
  },
  {
    "id": "prob-296",
    "title": "Non-overlapping Intervals",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/non-overlapping-intervals/",
    "striver_url": "https://takeuforward.org/data-structure/non-overlapping-intervals",
    "striver_topic_id": "step-12",
    "tags": [
      "Greedy Algorithms",
      "Medium/Hard"
    ]
  },
  {
    "id": "prob-297",
    "title": "Introduction to Trees",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/binary-tree/introduction-to-trees/",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Traversals"
    ]
  },
  {
    "id": "prob-298",
    "title": "Binary Tree Representation in Java",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/binary-tree/binary-tree-representation-in-java/",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Traversals"
    ]
  },
  {
    "id": "prob-299",
    "title": "Pre, Post, Inorder in one traversal",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/preorder-inorder-postorder-traversals-in-one-traversal/",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Traversals"
    ]
  },
  {
    "id": "prob-300",
    "title": "Preorder Traversal",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/binary-tree-preorder-traversal/",
    "striver_url": "https://takeuforward.org/data-structure/preorder-traversal-of-binary-tree/",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Traversals"
    ]
  },
  {
    "id": "prob-301",
    "title": "Inorder Traversal of Binary Tree",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/binary-tree-inorder-traversal/",
    "striver_url": "https://takeuforward.org/data-structure/inorder-traversal-of-binary-tree/",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Traversals"
    ]
  },
  {
    "id": "prob-302",
    "title": "Postorder Traversal",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/binary-tree-postorder-traversal/",
    "striver_url": "https://takeuforward.org/data-structure/iterative-postorder-traversal-of-binary-tree-using-2-stack",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Traversals"
    ]
  },
  {
    "id": "prob-303",
    "title": "Level Order Traversal",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/binary-tree-level-order-traversal/",
    "striver_url": "https://takeuforward.org/data-structure/level-order-traversal-of-a-binary-tree/",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Traversals"
    ]
  },
  {
    "id": "prob-304",
    "title": "Iterative Preorder Traversal of Binary Tree",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/binary-tree-preorder-traversal/",
    "striver_url": "https://takeuforward.org/data-structure/iterative-preorder-traversal-of-binary-tree",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Traversals"
    ]
  },
  {
    "id": "prob-305",
    "title": "Iterative Inorder Traversal of Binary Tree",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/binary-tree-inorder-traversal/",
    "striver_url": "https://takeuforward.org/data-structure/inorder-traversal-of-binary-tree/",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Traversals"
    ]
  },
  {
    "id": "prob-306",
    "title": "Post-order Traversal of Binary Tree using 2 stack",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/binary-tree-postorder-traversal/",
    "striver_url": "https://takeuforward.org/data-structure/iterative-postorder-traversal-of-binary-tree-using-2-stack",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Traversals"
    ]
  },
  {
    "id": "prob-307",
    "title": "Post-order Traversal of Binary Tree using 1 stack",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/binary-tree-postorder-traversal/",
    "striver_url": "https://takeuforward.org/data-structure/post-order-traversal-of-binary-tree/",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Traversals"
    ]
  },
  {
    "id": "prob-308",
    "title": "Preorder, Inorder, and Postorder Traversal in one Traversal",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/preorder-inorder-postorder-traversals-in-one-traversal/",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Traversals"
    ]
  },
  {
    "id": "prob-309",
    "title": "Maximum Depth in BT",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
    "striver_url": "https://takeuforward.org/data-structure/maximum-depth-of-a-binary-tree/",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Medium Problems"
    ]
  },
  {
    "id": "prob-310",
    "title": "Check for balanced binary tree",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/balanced-binary-tree/",
    "striver_url": "https://takeuforward.org/data-structure/check-if-the-binary-tree-is-balanced-binary-tree/",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Medium Problems"
    ]
  },
  {
    "id": "prob-311",
    "title": "Diameter of Binary Tree",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/diameter-of-binary-tree/",
    "striver_url": "https://takeuforward.org/data-structure/calculate-the-diameter-of-a-binary-tree/",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Medium Problems"
    ]
  },
  {
    "id": "prob-312",
    "title": "Maximum path sum",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/binary-tree-maximum-path-sum/",
    "striver_url": "https://takeuforward.org/data-structure/maximum-sum-path-in-binary-tree/",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Medium Problems"
    ]
  },
  {
    "id": "prob-313",
    "title": "Check if two trees are identical or not",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/same-tree/",
    "striver_url": "https://takeuforward.org/data-structure/check-if-two-trees-are-identical/",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Medium Problems"
    ]
  },
  {
    "id": "prob-314",
    "title": "Zig Zag or Spiral Traversal",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/",
    "striver_url": "https://takeuforward.org/data-structure/zig-zag-traversal-of-binary-tree/",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Medium Problems"
    ]
  },
  {
    "id": "prob-315",
    "title": "Boundary Traversal",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/boundary-of-binary-tree/",
    "striver_url": "https://takeuforward.org/data-structure/boundary-traversal-of-a-binary-tree/",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Medium Problems"
    ]
  },
  {
    "id": "prob-316",
    "title": "Vertical Order Traversal",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/",
    "striver_url": "https://takeuforward.org/data-structure/vertical-order-traversal-of-binary-tree/",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Medium Problems"
    ]
  },
  {
    "id": "prob-317",
    "title": "Top View of BT",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/top-view-of-a-binary-tree/",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Medium Problems"
    ]
  },
  {
    "id": "prob-318",
    "title": "Bottom view of BT",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/bottom-view-of-a-binary-tree/",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Medium Problems"
    ]
  },
  {
    "id": "prob-319",
    "title": "Right/Left View of Binary Tree",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/binary-tree-right-side-view/",
    "striver_url": "https://takeuforward.org/data-structure/right-left-view-of-binary-tree/",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Medium Problems"
    ]
  },
  {
    "id": "prob-320",
    "title": "Symmetric Binary Tree",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/symmetric-tree/",
    "striver_url": "https://takeuforward.org/data-structure/check-for-symmetrical-binary-tree/",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Medium Problems"
    ]
  },
  {
    "id": "prob-321",
    "title": "Print root to leaf path in BT",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/print-root-to-node-path-in-a-binary-tree/",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Hard Problems"
    ]
  },
  {
    "id": "prob-322",
    "title": "LCA in BT",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/",
    "striver_url": "https://takeuforward.org/data-structure/lowest-common-ancestor-for-two-given-nodes/",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Hard Problems"
    ]
  },
  {
    "id": "prob-323",
    "title": "Maximum Width of BT",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/maximum-width-of-binary-tree/",
    "striver_url": "https://takeuforward.org/data-structure/maximum-width-of-a-binary-tree/",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Hard Problems"
    ]
  },
  {
    "id": "prob-324",
    "title": "Children Sum Property in Binary Tree",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/check-for-children-sum-property-in-a-binary-tree/",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Hard Problems"
    ]
  },
  {
    "id": "prob-325",
    "title": "Print all nodes at a distance of K in BT",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/",
    "striver_url": "https://takeuforward.org/data-structure/print-all-the-nodes-at-a-distance-of-k-in-a-binary-tree",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Hard Problems"
    ]
  },
  {
    "id": "prob-326",
    "title": "Minimum time taken to burn the BT from a given Node",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/minimum-time-taken-to-burn-the-binary-tree-from-a-node",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Hard Problems"
    ]
  },
  {
    "id": "prob-327",
    "title": "Count total nodes in a complete BT",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/count-complete-tree-nodes/",
    "striver_url": "https://takeuforward.org/binary-tree/count-number-of-nodes-in-a-binary-tree/",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Hard Problems"
    ]
  },
  {
    "id": "prob-328",
    "title": "Requirements needed to construct a unique BT",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": null,
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Hard Problems"
    ]
  },
  {
    "id": "prob-329",
    "title": "Construct a BT from Preorder and Inorder",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/",
    "striver_url": "https://takeuforward.org/data-structure/construct-a-binary-tree-from-inorder-and-preorder-traversal/",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Hard Problems"
    ]
  },
  {
    "id": "prob-330",
    "title": "Construct the Binary Tree from Postorder and Inorder Traversal",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/",
    "striver_url": "https://takeuforward.org/data-structure/construct-binary-tree-from-inorder-and-postorder-traversal/",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Hard Problems"
    ]
  },
  {
    "id": "prob-331",
    "title": "Serialize and De-serialize BT",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/",
    "striver_url": "https://takeuforward.org/data-structure/serialize-and-deserialize-a-binary-tree/",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Hard Problems"
    ]
  },
  {
    "id": "prob-332",
    "title": "Morris Preorder Traversal of a Binary Tree",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/binary-tree-inorder-traversal/",
    "striver_url": "https://takeuforward.org/data-structure/morris-preorder-traversal-of-a-binary-tree/",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Hard Problems"
    ]
  },
  {
    "id": "prob-333",
    "title": "Morris Inorder Traversal of a Binary Tree",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/binary-tree-inorder-traversal/",
    "striver_url": "https://takeuforward.org/data-structure/morris-inorder-traversal-of-a-binary-tree/",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Hard Problems"
    ]
  },
  {
    "id": "prob-334",
    "title": "Flatten Binary Tree to Linked List",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/flatten-binary-tree-to-linked-list/",
    "striver_url": "https://takeuforward.org/data-structure/flatten-binary-tree-to-linked-list/",
    "striver_topic_id": "step-13",
    "tags": [
      "Binary Trees",
      "Hard Problems"
    ]
  },
  {
    "id": "prob-335",
    "title": "Introduction to BST",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/binary-search-tree/introduction-to-binary-search-trees/",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "Concepts"
    ]
  },
  {
    "id": "prob-336",
    "title": "Search in a Binary Search Tree",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/search-in-a-binary-search-tree/",
    "striver_url": "https://takeuforward.org/data-structure/search-in-a-binary-search-tree-2/",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "Concepts"
    ]
  },
  {
    "id": "prob-337",
    "title": "Find Min/Max in BST",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/find-minmax-in-a-bst",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "Concepts"
    ]
  },
  {
    "id": "prob-338",
    "title": "Floor and Ceil in a BST",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": null,
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "Practice Problems"
    ]
  },
  {
    "id": "prob-339",
    "title": "Floor in a Binary Search Tree",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/binary-search-tree/floor-in-a-binary-search-tree/",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "Practice Problems"
    ]
  },
  {
    "id": "prob-340",
    "title": "Insert a given node in BST",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/insert-into-a-binary-search-tree/",
    "striver_url": null,
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "Practice Problems"
    ]
  },
  {
    "id": "prob-341",
    "title": "Delete a node in BST",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/delete-node-in-a-bst/",
    "striver_url": null,
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "Practice Problems"
    ]
  },
  {
    "id": "prob-342",
    "title": "Kth Smallest and Largest element in BST",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/kth-smallest-element-in-a-bst/",
    "striver_url": "https://takeuforward.org/data-structure/kth-largest-smallest-element-in-binary-search-tree/",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "Practice Problems"
    ]
  },
  {
    "id": "prob-343",
    "title": "Check if a tree is a BST or not",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/validate-binary-search-tree/",
    "striver_url": null,
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "Practice Problems"
    ]
  },
  {
    "id": "prob-344",
    "title": "LCA in BST",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/",
    "striver_url": null,
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "Practice Problems"
    ]
  },
  {
    "id": "prob-345",
    "title": "Construct a BST from a preorder traversal",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/",
    "striver_url": null,
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "Practice Problems"
    ]
  },
  {
    "id": "prob-346",
    "title": "Inorder Successor/Predecessor in BST",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/inorder-successor-in-bst/",
    "striver_url": "https://takeuforward.org/data-structure/inorder-successorpredecessor-in-bst",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "Practice Problems"
    ]
  },
  {
    "id": "prob-347",
    "title": "Merge 2 BST's",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/binary-search-tree-iterator/",
    "striver_url": "https://takeuforward.org/data-structure/bst-iterator",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "Practice Problems"
    ]
  },
  {
    "id": "prob-348",
    "title": "Two Sum In BST | Check if there exists a pair with Sum K",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/two-sum-iv-input-is-a-bst/",
    "striver_url": "https://takeuforward.org/data-structure/two-sum-in-bst-check-if-there-exists-a-pair-with-sum-k",
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "Practice Problems"
    ]
  },
  {
    "id": "prob-349",
    "title": "Correct BST with two nodes swapped",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/recover-binary-search-tree/",
    "striver_url": null,
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "Practice Problems"
    ]
  },
  {
    "id": "prob-350",
    "title": "Largest BST in Binary Tree",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/maximum-sum-bst-in-binary-tree/",
    "striver_url": null,
    "striver_topic_id": "step-4",
    "tags": [
      "Binary Search",
      "Practice Problems"
    ]
  },
  {
    "id": "prob-351",
    "title": "Introduction to Graph",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/graph-representation-in-java",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Learning"
    ]
  },
  {
    "id": "prob-352",
    "title": "Graph Representation | C++",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/graph/graph-representation-in-c/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Learning"
    ]
  },
  {
    "id": "prob-353",
    "title": "Graph Representation | Java",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/graph-representation-in-java",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Learning"
    ]
  },
  {
    "id": "prob-354",
    "title": "Connected Components",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/connected-components",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Learning"
    ]
  },
  {
    "id": "prob-355",
    "title": "Traversal Techniques",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/depth-first-search-dfs/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Learning"
    ]
  },
  {
    "id": "prob-356",
    "title": "DFS",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/depth-first-search-dfs/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Learning"
    ]
  },
  {
    "id": "prob-357",
    "title": "Number of provinces",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/number-of-provinces/#:~:text=A%20province%20is%20a%20group,the%20total%20number%20of%20provinces.",
    "striver_url": "https://takeuforward.org/data-structure/number-of-provinces/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Problems on BFS/DFS"
    ]
  },
  {
    "id": "prob-358",
    "title": "Connected Components Problem in Matrix",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/connected-components",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Problems on BFS/DFS"
    ]
  },
  {
    "id": "prob-359",
    "title": "Rotten Oranges",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/rotting-oranges/",
    "striver_url": "https://takeuforward.org/data-structure/rotten-oranges-min-time-to-rot-all-oranges-bfs/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Problems on BFS/DFS"
    ]
  },
  {
    "id": "prob-360",
    "title": "Flood fill algorithm",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/flood-fill/",
    "striver_url": null,
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Problems on BFS/DFS"
    ]
  },
  {
    "id": "prob-361",
    "title": "Cycle Detection in Undirected Graph (bfs)",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/detect-cycle-in-an-undirected-graph-using-bfs/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Problems on BFS/DFS"
    ]
  },
  {
    "id": "prob-362",
    "title": "Detect a cycle in an undirected graph",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/course-schedule/",
    "striver_url": "https://takeuforward.org/data-structure/detect-cycle-in-an-undirected-graph-using-dfs/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Problems on BFS/DFS"
    ]
  },
  {
    "id": "prob-363",
    "title": "Distance of nearest cell having one",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/01-matrix/",
    "striver_url": "https://takeuforward.org/graph/distance-of-nearest-cell-having-1/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Problems on BFS/DFS"
    ]
  },
  {
    "id": "prob-364",
    "title": "Surrounded Regions",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/surrounded-regions/",
    "striver_url": "https://takeuforward.org/graph/surrounded-regions-replace-os-with-xs/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Problems on BFS/DFS"
    ]
  },
  {
    "id": "prob-365",
    "title": "Number of enclaves",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/number-of-enclaves/",
    "striver_url": "https://takeuforward.org/graph/number-of-enclaves/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Problems on BFS/DFS"
    ]
  },
  {
    "id": "prob-366",
    "title": "Word ladder I",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/word-ladder/",
    "striver_url": "https://takeuforward.org/graph/word-ladder-i-g-29/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Problems on BFS/DFS"
    ]
  },
  {
    "id": "prob-367",
    "title": "Word ladder II",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/word-ladder-ii/",
    "striver_url": "https://takeuforward.org/graph/g-30-word-ladder-ii/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Problems on BFS/DFS"
    ]
  },
  {
    "id": "prob-368",
    "title": "Number of islands",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/number-of-islands/",
    "striver_url": "https://takeuforward.org/data-structure/number-of-distinct-islands/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Problems on BFS/DFS"
    ]
  },
  {
    "id": "prob-369",
    "title": "Bipartite Graph (DFS)",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/is-graph-bipartite/",
    "striver_url": "https://takeuforward.org/graph/bipartite-graph-dfs-implementation/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Problems on BFS/DFS"
    ]
  },
  {
    "id": "prob-370",
    "title": "Cycle Detection in Directed Graph (DFS)",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/course-schedule-ii/discuss/293048/detecting-cycle-in-directed-graph-problem",
    "striver_url": "https://takeuforward.org/data-structure/detect-cycle-in-a-directed-graph-using-dfs-g-19/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Problems on BFS/DFS"
    ]
  },
  {
    "id": "prob-371",
    "title": "Topo Sort",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/topological-sort-algorithm-dfs-g-21/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Topo Sort and Problems"
    ]
  },
  {
    "id": "prob-372",
    "title": "Topological sort or Kahn's algorithm",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/topological-sort-algorithm-dfs-g-21/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Topo Sort and Problems"
    ]
  },
  {
    "id": "prob-373",
    "title": "Detect a cycle in a directed graph",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/course-schedule/",
    "striver_url": "https://takeuforward.org/data-structure/detect-a-cycle-in-directed-graph-topological-sort-kahns-algorithm-g-23/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Topo Sort and Problems"
    ]
  },
  {
    "id": "prob-374",
    "title": "Course Schedule I",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/course-schedule/",
    "striver_url": "https://takeuforward.org/data-structure/course-schedule-i-and-ii-pre-requisite-tasks-topological-sort-g-24/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Topo Sort and Problems"
    ]
  },
  {
    "id": "prob-375",
    "title": "Course Schedule II",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/course-schedule-ii/",
    "striver_url": "https://takeuforward.org/data-structure/course-schedule-i-and-ii-pre-requisite-tasks-topological-sort-g-24/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Topo Sort and Problems"
    ]
  },
  {
    "id": "prob-376",
    "title": "Find eventual safe states",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/find-eventual-safe-states/",
    "striver_url": "https://takeuforward.org/data-structure/find-eventual-safe-states-bfs-topological-sort-g-25/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Topo Sort and Problems"
    ]
  },
  {
    "id": "prob-377",
    "title": "Alien Dictionary",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/alien-dictionary/solution/",
    "striver_url": "https://takeuforward.org/data-structure/alien-dictionary-topological-sort-g-26/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Topo Sort and Problems"
    ]
  },
  {
    "id": "prob-378",
    "title": "Shortest path in undirected graph with unit weights",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/shortest-path-in-undirected-graph-with-unit-distance-g-28/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Shortest Path Algorithms and Problems"
    ]
  },
  {
    "id": "prob-379",
    "title": "Shortest path in DAG",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/shortest-path-in-directed-acyclic-graph-topological-sort-g-27/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Shortest Path Algorithms and Problems"
    ]
  },
  {
    "id": "prob-380",
    "title": "Djisktra's Algorithm",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/dijkstras-algorithm-using-set-g-33/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Shortest Path Algorithms and Problems"
    ]
  },
  {
    "id": "prob-381",
    "title": "Why priority Queue is used in Djisktra's Algorithm",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/dijkstras-algorithm-using-priority-queue-g-32/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Shortest Path Algorithms and Problems"
    ]
  },
  {
    "id": "prob-382",
    "title": "Shortest Distance in a Binary Maze",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/shortest-path-in-binary-matrix/",
    "striver_url": "https://takeuforward.org/data-structure/g-36-shortest-distance-in-a-binary-maze/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Shortest Path Algorithms and Problems"
    ]
  },
  {
    "id": "prob-383",
    "title": "Path with minimum effort",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/path-with-minimum-effort/",
    "striver_url": "https://takeuforward.org/data-structure/g-37-path-with-minimum-effort/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Shortest Path Algorithms and Problems"
    ]
  },
  {
    "id": "prob-384",
    "title": "Cheapest flight within K stops",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/cheapest-flights-within-k-stops/",
    "striver_url": "https://takeuforward.org/data-structure/g-38-cheapest-flights-within-k-stops/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Shortest Path Algorithms and Problems"
    ]
  },
  {
    "id": "prob-385",
    "title": "Network Delay Time",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/network-delay-time/",
    "striver_url": "https://takeuforward.org/data-structure/network-delay-time",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Shortest Path Algorithms and Problems"
    ]
  },
  {
    "id": "prob-386",
    "title": "Number of ways to arrive at destination",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/",
    "striver_url": "https://takeuforward.org/data-structure/g-40-number-of-ways-to-arrive-at-destination/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Shortest Path Algorithms and Problems"
    ]
  },
  {
    "id": "prob-387",
    "title": "Minimum multiplications to reach end",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/graph/g-39-minimum-multiplications-to-reach-end/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Shortest Path Algorithms and Problems"
    ]
  },
  {
    "id": "prob-388",
    "title": "Bellman Ford Algorithm",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/bellman-ford-algorithm-g-41/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Shortest Path Algorithms and Problems"
    ]
  },
  {
    "id": "prob-389",
    "title": "Floyd warshall algorithm",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/floyd-warshall-algorithm-g-42/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Shortest Path Algorithms and Problems"
    ]
  },
  {
    "id": "prob-390",
    "title": "Find the city with the smallest number of neighbors",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/",
    "striver_url": "https://takeuforward.org/data-structure/find-the-city-with-the-smallest-number-of-neighbours-at-a-threshold-distance-g-43/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Shortest Path Algorithms and Problems"
    ]
  },
  {
    "id": "prob-391",
    "title": "MST theory",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/minimum-spanning-tree-theory-g-44/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "MinimumSpanningTree/Disjoint Set and Problems"
    ]
  },
  {
    "id": "prob-392",
    "title": "Prim's Algorithm",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/prims-algorithm-minimum-spanning-tree-c-and-java-g-45/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "MinimumSpanningTree/Disjoint Set and Problems"
    ]
  },
  {
    "id": "prob-393",
    "title": "Disjoint Set",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/disjoint-set-union-by-rank-union-by-size-path-compression-g-46/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "MinimumSpanningTree/Disjoint Set and Problems"
    ]
  },
  {
    "id": "prob-394",
    "title": "Find the MST weight",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/prims-algorithm-minimum-spanning-tree-c-and-java-g-45/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "MinimumSpanningTree/Disjoint Set and Problems"
    ]
  },
  {
    "id": "prob-395",
    "title": "Number of operations to make network connected",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/number-of-operations-to-make-network-connected/",
    "striver_url": "https://takeuforward.org/data-structure/number-of-operations-to-make-network-connected-dsu-g-49/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "MinimumSpanningTree/Disjoint Set and Problems"
    ]
  },
  {
    "id": "prob-396",
    "title": "Most stones removed with same row or column",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/",
    "striver_url": "https://takeuforward.org/data-structure/most-stones-removed-with-same-row-or-column-dsu-g-53/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "MinimumSpanningTree/Disjoint Set and Problems"
    ]
  },
  {
    "id": "prob-397",
    "title": "Accounts merge",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/accounts-merge/",
    "striver_url": "https://takeuforward.org/data-structure/accounts-merge-dsu-g-50/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "MinimumSpanningTree/Disjoint Set and Problems"
    ]
  },
  {
    "id": "prob-398",
    "title": "Number of islands II",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/number-of-islands-ii/",
    "striver_url": "https://takeuforward.org/graph/number-of-islands-ii-online-queries-dsu-g-51/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "MinimumSpanningTree/Disjoint Set and Problems"
    ]
  },
  {
    "id": "prob-399",
    "title": "Making a large island",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/making-a-large-island/",
    "striver_url": "https://takeuforward.org/data-structure/making-a-large-island-dsu-g-52/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "MinimumSpanningTree/Disjoint Set and Problems"
    ]
  },
  {
    "id": "prob-400",
    "title": "Swim in Rising Water",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/swim-in-rising-water/",
    "striver_url": "https://takeuforward.org/data-structure/swim-in-rising-water",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "MinimumSpanningTree/Disjoint Set and Problems"
    ]
  },
  {
    "id": "prob-401",
    "title": "Bridges in graph",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/critical-connections-in-a-network/discuss/382385/find-bridges-in-a-graph",
    "striver_url": "https://takeuforward.org/graph/bridges-in-graph-using-tarjans-algorithm-of-time-in-and-low-time-g-55/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Other Algorithms"
    ]
  },
  {
    "id": "prob-402",
    "title": "Articulation point in graph",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/articulation-point-in-graph-g-56/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Other Algorithms"
    ]
  },
  {
    "id": "prob-403",
    "title": "Kosaraju's algorithm",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/maximum-number-of-non-overlapping-substrings/discuss/766485/kosaraju-algorithm-on",
    "striver_url": "https://takeuforward.org/graph/strongly-connected-components-kosarajus-algorithm-g-54/",
    "striver_topic_id": "step-15",
    "tags": [
      "Graphs",
      "Other Algorithms"
    ]
  },
  {
    "id": "prob-404",
    "title": "Introduction to DP",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/dynamic-programming-introduction/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "Introduction to DP"
    ]
  },
  {
    "id": "prob-405",
    "title": "Climbing stairs",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/climbing-stairs/",
    "striver_url": "https://takeuforward.org/data-structure/dynamic-programming-climbing-stairs/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "1D DP"
    ]
  },
  {
    "id": "prob-406",
    "title": "Frog Jump",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/dynamic-programming-frog-jump-dp-3/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "1D DP"
    ]
  },
  {
    "id": "prob-407",
    "title": "Frog jump with K distances",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/dynamic-programming-frog-jump-with-k-distances-dp-4/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "1D DP"
    ]
  },
  {
    "id": "prob-408",
    "title": "Maximum sum of non adjacent elements",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/house-robber/",
    "striver_url": "https://takeuforward.org/data-structure/maximum-sum-of-non-adjacent-elements-dp-5/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "1D DP"
    ]
  },
  {
    "id": "prob-409",
    "title": "House robber",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/house-robber-ii/",
    "striver_url": "https://takeuforward.org/data-structure/dynamic-programming-house-robber-dp-6/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "1D DP"
    ]
  },
  {
    "id": "prob-410",
    "title": "Ninja's training",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/dynamic-programming-ninjas-training-dp-7/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "2D/3D DP and DP on Grids"
    ]
  },
  {
    "id": "prob-411",
    "title": "Grid Unique Paths : DP on Grids (DP8)",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/unique-paths/",
    "striver_url": "https://takeuforward.org/data-structure/grid-unique-paths-dp-on-grids-dp8/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "2D/3D DP and DP on Grids"
    ]
  },
  {
    "id": "prob-412",
    "title": "Unique paths II",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/unique-paths-ii/",
    "striver_url": "https://takeuforward.org/data-structure/grid-unique-paths-2-dp-9/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "2D/3D DP and DP on Grids"
    ]
  },
  {
    "id": "prob-413",
    "title": "Minimum Falling Path Sum",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/minimum-path-sum/",
    "striver_url": "https://takeuforward.org/data-structure/minimum-path-sum-in-a-grid-dp-10/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "2D/3D DP and DP on Grids"
    ]
  },
  {
    "id": "prob-414",
    "title": "Triangle",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/triangle/",
    "striver_url": "https://takeuforward.org/data-structure/minimum-path-sum-in-triangular-grid-dp-11/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "2D/3D DP and DP on Grids"
    ]
  },
  {
    "id": "prob-415",
    "title": "Ninja and his Friends",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/3-d-dp-ninja-and-his-friends-dp-13/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "2D/3D DP and DP on Grids"
    ]
  },
  {
    "id": "prob-416",
    "title": "Subset sum equal to target (DP- 14)",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/subset-sum-equal-to-target-dp-14/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on Subsequences"
    ]
  },
  {
    "id": "prob-417",
    "title": "Partition equal subset sum",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/partition-equal-subset-sum/",
    "striver_url": "https://takeuforward.org/data-structure/partition-equal-subset-sum-dp-15/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on Subsequences"
    ]
  },
  {
    "id": "prob-418",
    "title": "Partition a set into two subsets with minimum absolute sum difference",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/partition-array-into-two-arrays-to-minimize-sum-difference/",
    "striver_url": "https://takeuforward.org/data-structure/partition-set-into-2-subsets-with-min-absolute-sum-diff-dp-16/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on Subsequences"
    ]
  },
  {
    "id": "prob-419",
    "title": "Count subsets with sum K",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/count-subsets-with-sum-k-dp-17/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on Subsequences"
    ]
  },
  {
    "id": "prob-420",
    "title": "Count partitions with given difference",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/count-partitions-with-given-difference-dp-18/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on Subsequences"
    ]
  },
  {
    "id": "prob-421",
    "title": "Assign Cookies",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/assign-cookies/",
    "striver_url": "https://takeuforward.org/data-structure/assign-cookies",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on Subsequences"
    ]
  },
  {
    "id": "prob-422",
    "title": "Minimum Coins (DP - 20)",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/coin-change/",
    "striver_url": "https://takeuforward.org/data-structure/minimum-coins-dp-20/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on Subsequences"
    ]
  },
  {
    "id": "prob-423",
    "title": "Target sum",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/target-sum/",
    "striver_url": "https://takeuforward.org/data-structure/target-sum-dp-21/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on Subsequences"
    ]
  },
  {
    "id": "prob-424",
    "title": "Coin Change 2 (DP - 22)",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/coin-change-2/",
    "striver_url": "https://takeuforward.org/data-structure/coin-change-2-dp-22/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on Subsequences"
    ]
  },
  {
    "id": "prob-425",
    "title": "Unbounded knapsack",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/unbounded-knapsack-dp-23/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on Subsequences"
    ]
  },
  {
    "id": "prob-426",
    "title": "Rod Cutting Problem | (DP - 24)",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/rod-cutting-problem-dp-24/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on Subsequences"
    ]
  },
  {
    "id": "prob-427",
    "title": "Longest common subsequence",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/print-longest-common-subsequence-dp-26/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on Strings"
    ]
  },
  {
    "id": "prob-428",
    "title": "Print Longest Common Subsequence | (DP - 26)",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/print-longest-common-subsequence-dp-26/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on Strings"
    ]
  },
  {
    "id": "prob-429",
    "title": "Longest common substring",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/longest-common-substring-dp-27/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on Strings"
    ]
  },
  {
    "id": "prob-430",
    "title": "Longest palindromic subsequence",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/longest-palindromic-subsequence/",
    "striver_url": "https://takeuforward.org/data-structure/longest-palindromic-subsequence-dp-28/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on Strings"
    ]
  },
  {
    "id": "prob-431",
    "title": "Minimum insertions to make string palindrome | DP-29",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/minimum-insertion-steps-to-make-a-string-palindrome/",
    "striver_url": "https://takeuforward.org/data-structure/minimum-insertions-to-make-string-palindrome-dp-29/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on Strings"
    ]
  },
  {
    "id": "prob-432",
    "title": "Minimum insertions or deletions to convert string A to B",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/delete-operation-for-two-strings/",
    "striver_url": "https://takeuforward.org/data-structure/minimum-insertions-deletions-to-convert-string-dp-30/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on Strings"
    ]
  },
  {
    "id": "prob-433",
    "title": "Shortest common supersequence",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/shortest-common-supersequence/",
    "striver_url": "https://takeuforward.org/data-structure/shortest-common-supersequence-dp-31/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on Strings"
    ]
  },
  {
    "id": "prob-434",
    "title": "Distinct subsequences",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/distinct-subsequences/",
    "striver_url": "https://takeuforward.org/data-structure/distinct-subsequences-dp-32/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on Strings"
    ]
  },
  {
    "id": "prob-435",
    "title": "Edit distance",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/edit-distance/",
    "striver_url": "https://takeuforward.org/data-structure/edit-distance-dp-33/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on Strings"
    ]
  },
  {
    "id": "prob-436",
    "title": "Wildcard matching",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/wildcard-matching/",
    "striver_url": "https://takeuforward.org/data-structure/wildcard-matching-dp-34/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on Strings"
    ]
  },
  {
    "id": "prob-437",
    "title": "Best time to buy and sell stock",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
    "striver_url": "https://takeuforward.org/data-structure/stock-buy-and-sell/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on Stocks"
    ]
  },
  {
    "id": "prob-438",
    "title": "Best time to buy and sell stock II",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii/",
    "striver_url": "https://takeuforward.org/data-structure/buy-and-sell-stock-ii-dp-36/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on Stocks"
    ]
  },
  {
    "id": "prob-439",
    "title": "Best time to buy and sell stock III",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iii/description/",
    "striver_url": "https://takeuforward.org/data-structure/buy-and-sell-stock-iii-dp-37/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on Stocks"
    ]
  },
  {
    "id": "prob-440",
    "title": "Best time to buy and sell stock IV",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-iv/",
    "striver_url": "https://takeuforward.org/data-structure/buy-and-sell-stock-iv-dp-38/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on Stocks"
    ]
  },
  {
    "id": "prob-441",
    "title": "Best Time to Buy and Sell Stock with Cooldown",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/",
    "striver_url": "https://takeuforward.org/data-structure/buy-and-sell-stocks-with-cooldown-dp-39/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on Stocks"
    ]
  },
  {
    "id": "prob-442",
    "title": "Best time to buy and sell stock with transaction fees",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-transaction-fee/",
    "striver_url": "https://takeuforward.org/data-structure/buy-and-sell-stocks-with-transaction-fees-dp-40/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on Stocks"
    ]
  },
  {
    "id": "prob-443",
    "title": "Longest Increasing Subsequence",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/longest-increasing-subsequence-binary-search-dp-43/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on LIS"
    ]
  },
  {
    "id": "prob-444",
    "title": "Print Longest Increasing Subsequence",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/printing-longest-increasing-subsequence-dp-42/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on LIS"
    ]
  },
  {
    "id": "prob-445",
    "title": "Longest Increasing Subsequence |(DP-43)",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/longest-increasing-subsequence-binary-search-dp-43/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on LIS"
    ]
  },
  {
    "id": "prob-446",
    "title": "Largest Divisible Subset",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/largest-divisible-subset/",
    "striver_url": "https://takeuforward.org/data-structure/longest-divisible-subset-dp-44/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on LIS"
    ]
  },
  {
    "id": "prob-447",
    "title": "Longest String Chain",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/longest-string-chain/",
    "striver_url": "https://takeuforward.org/data-structure/longest-string-chain-dp-45/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on LIS"
    ]
  },
  {
    "id": "prob-448",
    "title": "Longest Bitonic Subsequence",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/longest-bitonic-subsequence-dp-46/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on LIS"
    ]
  },
  {
    "id": "prob-449",
    "title": "Number of Longest Increasing Subsequences",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/number-of-longest-increasing-subsequence/",
    "striver_url": "https://takeuforward.org/data-structure/number-of-longest-increasing-subsequences-dp-47/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on LIS"
    ]
  },
  {
    "id": "prob-450",
    "title": "Matrix chain multiplication",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/dynamic-programming/matrix-chain-multiplication-dp-48/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "MCM DP | Partition DP"
    ]
  },
  {
    "id": "prob-451",
    "title": "Matrix Chain Multiplication | Bottom-Up|(DP-49)",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/matrix-chain-multiplication-tabulation-method-dp-49/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "MCM DP | Partition DP"
    ]
  },
  {
    "id": "prob-452",
    "title": "Minimum cost to cut the stick",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/minimum-cost-to-cut-a-stick/",
    "striver_url": "https://takeuforward.org/data-structure/minimum-cost-to-cut-the-stick-dp-50/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "MCM DP | Partition DP"
    ]
  },
  {
    "id": "prob-453",
    "title": "Burst balloons",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/burst-balloons/",
    "striver_url": "https://takeuforward.org/data-structure/burst-balloons-partition-dp-dp-51/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "MCM DP | Partition DP"
    ]
  },
  {
    "id": "prob-454",
    "title": "Different Ways to Evaluate a Boolean Expression",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/parsing-a-boolean-expression/",
    "striver_url": "https://takeuforward.org/data-structure/evaluate-boolean-expression-to-true-partition-dp-dp-52/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "MCM DP | Partition DP"
    ]
  },
  {
    "id": "prob-455",
    "title": "Palindrome partitioning II",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/palindrome-partitioning-ii/",
    "striver_url": "https://takeuforward.org/data-structure/palindrome-partitioning-ii-front-partition-dp-53/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "MCM DP | Partition DP"
    ]
  },
  {
    "id": "prob-456",
    "title": "Partition Array for Maximum Sum",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/partition-array-for-maximum-sum/",
    "striver_url": "https://takeuforward.org/data-structure/partition-array-for-maximum-sum-front-partition-dp-54/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "MCM DP | Partition DP"
    ]
  },
  {
    "id": "prob-457",
    "title": "Maximum Rectangle Area with all 1's|(DP-55)",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/maximal-rectangle/",
    "striver_url": "https://takeuforward.org/data-structure/maximum-rectangle-area-with-all-1s-dp-on-rectangles-dp-55/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on Squares"
    ]
  },
  {
    "id": "prob-458",
    "title": "Count Square Submatrices with All Ones|(DP-56)",
    "platform": "LeetCode",
    "difficulty": "Easy",
    "leetcode_url": "https://leetcode.com/problems/count-square-submatrices-with-all-ones/",
    "striver_url": "https://takeuforward.org/data-structure/count-square-submatrices-with-all-1s-dp-on-rectangles-dp-56/",
    "striver_topic_id": "step-16",
    "tags": [
      "Dynamic Programming",
      "DP on Squares"
    ]
  },
  {
    "id": "prob-459",
    "title": "Trie Implementation and Operations",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/implement-trie-prefix-tree/",
    "striver_url": "https://takeuforward.org/data-structure/implement-trie-1/",
    "striver_topic_id": "step-17",
    "tags": [
      "Tries",
      "Theory"
    ]
  },
  {
    "id": "prob-460",
    "title": "Trie Implementation and Advanced Operations",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/implement-trie-ii/",
    "striver_topic_id": "step-17",
    "tags": [
      "Tries",
      "Problems"
    ]
  },
  {
    "id": "prob-461",
    "title": "Longest Word with All Prefixes",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": null,
    "striver_topic_id": "step-17",
    "tags": [
      "Tries",
      "Problems"
    ]
  },
  {
    "id": "prob-462",
    "title": "Number of distinct substrings in a string",
    "platform": "Take U Forward",
    "difficulty": "Medium",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/number-of-distinct-substrings-in-a-string-using-trie/",
    "striver_topic_id": "step-17",
    "tags": [
      "Tries",
      "Problems"
    ]
  },
  {
    "id": "prob-463",
    "title": "Bit PreRequisites for TRIE Problems",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": null,
    "striver_topic_id": "step-17",
    "tags": [
      "Tries",
      "Problems"
    ]
  },
  {
    "id": "prob-464",
    "title": "Maximum XOR of two numbers in an array",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/",
    "striver_url": "https://takeuforward.org/data-structure/maximum-xor-of-two-numbers-in-an-array/",
    "striver_topic_id": "step-17",
    "tags": [
      "Tries",
      "Problems"
    ]
  },
  {
    "id": "prob-465",
    "title": "Maximum Xor with an element from an array",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/maximum-xor-with-an-element-from-array/",
    "striver_url": "https://takeuforward.org/trie/maximum-xor-queries-trie/",
    "striver_topic_id": "step-17",
    "tags": [
      "Tries",
      "Problems"
    ]
  },
  {
    "id": "prob-466",
    "title": "Minimum number of bracket reversals to make an expression balanced",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/",
    "striver_url": "https://takeuforward.org/data-structure/minimum-number-of-bracket-reversals-needed-to-make-an-expression-balanced",
    "striver_topic_id": "step-5",
    "tags": [
      "Strings (Basic and Medium)",
      "Hard Problems"
    ]
  },
  {
    "id": "prob-467",
    "title": "Count and say",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/count-and-say/",
    "striver_url": "https://takeuforward.org/data-structure/count-and-say",
    "striver_topic_id": "step-5",
    "tags": [
      "Strings (Basic and Medium)",
      "Hard Problems"
    ]
  },
  {
    "id": "prob-468",
    "title": "Hashing In Strings | Theory",
    "platform": "Take U Forward",
    "difficulty": "Easy",
    "leetcode_url": null,
    "striver_url": "https://takeuforward.org/data-structure/hashing-in-strings",
    "striver_topic_id": "step-5",
    "tags": [
      "Strings (Basic and Medium)",
      "Hard Problems"
    ]
  },
  {
    "id": "prob-469",
    "title": "Rabin Karp Algorithm",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/repeated-string-match/discuss/416144/Rabin-Karp-algorithm-C%2B%2B-implementation",
    "striver_url": null,
    "striver_topic_id": "step-5",
    "tags": [
      "Strings (Basic and Medium)",
      "Hard Problems"
    ]
  },
  {
    "id": "prob-470",
    "title": "Z function",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": null,
    "striver_topic_id": "step-5",
    "tags": [
      "Strings (Basic and Medium)",
      "Hard Problems"
    ]
  },
  {
    "id": "prob-471",
    "title": "KMP Algorithm or LPS array",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/implement-strstr/",
    "striver_url": "https://takeuforward.org/data-structure/kmp-algorithm-or-lps-array",
    "striver_topic_id": "step-5",
    "tags": [
      "Strings (Basic and Medium)",
      "Hard Problems"
    ]
  },
  {
    "id": "prob-472",
    "title": "Shortest Palindrome",
    "platform": "Take U Forward",
    "difficulty": "Hard",
    "leetcode_url": null,
    "striver_url": null,
    "striver_topic_id": "step-5",
    "tags": [
      "Strings (Basic and Medium)",
      "Hard Problems"
    ]
  },
  {
    "id": "prob-473",
    "title": "Longest happy prefix",
    "platform": "LeetCode",
    "difficulty": "Hard",
    "leetcode_url": "https://leetcode.com/problems/longest-happy-prefix/",
    "striver_url": "https://takeuforward.org/data-structure/longest-happy-prefix",
    "striver_topic_id": "step-5",
    "tags": [
      "Strings (Basic and Medium)",
      "Hard Problems"
    ]
  },
  {
    "id": "prob-474",
    "title": "Count Palindromic Subsequences",
    "platform": "LeetCode",
    "difficulty": "Medium",
    "leetcode_url": "https://leetcode.com/problems/count-palindromic-subsequences/",
    "striver_url": null,
    "striver_topic_id": "step-5",
    "tags": [
      "Strings (Basic and Medium)",
      "Hard Problems"
    ]
  }
];
const SEED_STRIVER_PROBLEMS = [
  {
    "id": "sp-1",
    "topic_id": "step-1",
    "problem_id": "prob-1",
    "sub_topic": "Things to Know in C++/Java/Python or any language",
    "order_index": 1
  },
  {
    "id": "sp-2",
    "topic_id": "step-1",
    "problem_id": "prob-2",
    "sub_topic": "Things to Know in C++/Java/Python or any language",
    "order_index": 2
  },
  {
    "id": "sp-3",
    "topic_id": "step-1",
    "problem_id": "prob-3",
    "sub_topic": "Things to Know in C++/Java/Python or any language",
    "order_index": 3
  },
  {
    "id": "sp-4",
    "topic_id": "step-1",
    "problem_id": "prob-4",
    "sub_topic": "Things to Know in C++/Java/Python or any language",
    "order_index": 4
  },
  {
    "id": "sp-5",
    "topic_id": "step-1",
    "problem_id": "prob-5",
    "sub_topic": "Things to Know in C++/Java/Python or any language",
    "order_index": 5
  },
  {
    "id": "sp-6",
    "topic_id": "step-1",
    "problem_id": "prob-6",
    "sub_topic": "Things to Know in C++/Java/Python or any language",
    "order_index": 6
  },
  {
    "id": "sp-7",
    "topic_id": "step-1",
    "problem_id": "prob-7",
    "sub_topic": "Things to Know in C++/Java/Python or any language",
    "order_index": 7
  },
  {
    "id": "sp-8",
    "topic_id": "step-1",
    "problem_id": "prob-8",
    "sub_topic": "Things to Know in C++/Java/Python or any language",
    "order_index": 8
  },
  {
    "id": "sp-9",
    "topic_id": "step-1",
    "problem_id": "prob-9",
    "sub_topic": "Things to Know in C++/Java/Python or any language",
    "order_index": 9
  },
  {
    "id": "sp-10",
    "topic_id": "step-1",
    "problem_id": "prob-10",
    "sub_topic": "Build-up Logical Thinking",
    "order_index": 10
  },
  {
    "id": "sp-11",
    "topic_id": "step-1",
    "problem_id": "prob-11",
    "sub_topic": "Build-up Logical Thinking",
    "order_index": 11
  },
  {
    "id": "sp-12",
    "topic_id": "step-1",
    "problem_id": "prob-12",
    "sub_topic": "Patterns",
    "order_index": 12
  },
  {
    "id": "sp-13",
    "topic_id": "step-1",
    "problem_id": "prob-13",
    "sub_topic": "Patterns",
    "order_index": 13
  },
  {
    "id": "sp-14",
    "topic_id": "step-1",
    "problem_id": "prob-14",
    "sub_topic": "Patterns",
    "order_index": 14
  },
  {
    "id": "sp-15",
    "topic_id": "step-1",
    "problem_id": "prob-15",
    "sub_topic": "Patterns",
    "order_index": 15
  },
  {
    "id": "sp-16",
    "topic_id": "step-1",
    "problem_id": "prob-16",
    "sub_topic": "Patterns",
    "order_index": 16
  },
  {
    "id": "sp-17",
    "topic_id": "step-1",
    "problem_id": "prob-17",
    "sub_topic": "Patterns",
    "order_index": 17
  },
  {
    "id": "sp-18",
    "topic_id": "step-1",
    "problem_id": "prob-18",
    "sub_topic": "Patterns",
    "order_index": 18
  },
  {
    "id": "sp-19",
    "topic_id": "step-1",
    "problem_id": "prob-19",
    "sub_topic": "Patterns",
    "order_index": 19
  },
  {
    "id": "sp-20",
    "topic_id": "step-1",
    "problem_id": "prob-20",
    "sub_topic": "Patterns",
    "order_index": 20
  },
  {
    "id": "sp-21",
    "topic_id": "step-1",
    "problem_id": "prob-21",
    "sub_topic": "Patterns",
    "order_index": 21
  },
  {
    "id": "sp-22",
    "topic_id": "step-1",
    "problem_id": "prob-22",
    "sub_topic": "Patterns",
    "order_index": 22
  },
  {
    "id": "sp-23",
    "topic_id": "step-1",
    "problem_id": "prob-23",
    "sub_topic": "Patterns",
    "order_index": 23
  },
  {
    "id": "sp-24",
    "topic_id": "step-1",
    "problem_id": "prob-24",
    "sub_topic": "Patterns",
    "order_index": 24
  },
  {
    "id": "sp-25",
    "topic_id": "step-1",
    "problem_id": "prob-25",
    "sub_topic": "Patterns",
    "order_index": 25
  },
  {
    "id": "sp-26",
    "topic_id": "step-1",
    "problem_id": "prob-26",
    "sub_topic": "Patterns",
    "order_index": 26
  },
  {
    "id": "sp-27",
    "topic_id": "step-1",
    "problem_id": "prob-27",
    "sub_topic": "Patterns",
    "order_index": 27
  },
  {
    "id": "sp-28",
    "topic_id": "step-1",
    "problem_id": "prob-28",
    "sub_topic": "Patterns",
    "order_index": 28
  },
  {
    "id": "sp-29",
    "topic_id": "step-1",
    "problem_id": "prob-29",
    "sub_topic": "Patterns",
    "order_index": 29
  },
  {
    "id": "sp-30",
    "topic_id": "step-1",
    "problem_id": "prob-30",
    "sub_topic": "Patterns",
    "order_index": 30
  },
  {
    "id": "sp-31",
    "topic_id": "step-1",
    "problem_id": "prob-31",
    "sub_topic": "Patterns",
    "order_index": 31
  },
  {
    "id": "sp-32",
    "topic_id": "step-1",
    "problem_id": "prob-32",
    "sub_topic": "Patterns",
    "order_index": 32
  },
  {
    "id": "sp-33",
    "topic_id": "step-1",
    "problem_id": "prob-33",
    "sub_topic": "Patterns",
    "order_index": 33
  },
  {
    "id": "sp-34",
    "topic_id": "step-1",
    "problem_id": "prob-34",
    "sub_topic": "Learn STL/Java-Collections or similar thing in your             language",
    "order_index": 34
  },
  {
    "id": "sp-35",
    "topic_id": "step-1",
    "problem_id": "prob-35",
    "sub_topic": "Learn STL/Java-Collections or similar thing in your             language",
    "order_index": 35
  },
  {
    "id": "sp-36",
    "topic_id": "step-1",
    "problem_id": "prob-36",
    "sub_topic": "Know Basic Maths",
    "order_index": 36
  },
  {
    "id": "sp-37",
    "topic_id": "step-1",
    "problem_id": "prob-37",
    "sub_topic": "Know Basic Maths",
    "order_index": 37
  },
  {
    "id": "sp-38",
    "topic_id": "step-1",
    "problem_id": "prob-38",
    "sub_topic": "Know Basic Maths",
    "order_index": 38
  },
  {
    "id": "sp-39",
    "topic_id": "step-1",
    "problem_id": "prob-39",
    "sub_topic": "Know Basic Maths",
    "order_index": 39
  },
  {
    "id": "sp-40",
    "topic_id": "step-1",
    "problem_id": "prob-40",
    "sub_topic": "Know Basic Maths",
    "order_index": 40
  },
  {
    "id": "sp-41",
    "topic_id": "step-1",
    "problem_id": "prob-41",
    "sub_topic": "Know Basic Maths",
    "order_index": 41
  },
  {
    "id": "sp-42",
    "topic_id": "step-1",
    "problem_id": "prob-42",
    "sub_topic": "Know Basic Maths",
    "order_index": 42
  },
  {
    "id": "sp-43",
    "topic_id": "step-1",
    "problem_id": "prob-43",
    "sub_topic": "Learn Basic Recursion",
    "order_index": 43
  },
  {
    "id": "sp-44",
    "topic_id": "step-1",
    "problem_id": "prob-44",
    "sub_topic": "Learn Basic Recursion",
    "order_index": 44
  },
  {
    "id": "sp-45",
    "topic_id": "step-1",
    "problem_id": "prob-45",
    "sub_topic": "Learn Basic Recursion",
    "order_index": 45
  },
  {
    "id": "sp-46",
    "topic_id": "step-1",
    "problem_id": "prob-46",
    "sub_topic": "Learn Basic Recursion",
    "order_index": 46
  },
  {
    "id": "sp-47",
    "topic_id": "step-1",
    "problem_id": "prob-47",
    "sub_topic": "Learn Basic Recursion",
    "order_index": 47
  },
  {
    "id": "sp-48",
    "topic_id": "step-1",
    "problem_id": "prob-48",
    "sub_topic": "Learn Basic Recursion",
    "order_index": 48
  },
  {
    "id": "sp-49",
    "topic_id": "step-1",
    "problem_id": "prob-49",
    "sub_topic": "Learn Basic Recursion",
    "order_index": 49
  },
  {
    "id": "sp-50",
    "topic_id": "step-1",
    "problem_id": "prob-50",
    "sub_topic": "Learn Basic Recursion",
    "order_index": 50
  },
  {
    "id": "sp-51",
    "topic_id": "step-1",
    "problem_id": "prob-51",
    "sub_topic": "Learn Basic Recursion",
    "order_index": 51
  },
  {
    "id": "sp-52",
    "topic_id": "step-1",
    "problem_id": "prob-52",
    "sub_topic": "Learn Basic Hashing",
    "order_index": 52
  },
  {
    "id": "sp-53",
    "topic_id": "step-1",
    "problem_id": "prob-53",
    "sub_topic": "Learn Basic Hashing",
    "order_index": 53
  },
  {
    "id": "sp-54",
    "topic_id": "step-1",
    "problem_id": "prob-54",
    "sub_topic": "Learn Basic Hashing",
    "order_index": 54
  },
  {
    "id": "sp-55",
    "topic_id": "step-2",
    "problem_id": "prob-55",
    "sub_topic": "Sorting-I",
    "order_index": 55
  },
  {
    "id": "sp-56",
    "topic_id": "step-2",
    "problem_id": "prob-56",
    "sub_topic": "Sorting-I",
    "order_index": 56
  },
  {
    "id": "sp-57",
    "topic_id": "step-2",
    "problem_id": "prob-57",
    "sub_topic": "Sorting-I",
    "order_index": 57
  },
  {
    "id": "sp-58",
    "topic_id": "step-2",
    "problem_id": "prob-58",
    "sub_topic": "Sorting-II",
    "order_index": 58
  },
  {
    "id": "sp-59",
    "topic_id": "step-2",
    "problem_id": "prob-59",
    "sub_topic": "Sorting-II",
    "order_index": 59
  },
  {
    "id": "sp-60",
    "topic_id": "step-2",
    "problem_id": "prob-60",
    "sub_topic": "Sorting-II",
    "order_index": 60
  },
  {
    "id": "sp-61",
    "topic_id": "step-2",
    "problem_id": "prob-61",
    "sub_topic": "Sorting-II",
    "order_index": 61
  },
  {
    "id": "sp-62",
    "topic_id": "step-3",
    "problem_id": "prob-62",
    "sub_topic": "Easy",
    "order_index": 62
  },
  {
    "id": "sp-63",
    "topic_id": "step-3",
    "problem_id": "prob-63",
    "sub_topic": "Easy",
    "order_index": 63
  },
  {
    "id": "sp-64",
    "topic_id": "step-3",
    "problem_id": "prob-64",
    "sub_topic": "Easy",
    "order_index": 64
  },
  {
    "id": "sp-65",
    "topic_id": "step-3",
    "problem_id": "prob-65",
    "sub_topic": "Easy",
    "order_index": 65
  },
  {
    "id": "sp-66",
    "topic_id": "step-3",
    "problem_id": "prob-66",
    "sub_topic": "Easy",
    "order_index": 66
  },
  {
    "id": "sp-67",
    "topic_id": "step-3",
    "problem_id": "prob-67",
    "sub_topic": "Easy",
    "order_index": 67
  },
  {
    "id": "sp-68",
    "topic_id": "step-3",
    "problem_id": "prob-68",
    "sub_topic": "Easy",
    "order_index": 68
  },
  {
    "id": "sp-69",
    "topic_id": "step-3",
    "problem_id": "prob-69",
    "sub_topic": "Easy",
    "order_index": 69
  },
  {
    "id": "sp-70",
    "topic_id": "step-3",
    "problem_id": "prob-70",
    "sub_topic": "Easy",
    "order_index": 70
  },
  {
    "id": "sp-71",
    "topic_id": "step-3",
    "problem_id": "prob-71",
    "sub_topic": "Easy",
    "order_index": 71
  },
  {
    "id": "sp-72",
    "topic_id": "step-3",
    "problem_id": "prob-72",
    "sub_topic": "Easy",
    "order_index": 72
  },
  {
    "id": "sp-73",
    "topic_id": "step-3",
    "problem_id": "prob-73",
    "sub_topic": "Easy",
    "order_index": 73
  },
  {
    "id": "sp-74",
    "topic_id": "step-3",
    "problem_id": "prob-74",
    "sub_topic": "Easy",
    "order_index": 74
  },
  {
    "id": "sp-75",
    "topic_id": "step-3",
    "problem_id": "prob-75",
    "sub_topic": "Easy",
    "order_index": 75
  },
  {
    "id": "sp-76",
    "topic_id": "step-3",
    "problem_id": "prob-76",
    "sub_topic": "Medium",
    "order_index": 76
  },
  {
    "id": "sp-77",
    "topic_id": "step-3",
    "problem_id": "prob-77",
    "sub_topic": "Medium",
    "order_index": 77
  },
  {
    "id": "sp-78",
    "topic_id": "step-3",
    "problem_id": "prob-78",
    "sub_topic": "Medium",
    "order_index": 78
  },
  {
    "id": "sp-79",
    "topic_id": "step-3",
    "problem_id": "prob-79",
    "sub_topic": "Medium",
    "order_index": 79
  },
  {
    "id": "sp-80",
    "topic_id": "step-3",
    "problem_id": "prob-80",
    "sub_topic": "Medium",
    "order_index": 80
  },
  {
    "id": "sp-81",
    "topic_id": "step-3",
    "problem_id": "prob-81",
    "sub_topic": "Medium",
    "order_index": 81
  },
  {
    "id": "sp-82",
    "topic_id": "step-3",
    "problem_id": "prob-82",
    "sub_topic": "Medium",
    "order_index": 82
  },
  {
    "id": "sp-83",
    "topic_id": "step-3",
    "problem_id": "prob-83",
    "sub_topic": "Medium",
    "order_index": 83
  },
  {
    "id": "sp-84",
    "topic_id": "step-3",
    "problem_id": "prob-84",
    "sub_topic": "Medium",
    "order_index": 84
  },
  {
    "id": "sp-85",
    "topic_id": "step-3",
    "problem_id": "prob-85",
    "sub_topic": "Medium",
    "order_index": 85
  },
  {
    "id": "sp-86",
    "topic_id": "step-3",
    "problem_id": "prob-86",
    "sub_topic": "Medium",
    "order_index": 86
  },
  {
    "id": "sp-87",
    "topic_id": "step-3",
    "problem_id": "prob-87",
    "sub_topic": "Medium",
    "order_index": 87
  },
  {
    "id": "sp-88",
    "topic_id": "step-3",
    "problem_id": "prob-88",
    "sub_topic": "Medium",
    "order_index": 88
  },
  {
    "id": "sp-89",
    "topic_id": "step-3",
    "problem_id": "prob-89",
    "sub_topic": "Medium",
    "order_index": 89
  },
  {
    "id": "sp-90",
    "topic_id": "step-3",
    "problem_id": "prob-90",
    "sub_topic": "Hard",
    "order_index": 90
  },
  {
    "id": "sp-91",
    "topic_id": "step-3",
    "problem_id": "prob-91",
    "sub_topic": "Hard",
    "order_index": 91
  },
  {
    "id": "sp-92",
    "topic_id": "step-3",
    "problem_id": "prob-92",
    "sub_topic": "Hard",
    "order_index": 92
  },
  {
    "id": "sp-93",
    "topic_id": "step-3",
    "problem_id": "prob-93",
    "sub_topic": "Hard",
    "order_index": 93
  },
  {
    "id": "sp-94",
    "topic_id": "step-3",
    "problem_id": "prob-94",
    "sub_topic": "Hard",
    "order_index": 94
  },
  {
    "id": "sp-95",
    "topic_id": "step-3",
    "problem_id": "prob-95",
    "sub_topic": "Hard",
    "order_index": 95
  },
  {
    "id": "sp-96",
    "topic_id": "step-3",
    "problem_id": "prob-96",
    "sub_topic": "Hard",
    "order_index": 96
  },
  {
    "id": "sp-97",
    "topic_id": "step-3",
    "problem_id": "prob-97",
    "sub_topic": "Hard",
    "order_index": 97
  },
  {
    "id": "sp-98",
    "topic_id": "step-3",
    "problem_id": "prob-98",
    "sub_topic": "Hard",
    "order_index": 98
  },
  {
    "id": "sp-99",
    "topic_id": "step-3",
    "problem_id": "prob-99",
    "sub_topic": "Hard",
    "order_index": 99
  },
  {
    "id": "sp-100",
    "topic_id": "step-3",
    "problem_id": "prob-100",
    "sub_topic": "Hard",
    "order_index": 100
  },
  {
    "id": "sp-101",
    "topic_id": "step-3",
    "problem_id": "prob-101",
    "sub_topic": "Hard",
    "order_index": 101
  },
  {
    "id": "sp-102",
    "topic_id": "step-4",
    "problem_id": "prob-102",
    "sub_topic": "BS on 1D Arrays",
    "order_index": 102
  },
  {
    "id": "sp-103",
    "topic_id": "step-4",
    "problem_id": "prob-103",
    "sub_topic": "BS on 1D Arrays",
    "order_index": 103
  },
  {
    "id": "sp-104",
    "topic_id": "step-4",
    "problem_id": "prob-104",
    "sub_topic": "BS on 1D Arrays",
    "order_index": 104
  },
  {
    "id": "sp-105",
    "topic_id": "step-4",
    "problem_id": "prob-105",
    "sub_topic": "BS on 1D Arrays",
    "order_index": 105
  },
  {
    "id": "sp-106",
    "topic_id": "step-4",
    "problem_id": "prob-106",
    "sub_topic": "BS on 1D Arrays",
    "order_index": 106
  },
  {
    "id": "sp-107",
    "topic_id": "step-4",
    "problem_id": "prob-107",
    "sub_topic": "BS on 1D Arrays",
    "order_index": 107
  },
  {
    "id": "sp-108",
    "topic_id": "step-4",
    "problem_id": "prob-108",
    "sub_topic": "BS on 1D Arrays",
    "order_index": 108
  },
  {
    "id": "sp-109",
    "topic_id": "step-4",
    "problem_id": "prob-109",
    "sub_topic": "BS on 1D Arrays",
    "order_index": 109
  },
  {
    "id": "sp-110",
    "topic_id": "step-4",
    "problem_id": "prob-110",
    "sub_topic": "BS on 1D Arrays",
    "order_index": 110
  },
  {
    "id": "sp-111",
    "topic_id": "step-4",
    "problem_id": "prob-111",
    "sub_topic": "BS on 1D Arrays",
    "order_index": 111
  },
  {
    "id": "sp-112",
    "topic_id": "step-4",
    "problem_id": "prob-112",
    "sub_topic": "BS on 1D Arrays",
    "order_index": 112
  },
  {
    "id": "sp-113",
    "topic_id": "step-4",
    "problem_id": "prob-113",
    "sub_topic": "BS on 1D Arrays",
    "order_index": 113
  },
  {
    "id": "sp-114",
    "topic_id": "step-4",
    "problem_id": "prob-114",
    "sub_topic": "BS on 1D Arrays",
    "order_index": 114
  },
  {
    "id": "sp-115",
    "topic_id": "step-4",
    "problem_id": "prob-115",
    "sub_topic": "BS on Answers",
    "order_index": 115
  },
  {
    "id": "sp-116",
    "topic_id": "step-4",
    "problem_id": "prob-116",
    "sub_topic": "BS on Answers",
    "order_index": 116
  },
  {
    "id": "sp-117",
    "topic_id": "step-4",
    "problem_id": "prob-117",
    "sub_topic": "BS on Answers",
    "order_index": 117
  },
  {
    "id": "sp-118",
    "topic_id": "step-4",
    "problem_id": "prob-118",
    "sub_topic": "BS on Answers",
    "order_index": 118
  },
  {
    "id": "sp-119",
    "topic_id": "step-4",
    "problem_id": "prob-119",
    "sub_topic": "BS on Answers",
    "order_index": 119
  },
  {
    "id": "sp-120",
    "topic_id": "step-4",
    "problem_id": "prob-120",
    "sub_topic": "BS on Answers",
    "order_index": 120
  },
  {
    "id": "sp-121",
    "topic_id": "step-4",
    "problem_id": "prob-121",
    "sub_topic": "BS on Answers",
    "order_index": 121
  },
  {
    "id": "sp-122",
    "topic_id": "step-4",
    "problem_id": "prob-122",
    "sub_topic": "BS on Answers",
    "order_index": 122
  },
  {
    "id": "sp-123",
    "topic_id": "step-4",
    "problem_id": "prob-123",
    "sub_topic": "BS on Answers",
    "order_index": 123
  },
  {
    "id": "sp-124",
    "topic_id": "step-4",
    "problem_id": "prob-124",
    "sub_topic": "BS on Answers",
    "order_index": 124
  },
  {
    "id": "sp-125",
    "topic_id": "step-4",
    "problem_id": "prob-125",
    "sub_topic": "BS on Answers",
    "order_index": 125
  },
  {
    "id": "sp-126",
    "topic_id": "step-4",
    "problem_id": "prob-126",
    "sub_topic": "BS on Answers",
    "order_index": 126
  },
  {
    "id": "sp-127",
    "topic_id": "step-4",
    "problem_id": "prob-127",
    "sub_topic": "BS on Answers",
    "order_index": 127
  },
  {
    "id": "sp-128",
    "topic_id": "step-4",
    "problem_id": "prob-128",
    "sub_topic": "BS on Answers",
    "order_index": 128
  },
  {
    "id": "sp-129",
    "topic_id": "step-4",
    "problem_id": "prob-129",
    "sub_topic": "BS on 2D Arrays",
    "order_index": 129
  },
  {
    "id": "sp-130",
    "topic_id": "step-4",
    "problem_id": "prob-130",
    "sub_topic": "BS on 2D Arrays",
    "order_index": 130
  },
  {
    "id": "sp-131",
    "topic_id": "step-4",
    "problem_id": "prob-131",
    "sub_topic": "BS on 2D Arrays",
    "order_index": 131
  },
  {
    "id": "sp-132",
    "topic_id": "step-4",
    "problem_id": "prob-132",
    "sub_topic": "BS on 2D Arrays",
    "order_index": 132
  },
  {
    "id": "sp-133",
    "topic_id": "step-4",
    "problem_id": "prob-133",
    "sub_topic": "BS on 2D Arrays",
    "order_index": 133
  },
  {
    "id": "sp-134",
    "topic_id": "step-1",
    "problem_id": "prob-134",
    "sub_topic": "Basic and Easy String Problems",
    "order_index": 134
  },
  {
    "id": "sp-135",
    "topic_id": "step-1",
    "problem_id": "prob-135",
    "sub_topic": "Basic and Easy String Problems",
    "order_index": 135
  },
  {
    "id": "sp-136",
    "topic_id": "step-1",
    "problem_id": "prob-136",
    "sub_topic": "Basic and Easy String Problems",
    "order_index": 136
  },
  {
    "id": "sp-137",
    "topic_id": "step-1",
    "problem_id": "prob-137",
    "sub_topic": "Basic and Easy String Problems",
    "order_index": 137
  },
  {
    "id": "sp-138",
    "topic_id": "step-1",
    "problem_id": "prob-138",
    "sub_topic": "Basic and Easy String Problems",
    "order_index": 138
  },
  {
    "id": "sp-139",
    "topic_id": "step-1",
    "problem_id": "prob-139",
    "sub_topic": "Basic and Easy String Problems",
    "order_index": 139
  },
  {
    "id": "sp-140",
    "topic_id": "step-1",
    "problem_id": "prob-140",
    "sub_topic": "Basic and Easy String Problems",
    "order_index": 140
  },
  {
    "id": "sp-141",
    "topic_id": "step-1",
    "problem_id": "prob-141",
    "sub_topic": "Medium String Problems",
    "order_index": 141
  },
  {
    "id": "sp-142",
    "topic_id": "step-1",
    "problem_id": "prob-142",
    "sub_topic": "Medium String Problems",
    "order_index": 142
  },
  {
    "id": "sp-143",
    "topic_id": "step-1",
    "problem_id": "prob-143",
    "sub_topic": "Medium String Problems",
    "order_index": 143
  },
  {
    "id": "sp-144",
    "topic_id": "step-1",
    "problem_id": "prob-144",
    "sub_topic": "Medium String Problems",
    "order_index": 144
  },
  {
    "id": "sp-145",
    "topic_id": "step-1",
    "problem_id": "prob-145",
    "sub_topic": "Medium String Problems",
    "order_index": 145
  },
  {
    "id": "sp-146",
    "topic_id": "step-1",
    "problem_id": "prob-146",
    "sub_topic": "Medium String Problems",
    "order_index": 146
  },
  {
    "id": "sp-147",
    "topic_id": "step-1",
    "problem_id": "prob-147",
    "sub_topic": "Medium String Problems",
    "order_index": 147
  },
  {
    "id": "sp-148",
    "topic_id": "step-1",
    "problem_id": "prob-148",
    "sub_topic": "Medium String Problems",
    "order_index": 148
  },
  {
    "id": "sp-149",
    "topic_id": "step-6",
    "problem_id": "prob-149",
    "sub_topic": "Learn 1D LinkedList",
    "order_index": 149
  },
  {
    "id": "sp-150",
    "topic_id": "step-6",
    "problem_id": "prob-150",
    "sub_topic": "Learn 1D LinkedList",
    "order_index": 150
  },
  {
    "id": "sp-151",
    "topic_id": "step-6",
    "problem_id": "prob-151",
    "sub_topic": "Learn 1D LinkedList",
    "order_index": 151
  },
  {
    "id": "sp-152",
    "topic_id": "step-6",
    "problem_id": "prob-152",
    "sub_topic": "Learn 1D LinkedList",
    "order_index": 152
  },
  {
    "id": "sp-153",
    "topic_id": "step-6",
    "problem_id": "prob-153",
    "sub_topic": "Learn 1D LinkedList",
    "order_index": 153
  },
  {
    "id": "sp-154",
    "topic_id": "step-6",
    "problem_id": "prob-154",
    "sub_topic": "Learn Doubly LinkedList",
    "order_index": 154
  },
  {
    "id": "sp-155",
    "topic_id": "step-6",
    "problem_id": "prob-155",
    "sub_topic": "Learn Doubly LinkedList",
    "order_index": 155
  },
  {
    "id": "sp-156",
    "topic_id": "step-6",
    "problem_id": "prob-156",
    "sub_topic": "Learn Doubly LinkedList",
    "order_index": 156
  },
  {
    "id": "sp-157",
    "topic_id": "step-6",
    "problem_id": "prob-157",
    "sub_topic": "Learn Doubly LinkedList",
    "order_index": 157
  },
  {
    "id": "sp-158",
    "topic_id": "step-6",
    "problem_id": "prob-158",
    "sub_topic": "Medium Problems of LL",
    "order_index": 158
  },
  {
    "id": "sp-159",
    "topic_id": "step-6",
    "problem_id": "prob-159",
    "sub_topic": "Medium Problems of LL",
    "order_index": 159
  },
  {
    "id": "sp-160",
    "topic_id": "step-6",
    "problem_id": "prob-160",
    "sub_topic": "Medium Problems of LL",
    "order_index": 160
  },
  {
    "id": "sp-161",
    "topic_id": "step-6",
    "problem_id": "prob-161",
    "sub_topic": "Medium Problems of LL",
    "order_index": 161
  },
  {
    "id": "sp-162",
    "topic_id": "step-6",
    "problem_id": "prob-162",
    "sub_topic": "Medium Problems of LL",
    "order_index": 162
  },
  {
    "id": "sp-163",
    "topic_id": "step-6",
    "problem_id": "prob-163",
    "sub_topic": "Medium Problems of LL",
    "order_index": 163
  },
  {
    "id": "sp-164",
    "topic_id": "step-6",
    "problem_id": "prob-164",
    "sub_topic": "Medium Problems of LL",
    "order_index": 164
  },
  {
    "id": "sp-165",
    "topic_id": "step-6",
    "problem_id": "prob-165",
    "sub_topic": "Medium Problems of LL",
    "order_index": 165
  },
  {
    "id": "sp-166",
    "topic_id": "step-6",
    "problem_id": "prob-166",
    "sub_topic": "Medium Problems of LL",
    "order_index": 166
  },
  {
    "id": "sp-167",
    "topic_id": "step-6",
    "problem_id": "prob-167",
    "sub_topic": "Medium Problems of LL",
    "order_index": 167
  },
  {
    "id": "sp-168",
    "topic_id": "step-6",
    "problem_id": "prob-168",
    "sub_topic": "Medium Problems of LL",
    "order_index": 168
  },
  {
    "id": "sp-169",
    "topic_id": "step-6",
    "problem_id": "prob-169",
    "sub_topic": "Medium Problems of LL",
    "order_index": 169
  },
  {
    "id": "sp-170",
    "topic_id": "step-6",
    "problem_id": "prob-170",
    "sub_topic": "Medium Problems of LL",
    "order_index": 170
  },
  {
    "id": "sp-171",
    "topic_id": "step-6",
    "problem_id": "prob-171",
    "sub_topic": "Medium Problems of LL",
    "order_index": 171
  },
  {
    "id": "sp-172",
    "topic_id": "step-6",
    "problem_id": "prob-172",
    "sub_topic": "Medium Problems of LL",
    "order_index": 172
  },
  {
    "id": "sp-173",
    "topic_id": "step-6",
    "problem_id": "prob-173",
    "sub_topic": "Medium Problems of DLL",
    "order_index": 173
  },
  {
    "id": "sp-174",
    "topic_id": "step-6",
    "problem_id": "prob-174",
    "sub_topic": "Medium Problems of DLL",
    "order_index": 174
  },
  {
    "id": "sp-175",
    "topic_id": "step-6",
    "problem_id": "prob-175",
    "sub_topic": "Medium Problems of DLL",
    "order_index": 175
  },
  {
    "id": "sp-176",
    "topic_id": "step-6",
    "problem_id": "prob-176",
    "sub_topic": "Hard Problems of LL",
    "order_index": 176
  },
  {
    "id": "sp-177",
    "topic_id": "step-6",
    "problem_id": "prob-177",
    "sub_topic": "Hard Problems of LL",
    "order_index": 177
  },
  {
    "id": "sp-178",
    "topic_id": "step-6",
    "problem_id": "prob-178",
    "sub_topic": "Hard Problems of LL",
    "order_index": 178
  },
  {
    "id": "sp-179",
    "topic_id": "step-6",
    "problem_id": "prob-179",
    "sub_topic": "Hard Problems of LL",
    "order_index": 179
  },
  {
    "id": "sp-180",
    "topic_id": "step-1",
    "problem_id": "prob-180",
    "sub_topic": "Get a Strong Hold",
    "order_index": 180
  },
  {
    "id": "sp-181",
    "topic_id": "step-1",
    "problem_id": "prob-181",
    "sub_topic": "Get a Strong Hold",
    "order_index": 181
  },
  {
    "id": "sp-182",
    "topic_id": "step-1",
    "problem_id": "prob-182",
    "sub_topic": "Get a Strong Hold",
    "order_index": 182
  },
  {
    "id": "sp-183",
    "topic_id": "step-1",
    "problem_id": "prob-183",
    "sub_topic": "Get a Strong Hold",
    "order_index": 183
  },
  {
    "id": "sp-184",
    "topic_id": "step-1",
    "problem_id": "prob-184",
    "sub_topic": "Get a Strong Hold",
    "order_index": 184
  },
  {
    "id": "sp-185",
    "topic_id": "step-1",
    "problem_id": "prob-185",
    "sub_topic": "Subsequences Pattern",
    "order_index": 185
  },
  {
    "id": "sp-186",
    "topic_id": "step-1",
    "problem_id": "prob-186",
    "sub_topic": "Subsequences Pattern",
    "order_index": 186
  },
  {
    "id": "sp-187",
    "topic_id": "step-1",
    "problem_id": "prob-187",
    "sub_topic": "Subsequences Pattern",
    "order_index": 187
  },
  {
    "id": "sp-188",
    "topic_id": "step-1",
    "problem_id": "prob-188",
    "sub_topic": "Subsequences Pattern",
    "order_index": 188
  },
  {
    "id": "sp-189",
    "topic_id": "step-1",
    "problem_id": "prob-189",
    "sub_topic": "Subsequences Pattern",
    "order_index": 189
  },
  {
    "id": "sp-190",
    "topic_id": "step-1",
    "problem_id": "prob-190",
    "sub_topic": "Subsequences Pattern",
    "order_index": 190
  },
  {
    "id": "sp-191",
    "topic_id": "step-1",
    "problem_id": "prob-191",
    "sub_topic": "Subsequences Pattern",
    "order_index": 191
  },
  {
    "id": "sp-192",
    "topic_id": "step-1",
    "problem_id": "prob-192",
    "sub_topic": "Subsequences Pattern",
    "order_index": 192
  },
  {
    "id": "sp-193",
    "topic_id": "step-1",
    "problem_id": "prob-193",
    "sub_topic": "Subsequences Pattern",
    "order_index": 193
  },
  {
    "id": "sp-194",
    "topic_id": "step-1",
    "problem_id": "prob-194",
    "sub_topic": "Subsequences Pattern",
    "order_index": 194
  },
  {
    "id": "sp-195",
    "topic_id": "step-1",
    "problem_id": "prob-195",
    "sub_topic": "Subsequences Pattern",
    "order_index": 195
  },
  {
    "id": "sp-196",
    "topic_id": "step-1",
    "problem_id": "prob-196",
    "sub_topic": "Subsequences Pattern",
    "order_index": 196
  },
  {
    "id": "sp-197",
    "topic_id": "step-1",
    "problem_id": "prob-197",
    "sub_topic": "Trying out all Combos / Hard",
    "order_index": 197
  },
  {
    "id": "sp-198",
    "topic_id": "step-1",
    "problem_id": "prob-198",
    "sub_topic": "Trying out all Combos / Hard",
    "order_index": 198
  },
  {
    "id": "sp-199",
    "topic_id": "step-1",
    "problem_id": "prob-199",
    "sub_topic": "Trying out all Combos / Hard",
    "order_index": 199
  },
  {
    "id": "sp-200",
    "topic_id": "step-1",
    "problem_id": "prob-200",
    "sub_topic": "Trying out all Combos / Hard",
    "order_index": 200
  },
  {
    "id": "sp-201",
    "topic_id": "step-1",
    "problem_id": "prob-201",
    "sub_topic": "Trying out all Combos / Hard",
    "order_index": 201
  },
  {
    "id": "sp-202",
    "topic_id": "step-1",
    "problem_id": "prob-202",
    "sub_topic": "Trying out all Combos / Hard",
    "order_index": 202
  },
  {
    "id": "sp-203",
    "topic_id": "step-1",
    "problem_id": "prob-203",
    "sub_topic": "Trying out all Combos / Hard",
    "order_index": 203
  },
  {
    "id": "sp-204",
    "topic_id": "step-1",
    "problem_id": "prob-204",
    "sub_topic": "Trying out all Combos / Hard",
    "order_index": 204
  },
  {
    "id": "sp-205",
    "topic_id": "step-8",
    "problem_id": "prob-205",
    "sub_topic": "Learn Bit Manipulation",
    "order_index": 205
  },
  {
    "id": "sp-206",
    "topic_id": "step-8",
    "problem_id": "prob-206",
    "sub_topic": "Learn Bit Manipulation",
    "order_index": 206
  },
  {
    "id": "sp-207",
    "topic_id": "step-8",
    "problem_id": "prob-207",
    "sub_topic": "Learn Bit Manipulation",
    "order_index": 207
  },
  {
    "id": "sp-208",
    "topic_id": "step-8",
    "problem_id": "prob-208",
    "sub_topic": "Learn Bit Manipulation",
    "order_index": 208
  },
  {
    "id": "sp-209",
    "topic_id": "step-8",
    "problem_id": "prob-209",
    "sub_topic": "Learn Bit Manipulation",
    "order_index": 209
  },
  {
    "id": "sp-210",
    "topic_id": "step-8",
    "problem_id": "prob-210",
    "sub_topic": "Learn Bit Manipulation",
    "order_index": 210
  },
  {
    "id": "sp-211",
    "topic_id": "step-8",
    "problem_id": "prob-211",
    "sub_topic": "Learn Bit Manipulation",
    "order_index": 211
  },
  {
    "id": "sp-212",
    "topic_id": "step-8",
    "problem_id": "prob-212",
    "sub_topic": "Learn Bit Manipulation",
    "order_index": 212
  },
  {
    "id": "sp-213",
    "topic_id": "step-8",
    "problem_id": "prob-213",
    "sub_topic": "Interview Problems",
    "order_index": 213
  },
  {
    "id": "sp-214",
    "topic_id": "step-8",
    "problem_id": "prob-214",
    "sub_topic": "Interview Problems",
    "order_index": 214
  },
  {
    "id": "sp-215",
    "topic_id": "step-8",
    "problem_id": "prob-215",
    "sub_topic": "Interview Problems",
    "order_index": 215
  },
  {
    "id": "sp-216",
    "topic_id": "step-8",
    "problem_id": "prob-216",
    "sub_topic": "Interview Problems",
    "order_index": 216
  },
  {
    "id": "sp-217",
    "topic_id": "step-8",
    "problem_id": "prob-217",
    "sub_topic": "Interview Problems",
    "order_index": 217
  },
  {
    "id": "sp-218",
    "topic_id": "step-8",
    "problem_id": "prob-218",
    "sub_topic": "Advanced Maths",
    "order_index": 218
  },
  {
    "id": "sp-219",
    "topic_id": "step-8",
    "problem_id": "prob-219",
    "sub_topic": "Advanced Maths",
    "order_index": 219
  },
  {
    "id": "sp-220",
    "topic_id": "step-8",
    "problem_id": "prob-220",
    "sub_topic": "Advanced Maths",
    "order_index": 220
  },
  {
    "id": "sp-221",
    "topic_id": "step-8",
    "problem_id": "prob-221",
    "sub_topic": "Advanced Maths",
    "order_index": 221
  },
  {
    "id": "sp-222",
    "topic_id": "step-8",
    "problem_id": "prob-222",
    "sub_topic": "Advanced Maths",
    "order_index": 222
  },
  {
    "id": "sp-223",
    "topic_id": "step-9",
    "problem_id": "prob-223",
    "sub_topic": "Learning",
    "order_index": 223
  },
  {
    "id": "sp-224",
    "topic_id": "step-9",
    "problem_id": "prob-224",
    "sub_topic": "Learning",
    "order_index": 224
  },
  {
    "id": "sp-225",
    "topic_id": "step-9",
    "problem_id": "prob-225",
    "sub_topic": "Learning",
    "order_index": 225
  },
  {
    "id": "sp-226",
    "topic_id": "step-9",
    "problem_id": "prob-226",
    "sub_topic": "Learning",
    "order_index": 226
  },
  {
    "id": "sp-227",
    "topic_id": "step-9",
    "problem_id": "prob-227",
    "sub_topic": "Learning",
    "order_index": 227
  },
  {
    "id": "sp-228",
    "topic_id": "step-9",
    "problem_id": "prob-228",
    "sub_topic": "Learning",
    "order_index": 228
  },
  {
    "id": "sp-229",
    "topic_id": "step-9",
    "problem_id": "prob-229",
    "sub_topic": "Learning",
    "order_index": 229
  },
  {
    "id": "sp-230",
    "topic_id": "step-9",
    "problem_id": "prob-230",
    "sub_topic": "Learning",
    "order_index": 230
  },
  {
    "id": "sp-231",
    "topic_id": "step-9",
    "problem_id": "prob-231",
    "sub_topic": "Prefix, Infix, PostFix Conversion Problems",
    "order_index": 231
  },
  {
    "id": "sp-232",
    "topic_id": "step-9",
    "problem_id": "prob-232",
    "sub_topic": "Prefix, Infix, PostFix Conversion Problems",
    "order_index": 232
  },
  {
    "id": "sp-233",
    "topic_id": "step-9",
    "problem_id": "prob-233",
    "sub_topic": "Prefix, Infix, PostFix Conversion Problems",
    "order_index": 233
  },
  {
    "id": "sp-234",
    "topic_id": "step-9",
    "problem_id": "prob-234",
    "sub_topic": "Prefix, Infix, PostFix Conversion Problems",
    "order_index": 234
  },
  {
    "id": "sp-235",
    "topic_id": "step-9",
    "problem_id": "prob-235",
    "sub_topic": "Prefix, Infix, PostFix Conversion Problems",
    "order_index": 235
  },
  {
    "id": "sp-236",
    "topic_id": "step-9",
    "problem_id": "prob-236",
    "sub_topic": "Prefix, Infix, PostFix Conversion Problems",
    "order_index": 236
  },
  {
    "id": "sp-237",
    "topic_id": "step-9",
    "problem_id": "prob-237",
    "sub_topic": "Monotonic Stack/Queue Problems [VVV. Imp]",
    "order_index": 237
  },
  {
    "id": "sp-238",
    "topic_id": "step-9",
    "problem_id": "prob-238",
    "sub_topic": "Monotonic Stack/Queue Problems [VVV. Imp]",
    "order_index": 238
  },
  {
    "id": "sp-239",
    "topic_id": "step-9",
    "problem_id": "prob-239",
    "sub_topic": "Monotonic Stack/Queue Problems [VVV. Imp]",
    "order_index": 239
  },
  {
    "id": "sp-240",
    "topic_id": "step-9",
    "problem_id": "prob-240",
    "sub_topic": "Monotonic Stack/Queue Problems [VVV. Imp]",
    "order_index": 240
  },
  {
    "id": "sp-241",
    "topic_id": "step-9",
    "problem_id": "prob-241",
    "sub_topic": "Monotonic Stack/Queue Problems [VVV. Imp]",
    "order_index": 241
  },
  {
    "id": "sp-242",
    "topic_id": "step-9",
    "problem_id": "prob-242",
    "sub_topic": "Monotonic Stack/Queue Problems [VVV. Imp]",
    "order_index": 242
  },
  {
    "id": "sp-243",
    "topic_id": "step-9",
    "problem_id": "prob-243",
    "sub_topic": "Monotonic Stack/Queue Problems [VVV. Imp]",
    "order_index": 243
  },
  {
    "id": "sp-244",
    "topic_id": "step-9",
    "problem_id": "prob-244",
    "sub_topic": "Monotonic Stack/Queue Problems [VVV. Imp]",
    "order_index": 244
  },
  {
    "id": "sp-245",
    "topic_id": "step-9",
    "problem_id": "prob-245",
    "sub_topic": "Monotonic Stack/Queue Problems [VVV. Imp]",
    "order_index": 245
  },
  {
    "id": "sp-246",
    "topic_id": "step-9",
    "problem_id": "prob-246",
    "sub_topic": "Monotonic Stack/Queue Problems [VVV. Imp]",
    "order_index": 246
  },
  {
    "id": "sp-247",
    "topic_id": "step-9",
    "problem_id": "prob-247",
    "sub_topic": "Monotonic Stack/Queue Problems [VVV. Imp]",
    "order_index": 247
  },
  {
    "id": "sp-248",
    "topic_id": "step-9",
    "problem_id": "prob-248",
    "sub_topic": "Implementation Problems",
    "order_index": 248
  },
  {
    "id": "sp-249",
    "topic_id": "step-9",
    "problem_id": "prob-249",
    "sub_topic": "Implementation Problems",
    "order_index": 249
  },
  {
    "id": "sp-250",
    "topic_id": "step-9",
    "problem_id": "prob-250",
    "sub_topic": "Implementation Problems",
    "order_index": 250
  },
  {
    "id": "sp-251",
    "topic_id": "step-9",
    "problem_id": "prob-251",
    "sub_topic": "Implementation Problems",
    "order_index": 251
  },
  {
    "id": "sp-252",
    "topic_id": "step-9",
    "problem_id": "prob-252",
    "sub_topic": "Implementation Problems",
    "order_index": 252
  },
  {
    "id": "sp-253",
    "topic_id": "step-10",
    "problem_id": "prob-253",
    "sub_topic": "Medium Problems",
    "order_index": 253
  },
  {
    "id": "sp-254",
    "topic_id": "step-10",
    "problem_id": "prob-254",
    "sub_topic": "Medium Problems",
    "order_index": 254
  },
  {
    "id": "sp-255",
    "topic_id": "step-10",
    "problem_id": "prob-255",
    "sub_topic": "Medium Problems",
    "order_index": 255
  },
  {
    "id": "sp-256",
    "topic_id": "step-10",
    "problem_id": "prob-256",
    "sub_topic": "Medium Problems",
    "order_index": 256
  },
  {
    "id": "sp-257",
    "topic_id": "step-10",
    "problem_id": "prob-257",
    "sub_topic": "Medium Problems",
    "order_index": 257
  },
  {
    "id": "sp-258",
    "topic_id": "step-10",
    "problem_id": "prob-258",
    "sub_topic": "Medium Problems",
    "order_index": 258
  },
  {
    "id": "sp-259",
    "topic_id": "step-10",
    "problem_id": "prob-259",
    "sub_topic": "Medium Problems",
    "order_index": 259
  },
  {
    "id": "sp-260",
    "topic_id": "step-10",
    "problem_id": "prob-260",
    "sub_topic": "Medium Problems",
    "order_index": 260
  },
  {
    "id": "sp-261",
    "topic_id": "step-10",
    "problem_id": "prob-261",
    "sub_topic": "Hard Problems",
    "order_index": 261
  },
  {
    "id": "sp-262",
    "topic_id": "step-10",
    "problem_id": "prob-262",
    "sub_topic": "Hard Problems",
    "order_index": 262
  },
  {
    "id": "sp-263",
    "topic_id": "step-10",
    "problem_id": "prob-263",
    "sub_topic": "Hard Problems",
    "order_index": 263
  },
  {
    "id": "sp-264",
    "topic_id": "step-10",
    "problem_id": "prob-264",
    "sub_topic": "Hard Problems",
    "order_index": 264
  },
  {
    "id": "sp-265",
    "topic_id": "step-1",
    "problem_id": "prob-265",
    "sub_topic": "Learning",
    "order_index": 265
  },
  {
    "id": "sp-266",
    "topic_id": "step-1",
    "problem_id": "prob-266",
    "sub_topic": "Learning",
    "order_index": 266
  },
  {
    "id": "sp-267",
    "topic_id": "step-1",
    "problem_id": "prob-267",
    "sub_topic": "Learning",
    "order_index": 267
  },
  {
    "id": "sp-268",
    "topic_id": "step-1",
    "problem_id": "prob-268",
    "sub_topic": "Learning",
    "order_index": 268
  },
  {
    "id": "sp-269",
    "topic_id": "step-1",
    "problem_id": "prob-269",
    "sub_topic": "Medium Problems",
    "order_index": 269
  },
  {
    "id": "sp-270",
    "topic_id": "step-1",
    "problem_id": "prob-270",
    "sub_topic": "Medium Problems",
    "order_index": 270
  },
  {
    "id": "sp-271",
    "topic_id": "step-1",
    "problem_id": "prob-271",
    "sub_topic": "Medium Problems",
    "order_index": 271
  },
  {
    "id": "sp-272",
    "topic_id": "step-1",
    "problem_id": "prob-272",
    "sub_topic": "Medium Problems",
    "order_index": 272
  },
  {
    "id": "sp-273",
    "topic_id": "step-1",
    "problem_id": "prob-273",
    "sub_topic": "Medium Problems",
    "order_index": 273
  },
  {
    "id": "sp-274",
    "topic_id": "step-1",
    "problem_id": "prob-274",
    "sub_topic": "Medium Problems",
    "order_index": 274
  },
  {
    "id": "sp-275",
    "topic_id": "step-1",
    "problem_id": "prob-275",
    "sub_topic": "Medium Problems",
    "order_index": 275
  },
  {
    "id": "sp-276",
    "topic_id": "step-1",
    "problem_id": "prob-276",
    "sub_topic": "Hard Problems",
    "order_index": 276
  },
  {
    "id": "sp-277",
    "topic_id": "step-1",
    "problem_id": "prob-277",
    "sub_topic": "Hard Problems",
    "order_index": 277
  },
  {
    "id": "sp-278",
    "topic_id": "step-1",
    "problem_id": "prob-278",
    "sub_topic": "Hard Problems",
    "order_index": 278
  },
  {
    "id": "sp-279",
    "topic_id": "step-1",
    "problem_id": "prob-279",
    "sub_topic": "Hard Problems",
    "order_index": 279
  },
  {
    "id": "sp-280",
    "topic_id": "step-1",
    "problem_id": "prob-280",
    "sub_topic": "Hard Problems",
    "order_index": 280
  },
  {
    "id": "sp-281",
    "topic_id": "step-1",
    "problem_id": "prob-281",
    "sub_topic": "Hard Problems",
    "order_index": 281
  },
  {
    "id": "sp-282",
    "topic_id": "step-12",
    "problem_id": "prob-282",
    "sub_topic": "Easy Problems",
    "order_index": 282
  },
  {
    "id": "sp-283",
    "topic_id": "step-12",
    "problem_id": "prob-283",
    "sub_topic": "Easy Problems",
    "order_index": 283
  },
  {
    "id": "sp-284",
    "topic_id": "step-12",
    "problem_id": "prob-284",
    "sub_topic": "Easy Problems",
    "order_index": 284
  },
  {
    "id": "sp-285",
    "topic_id": "step-12",
    "problem_id": "prob-285",
    "sub_topic": "Easy Problems",
    "order_index": 285
  },
  {
    "id": "sp-286",
    "topic_id": "step-12",
    "problem_id": "prob-286",
    "sub_topic": "Medium/Hard",
    "order_index": 286
  },
  {
    "id": "sp-287",
    "topic_id": "step-12",
    "problem_id": "prob-287",
    "sub_topic": "Medium/Hard",
    "order_index": 287
  },
  {
    "id": "sp-288",
    "topic_id": "step-12",
    "problem_id": "prob-288",
    "sub_topic": "Medium/Hard",
    "order_index": 288
  },
  {
    "id": "sp-289",
    "topic_id": "step-12",
    "problem_id": "prob-289",
    "sub_topic": "Medium/Hard",
    "order_index": 289
  },
  {
    "id": "sp-290",
    "topic_id": "step-12",
    "problem_id": "prob-290",
    "sub_topic": "Medium/Hard",
    "order_index": 290
  },
  {
    "id": "sp-291",
    "topic_id": "step-12",
    "problem_id": "prob-291",
    "sub_topic": "Medium/Hard",
    "order_index": 291
  },
  {
    "id": "sp-292",
    "topic_id": "step-12",
    "problem_id": "prob-292",
    "sub_topic": "Medium/Hard",
    "order_index": 292
  },
  {
    "id": "sp-293",
    "topic_id": "step-12",
    "problem_id": "prob-293",
    "sub_topic": "Medium/Hard",
    "order_index": 293
  },
  {
    "id": "sp-294",
    "topic_id": "step-12",
    "problem_id": "prob-294",
    "sub_topic": "Medium/Hard",
    "order_index": 294
  },
  {
    "id": "sp-295",
    "topic_id": "step-12",
    "problem_id": "prob-295",
    "sub_topic": "Medium/Hard",
    "order_index": 295
  },
  {
    "id": "sp-296",
    "topic_id": "step-12",
    "problem_id": "prob-296",
    "sub_topic": "Medium/Hard",
    "order_index": 296
  },
  {
    "id": "sp-297",
    "topic_id": "step-13",
    "problem_id": "prob-297",
    "sub_topic": "Traversals",
    "order_index": 297
  },
  {
    "id": "sp-298",
    "topic_id": "step-13",
    "problem_id": "prob-298",
    "sub_topic": "Traversals",
    "order_index": 298
  },
  {
    "id": "sp-299",
    "topic_id": "step-13",
    "problem_id": "prob-299",
    "sub_topic": "Traversals",
    "order_index": 299
  },
  {
    "id": "sp-300",
    "topic_id": "step-13",
    "problem_id": "prob-300",
    "sub_topic": "Traversals",
    "order_index": 300
  },
  {
    "id": "sp-301",
    "topic_id": "step-13",
    "problem_id": "prob-301",
    "sub_topic": "Traversals",
    "order_index": 301
  },
  {
    "id": "sp-302",
    "topic_id": "step-13",
    "problem_id": "prob-302",
    "sub_topic": "Traversals",
    "order_index": 302
  },
  {
    "id": "sp-303",
    "topic_id": "step-13",
    "problem_id": "prob-303",
    "sub_topic": "Traversals",
    "order_index": 303
  },
  {
    "id": "sp-304",
    "topic_id": "step-13",
    "problem_id": "prob-304",
    "sub_topic": "Traversals",
    "order_index": 304
  },
  {
    "id": "sp-305",
    "topic_id": "step-13",
    "problem_id": "prob-305",
    "sub_topic": "Traversals",
    "order_index": 305
  },
  {
    "id": "sp-306",
    "topic_id": "step-13",
    "problem_id": "prob-306",
    "sub_topic": "Traversals",
    "order_index": 306
  },
  {
    "id": "sp-307",
    "topic_id": "step-13",
    "problem_id": "prob-307",
    "sub_topic": "Traversals",
    "order_index": 307
  },
  {
    "id": "sp-308",
    "topic_id": "step-13",
    "problem_id": "prob-308",
    "sub_topic": "Traversals",
    "order_index": 308
  },
  {
    "id": "sp-309",
    "topic_id": "step-13",
    "problem_id": "prob-309",
    "sub_topic": "Medium Problems",
    "order_index": 309
  },
  {
    "id": "sp-310",
    "topic_id": "step-13",
    "problem_id": "prob-310",
    "sub_topic": "Medium Problems",
    "order_index": 310
  },
  {
    "id": "sp-311",
    "topic_id": "step-13",
    "problem_id": "prob-311",
    "sub_topic": "Medium Problems",
    "order_index": 311
  },
  {
    "id": "sp-312",
    "topic_id": "step-13",
    "problem_id": "prob-312",
    "sub_topic": "Medium Problems",
    "order_index": 312
  },
  {
    "id": "sp-313",
    "topic_id": "step-13",
    "problem_id": "prob-313",
    "sub_topic": "Medium Problems",
    "order_index": 313
  },
  {
    "id": "sp-314",
    "topic_id": "step-13",
    "problem_id": "prob-314",
    "sub_topic": "Medium Problems",
    "order_index": 314
  },
  {
    "id": "sp-315",
    "topic_id": "step-13",
    "problem_id": "prob-315",
    "sub_topic": "Medium Problems",
    "order_index": 315
  },
  {
    "id": "sp-316",
    "topic_id": "step-13",
    "problem_id": "prob-316",
    "sub_topic": "Medium Problems",
    "order_index": 316
  },
  {
    "id": "sp-317",
    "topic_id": "step-13",
    "problem_id": "prob-317",
    "sub_topic": "Medium Problems",
    "order_index": 317
  },
  {
    "id": "sp-318",
    "topic_id": "step-13",
    "problem_id": "prob-318",
    "sub_topic": "Medium Problems",
    "order_index": 318
  },
  {
    "id": "sp-319",
    "topic_id": "step-13",
    "problem_id": "prob-319",
    "sub_topic": "Medium Problems",
    "order_index": 319
  },
  {
    "id": "sp-320",
    "topic_id": "step-13",
    "problem_id": "prob-320",
    "sub_topic": "Medium Problems",
    "order_index": 320
  },
  {
    "id": "sp-321",
    "topic_id": "step-13",
    "problem_id": "prob-321",
    "sub_topic": "Hard Problems",
    "order_index": 321
  },
  {
    "id": "sp-322",
    "topic_id": "step-13",
    "problem_id": "prob-322",
    "sub_topic": "Hard Problems",
    "order_index": 322
  },
  {
    "id": "sp-323",
    "topic_id": "step-13",
    "problem_id": "prob-323",
    "sub_topic": "Hard Problems",
    "order_index": 323
  },
  {
    "id": "sp-324",
    "topic_id": "step-13",
    "problem_id": "prob-324",
    "sub_topic": "Hard Problems",
    "order_index": 324
  },
  {
    "id": "sp-325",
    "topic_id": "step-13",
    "problem_id": "prob-325",
    "sub_topic": "Hard Problems",
    "order_index": 325
  },
  {
    "id": "sp-326",
    "topic_id": "step-13",
    "problem_id": "prob-326",
    "sub_topic": "Hard Problems",
    "order_index": 326
  },
  {
    "id": "sp-327",
    "topic_id": "step-13",
    "problem_id": "prob-327",
    "sub_topic": "Hard Problems",
    "order_index": 327
  },
  {
    "id": "sp-328",
    "topic_id": "step-13",
    "problem_id": "prob-328",
    "sub_topic": "Hard Problems",
    "order_index": 328
  },
  {
    "id": "sp-329",
    "topic_id": "step-13",
    "problem_id": "prob-329",
    "sub_topic": "Hard Problems",
    "order_index": 329
  },
  {
    "id": "sp-330",
    "topic_id": "step-13",
    "problem_id": "prob-330",
    "sub_topic": "Hard Problems",
    "order_index": 330
  },
  {
    "id": "sp-331",
    "topic_id": "step-13",
    "problem_id": "prob-331",
    "sub_topic": "Hard Problems",
    "order_index": 331
  },
  {
    "id": "sp-332",
    "topic_id": "step-13",
    "problem_id": "prob-332",
    "sub_topic": "Hard Problems",
    "order_index": 332
  },
  {
    "id": "sp-333",
    "topic_id": "step-13",
    "problem_id": "prob-333",
    "sub_topic": "Hard Problems",
    "order_index": 333
  },
  {
    "id": "sp-334",
    "topic_id": "step-13",
    "problem_id": "prob-334",
    "sub_topic": "Hard Problems",
    "order_index": 334
  },
  {
    "id": "sp-335",
    "topic_id": "step-4",
    "problem_id": "prob-335",
    "sub_topic": "Concepts",
    "order_index": 335
  },
  {
    "id": "sp-336",
    "topic_id": "step-4",
    "problem_id": "prob-336",
    "sub_topic": "Concepts",
    "order_index": 336
  },
  {
    "id": "sp-337",
    "topic_id": "step-4",
    "problem_id": "prob-337",
    "sub_topic": "Concepts",
    "order_index": 337
  },
  {
    "id": "sp-338",
    "topic_id": "step-4",
    "problem_id": "prob-338",
    "sub_topic": "Practice Problems",
    "order_index": 338
  },
  {
    "id": "sp-339",
    "topic_id": "step-4",
    "problem_id": "prob-339",
    "sub_topic": "Practice Problems",
    "order_index": 339
  },
  {
    "id": "sp-340",
    "topic_id": "step-4",
    "problem_id": "prob-340",
    "sub_topic": "Practice Problems",
    "order_index": 340
  },
  {
    "id": "sp-341",
    "topic_id": "step-4",
    "problem_id": "prob-341",
    "sub_topic": "Practice Problems",
    "order_index": 341
  },
  {
    "id": "sp-342",
    "topic_id": "step-4",
    "problem_id": "prob-342",
    "sub_topic": "Practice Problems",
    "order_index": 342
  },
  {
    "id": "sp-343",
    "topic_id": "step-4",
    "problem_id": "prob-343",
    "sub_topic": "Practice Problems",
    "order_index": 343
  },
  {
    "id": "sp-344",
    "topic_id": "step-4",
    "problem_id": "prob-344",
    "sub_topic": "Practice Problems",
    "order_index": 344
  },
  {
    "id": "sp-345",
    "topic_id": "step-4",
    "problem_id": "prob-345",
    "sub_topic": "Practice Problems",
    "order_index": 345
  },
  {
    "id": "sp-346",
    "topic_id": "step-4",
    "problem_id": "prob-346",
    "sub_topic": "Practice Problems",
    "order_index": 346
  },
  {
    "id": "sp-347",
    "topic_id": "step-4",
    "problem_id": "prob-347",
    "sub_topic": "Practice Problems",
    "order_index": 347
  },
  {
    "id": "sp-348",
    "topic_id": "step-4",
    "problem_id": "prob-348",
    "sub_topic": "Practice Problems",
    "order_index": 348
  },
  {
    "id": "sp-349",
    "topic_id": "step-4",
    "problem_id": "prob-349",
    "sub_topic": "Practice Problems",
    "order_index": 349
  },
  {
    "id": "sp-350",
    "topic_id": "step-4",
    "problem_id": "prob-350",
    "sub_topic": "Practice Problems",
    "order_index": 350
  },
  {
    "id": "sp-351",
    "topic_id": "step-15",
    "problem_id": "prob-351",
    "sub_topic": "Learning",
    "order_index": 351
  },
  {
    "id": "sp-352",
    "topic_id": "step-15",
    "problem_id": "prob-352",
    "sub_topic": "Learning",
    "order_index": 352
  },
  {
    "id": "sp-353",
    "topic_id": "step-15",
    "problem_id": "prob-353",
    "sub_topic": "Learning",
    "order_index": 353
  },
  {
    "id": "sp-354",
    "topic_id": "step-15",
    "problem_id": "prob-354",
    "sub_topic": "Learning",
    "order_index": 354
  },
  {
    "id": "sp-355",
    "topic_id": "step-15",
    "problem_id": "prob-355",
    "sub_topic": "Learning",
    "order_index": 355
  },
  {
    "id": "sp-356",
    "topic_id": "step-15",
    "problem_id": "prob-356",
    "sub_topic": "Learning",
    "order_index": 356
  },
  {
    "id": "sp-357",
    "topic_id": "step-15",
    "problem_id": "prob-357",
    "sub_topic": "Problems on BFS/DFS",
    "order_index": 357
  },
  {
    "id": "sp-358",
    "topic_id": "step-15",
    "problem_id": "prob-358",
    "sub_topic": "Problems on BFS/DFS",
    "order_index": 358
  },
  {
    "id": "sp-359",
    "topic_id": "step-15",
    "problem_id": "prob-359",
    "sub_topic": "Problems on BFS/DFS",
    "order_index": 359
  },
  {
    "id": "sp-360",
    "topic_id": "step-15",
    "problem_id": "prob-360",
    "sub_topic": "Problems on BFS/DFS",
    "order_index": 360
  },
  {
    "id": "sp-361",
    "topic_id": "step-15",
    "problem_id": "prob-361",
    "sub_topic": "Problems on BFS/DFS",
    "order_index": 361
  },
  {
    "id": "sp-362",
    "topic_id": "step-15",
    "problem_id": "prob-362",
    "sub_topic": "Problems on BFS/DFS",
    "order_index": 362
  },
  {
    "id": "sp-363",
    "topic_id": "step-15",
    "problem_id": "prob-363",
    "sub_topic": "Problems on BFS/DFS",
    "order_index": 363
  },
  {
    "id": "sp-364",
    "topic_id": "step-15",
    "problem_id": "prob-364",
    "sub_topic": "Problems on BFS/DFS",
    "order_index": 364
  },
  {
    "id": "sp-365",
    "topic_id": "step-15",
    "problem_id": "prob-365",
    "sub_topic": "Problems on BFS/DFS",
    "order_index": 365
  },
  {
    "id": "sp-366",
    "topic_id": "step-15",
    "problem_id": "prob-366",
    "sub_topic": "Problems on BFS/DFS",
    "order_index": 366
  },
  {
    "id": "sp-367",
    "topic_id": "step-15",
    "problem_id": "prob-367",
    "sub_topic": "Problems on BFS/DFS",
    "order_index": 367
  },
  {
    "id": "sp-368",
    "topic_id": "step-15",
    "problem_id": "prob-368",
    "sub_topic": "Problems on BFS/DFS",
    "order_index": 368
  },
  {
    "id": "sp-369",
    "topic_id": "step-15",
    "problem_id": "prob-369",
    "sub_topic": "Problems on BFS/DFS",
    "order_index": 369
  },
  {
    "id": "sp-370",
    "topic_id": "step-15",
    "problem_id": "prob-370",
    "sub_topic": "Problems on BFS/DFS",
    "order_index": 370
  },
  {
    "id": "sp-371",
    "topic_id": "step-15",
    "problem_id": "prob-371",
    "sub_topic": "Topo Sort and Problems",
    "order_index": 371
  },
  {
    "id": "sp-372",
    "topic_id": "step-15",
    "problem_id": "prob-372",
    "sub_topic": "Topo Sort and Problems",
    "order_index": 372
  },
  {
    "id": "sp-373",
    "topic_id": "step-15",
    "problem_id": "prob-373",
    "sub_topic": "Topo Sort and Problems",
    "order_index": 373
  },
  {
    "id": "sp-374",
    "topic_id": "step-15",
    "problem_id": "prob-374",
    "sub_topic": "Topo Sort and Problems",
    "order_index": 374
  },
  {
    "id": "sp-375",
    "topic_id": "step-15",
    "problem_id": "prob-375",
    "sub_topic": "Topo Sort and Problems",
    "order_index": 375
  },
  {
    "id": "sp-376",
    "topic_id": "step-15",
    "problem_id": "prob-376",
    "sub_topic": "Topo Sort and Problems",
    "order_index": 376
  },
  {
    "id": "sp-377",
    "topic_id": "step-15",
    "problem_id": "prob-377",
    "sub_topic": "Topo Sort and Problems",
    "order_index": 377
  },
  {
    "id": "sp-378",
    "topic_id": "step-15",
    "problem_id": "prob-378",
    "sub_topic": "Shortest Path Algorithms and Problems",
    "order_index": 378
  },
  {
    "id": "sp-379",
    "topic_id": "step-15",
    "problem_id": "prob-379",
    "sub_topic": "Shortest Path Algorithms and Problems",
    "order_index": 379
  },
  {
    "id": "sp-380",
    "topic_id": "step-15",
    "problem_id": "prob-380",
    "sub_topic": "Shortest Path Algorithms and Problems",
    "order_index": 380
  },
  {
    "id": "sp-381",
    "topic_id": "step-15",
    "problem_id": "prob-381",
    "sub_topic": "Shortest Path Algorithms and Problems",
    "order_index": 381
  },
  {
    "id": "sp-382",
    "topic_id": "step-15",
    "problem_id": "prob-382",
    "sub_topic": "Shortest Path Algorithms and Problems",
    "order_index": 382
  },
  {
    "id": "sp-383",
    "topic_id": "step-15",
    "problem_id": "prob-383",
    "sub_topic": "Shortest Path Algorithms and Problems",
    "order_index": 383
  },
  {
    "id": "sp-384",
    "topic_id": "step-15",
    "problem_id": "prob-384",
    "sub_topic": "Shortest Path Algorithms and Problems",
    "order_index": 384
  },
  {
    "id": "sp-385",
    "topic_id": "step-15",
    "problem_id": "prob-385",
    "sub_topic": "Shortest Path Algorithms and Problems",
    "order_index": 385
  },
  {
    "id": "sp-386",
    "topic_id": "step-15",
    "problem_id": "prob-386",
    "sub_topic": "Shortest Path Algorithms and Problems",
    "order_index": 386
  },
  {
    "id": "sp-387",
    "topic_id": "step-15",
    "problem_id": "prob-387",
    "sub_topic": "Shortest Path Algorithms and Problems",
    "order_index": 387
  },
  {
    "id": "sp-388",
    "topic_id": "step-15",
    "problem_id": "prob-388",
    "sub_topic": "Shortest Path Algorithms and Problems",
    "order_index": 388
  },
  {
    "id": "sp-389",
    "topic_id": "step-15",
    "problem_id": "prob-389",
    "sub_topic": "Shortest Path Algorithms and Problems",
    "order_index": 389
  },
  {
    "id": "sp-390",
    "topic_id": "step-15",
    "problem_id": "prob-390",
    "sub_topic": "Shortest Path Algorithms and Problems",
    "order_index": 390
  },
  {
    "id": "sp-391",
    "topic_id": "step-15",
    "problem_id": "prob-391",
    "sub_topic": "MinimumSpanningTree/Disjoint Set and Problems",
    "order_index": 391
  },
  {
    "id": "sp-392",
    "topic_id": "step-15",
    "problem_id": "prob-392",
    "sub_topic": "MinimumSpanningTree/Disjoint Set and Problems",
    "order_index": 392
  },
  {
    "id": "sp-393",
    "topic_id": "step-15",
    "problem_id": "prob-393",
    "sub_topic": "MinimumSpanningTree/Disjoint Set and Problems",
    "order_index": 393
  },
  {
    "id": "sp-394",
    "topic_id": "step-15",
    "problem_id": "prob-394",
    "sub_topic": "MinimumSpanningTree/Disjoint Set and Problems",
    "order_index": 394
  },
  {
    "id": "sp-395",
    "topic_id": "step-15",
    "problem_id": "prob-395",
    "sub_topic": "MinimumSpanningTree/Disjoint Set and Problems",
    "order_index": 395
  },
  {
    "id": "sp-396",
    "topic_id": "step-15",
    "problem_id": "prob-396",
    "sub_topic": "MinimumSpanningTree/Disjoint Set and Problems",
    "order_index": 396
  },
  {
    "id": "sp-397",
    "topic_id": "step-15",
    "problem_id": "prob-397",
    "sub_topic": "MinimumSpanningTree/Disjoint Set and Problems",
    "order_index": 397
  },
  {
    "id": "sp-398",
    "topic_id": "step-15",
    "problem_id": "prob-398",
    "sub_topic": "MinimumSpanningTree/Disjoint Set and Problems",
    "order_index": 398
  },
  {
    "id": "sp-399",
    "topic_id": "step-15",
    "problem_id": "prob-399",
    "sub_topic": "MinimumSpanningTree/Disjoint Set and Problems",
    "order_index": 399
  },
  {
    "id": "sp-400",
    "topic_id": "step-15",
    "problem_id": "prob-400",
    "sub_topic": "MinimumSpanningTree/Disjoint Set and Problems",
    "order_index": 400
  },
  {
    "id": "sp-401",
    "topic_id": "step-15",
    "problem_id": "prob-401",
    "sub_topic": "Other Algorithms",
    "order_index": 401
  },
  {
    "id": "sp-402",
    "topic_id": "step-15",
    "problem_id": "prob-402",
    "sub_topic": "Other Algorithms",
    "order_index": 402
  },
  {
    "id": "sp-403",
    "topic_id": "step-15",
    "problem_id": "prob-403",
    "sub_topic": "Other Algorithms",
    "order_index": 403
  },
  {
    "id": "sp-404",
    "topic_id": "step-16",
    "problem_id": "prob-404",
    "sub_topic": "Introduction to DP",
    "order_index": 404
  },
  {
    "id": "sp-405",
    "topic_id": "step-16",
    "problem_id": "prob-405",
    "sub_topic": "1D DP",
    "order_index": 405
  },
  {
    "id": "sp-406",
    "topic_id": "step-16",
    "problem_id": "prob-406",
    "sub_topic": "1D DP",
    "order_index": 406
  },
  {
    "id": "sp-407",
    "topic_id": "step-16",
    "problem_id": "prob-407",
    "sub_topic": "1D DP",
    "order_index": 407
  },
  {
    "id": "sp-408",
    "topic_id": "step-16",
    "problem_id": "prob-408",
    "sub_topic": "1D DP",
    "order_index": 408
  },
  {
    "id": "sp-409",
    "topic_id": "step-16",
    "problem_id": "prob-409",
    "sub_topic": "1D DP",
    "order_index": 409
  },
  {
    "id": "sp-410",
    "topic_id": "step-16",
    "problem_id": "prob-410",
    "sub_topic": "2D/3D DP and DP on Grids",
    "order_index": 410
  },
  {
    "id": "sp-411",
    "topic_id": "step-16",
    "problem_id": "prob-411",
    "sub_topic": "2D/3D DP and DP on Grids",
    "order_index": 411
  },
  {
    "id": "sp-412",
    "topic_id": "step-16",
    "problem_id": "prob-412",
    "sub_topic": "2D/3D DP and DP on Grids",
    "order_index": 412
  },
  {
    "id": "sp-413",
    "topic_id": "step-16",
    "problem_id": "prob-413",
    "sub_topic": "2D/3D DP and DP on Grids",
    "order_index": 413
  },
  {
    "id": "sp-414",
    "topic_id": "step-16",
    "problem_id": "prob-414",
    "sub_topic": "2D/3D DP and DP on Grids",
    "order_index": 414
  },
  {
    "id": "sp-415",
    "topic_id": "step-16",
    "problem_id": "prob-415",
    "sub_topic": "2D/3D DP and DP on Grids",
    "order_index": 415
  },
  {
    "id": "sp-416",
    "topic_id": "step-16",
    "problem_id": "prob-416",
    "sub_topic": "DP on Subsequences",
    "order_index": 416
  },
  {
    "id": "sp-417",
    "topic_id": "step-16",
    "problem_id": "prob-417",
    "sub_topic": "DP on Subsequences",
    "order_index": 417
  },
  {
    "id": "sp-418",
    "topic_id": "step-16",
    "problem_id": "prob-418",
    "sub_topic": "DP on Subsequences",
    "order_index": 418
  },
  {
    "id": "sp-419",
    "topic_id": "step-16",
    "problem_id": "prob-419",
    "sub_topic": "DP on Subsequences",
    "order_index": 419
  },
  {
    "id": "sp-420",
    "topic_id": "step-16",
    "problem_id": "prob-420",
    "sub_topic": "DP on Subsequences",
    "order_index": 420
  },
  {
    "id": "sp-421",
    "topic_id": "step-16",
    "problem_id": "prob-421",
    "sub_topic": "DP on Subsequences",
    "order_index": 421
  },
  {
    "id": "sp-422",
    "topic_id": "step-16",
    "problem_id": "prob-422",
    "sub_topic": "DP on Subsequences",
    "order_index": 422
  },
  {
    "id": "sp-423",
    "topic_id": "step-16",
    "problem_id": "prob-423",
    "sub_topic": "DP on Subsequences",
    "order_index": 423
  },
  {
    "id": "sp-424",
    "topic_id": "step-16",
    "problem_id": "prob-424",
    "sub_topic": "DP on Subsequences",
    "order_index": 424
  },
  {
    "id": "sp-425",
    "topic_id": "step-16",
    "problem_id": "prob-425",
    "sub_topic": "DP on Subsequences",
    "order_index": 425
  },
  {
    "id": "sp-426",
    "topic_id": "step-16",
    "problem_id": "prob-426",
    "sub_topic": "DP on Subsequences",
    "order_index": 426
  },
  {
    "id": "sp-427",
    "topic_id": "step-16",
    "problem_id": "prob-427",
    "sub_topic": "DP on Strings",
    "order_index": 427
  },
  {
    "id": "sp-428",
    "topic_id": "step-16",
    "problem_id": "prob-428",
    "sub_topic": "DP on Strings",
    "order_index": 428
  },
  {
    "id": "sp-429",
    "topic_id": "step-16",
    "problem_id": "prob-429",
    "sub_topic": "DP on Strings",
    "order_index": 429
  },
  {
    "id": "sp-430",
    "topic_id": "step-16",
    "problem_id": "prob-430",
    "sub_topic": "DP on Strings",
    "order_index": 430
  },
  {
    "id": "sp-431",
    "topic_id": "step-16",
    "problem_id": "prob-431",
    "sub_topic": "DP on Strings",
    "order_index": 431
  },
  {
    "id": "sp-432",
    "topic_id": "step-16",
    "problem_id": "prob-432",
    "sub_topic": "DP on Strings",
    "order_index": 432
  },
  {
    "id": "sp-433",
    "topic_id": "step-16",
    "problem_id": "prob-433",
    "sub_topic": "DP on Strings",
    "order_index": 433
  },
  {
    "id": "sp-434",
    "topic_id": "step-16",
    "problem_id": "prob-434",
    "sub_topic": "DP on Strings",
    "order_index": 434
  },
  {
    "id": "sp-435",
    "topic_id": "step-16",
    "problem_id": "prob-435",
    "sub_topic": "DP on Strings",
    "order_index": 435
  },
  {
    "id": "sp-436",
    "topic_id": "step-16",
    "problem_id": "prob-436",
    "sub_topic": "DP on Strings",
    "order_index": 436
  },
  {
    "id": "sp-437",
    "topic_id": "step-16",
    "problem_id": "prob-437",
    "sub_topic": "DP on Stocks",
    "order_index": 437
  },
  {
    "id": "sp-438",
    "topic_id": "step-16",
    "problem_id": "prob-438",
    "sub_topic": "DP on Stocks",
    "order_index": 438
  },
  {
    "id": "sp-439",
    "topic_id": "step-16",
    "problem_id": "prob-439",
    "sub_topic": "DP on Stocks",
    "order_index": 439
  },
  {
    "id": "sp-440",
    "topic_id": "step-16",
    "problem_id": "prob-440",
    "sub_topic": "DP on Stocks",
    "order_index": 440
  },
  {
    "id": "sp-441",
    "topic_id": "step-16",
    "problem_id": "prob-441",
    "sub_topic": "DP on Stocks",
    "order_index": 441
  },
  {
    "id": "sp-442",
    "topic_id": "step-16",
    "problem_id": "prob-442",
    "sub_topic": "DP on Stocks",
    "order_index": 442
  },
  {
    "id": "sp-443",
    "topic_id": "step-16",
    "problem_id": "prob-443",
    "sub_topic": "DP on LIS",
    "order_index": 443
  },
  {
    "id": "sp-444",
    "topic_id": "step-16",
    "problem_id": "prob-444",
    "sub_topic": "DP on LIS",
    "order_index": 444
  },
  {
    "id": "sp-445",
    "topic_id": "step-16",
    "problem_id": "prob-445",
    "sub_topic": "DP on LIS",
    "order_index": 445
  },
  {
    "id": "sp-446",
    "topic_id": "step-16",
    "problem_id": "prob-446",
    "sub_topic": "DP on LIS",
    "order_index": 446
  },
  {
    "id": "sp-447",
    "topic_id": "step-16",
    "problem_id": "prob-447",
    "sub_topic": "DP on LIS",
    "order_index": 447
  },
  {
    "id": "sp-448",
    "topic_id": "step-16",
    "problem_id": "prob-448",
    "sub_topic": "DP on LIS",
    "order_index": 448
  },
  {
    "id": "sp-449",
    "topic_id": "step-16",
    "problem_id": "prob-449",
    "sub_topic": "DP on LIS",
    "order_index": 449
  },
  {
    "id": "sp-450",
    "topic_id": "step-16",
    "problem_id": "prob-450",
    "sub_topic": "MCM DP | Partition DP",
    "order_index": 450
  },
  {
    "id": "sp-451",
    "topic_id": "step-16",
    "problem_id": "prob-451",
    "sub_topic": "MCM DP | Partition DP",
    "order_index": 451
  },
  {
    "id": "sp-452",
    "topic_id": "step-16",
    "problem_id": "prob-452",
    "sub_topic": "MCM DP | Partition DP",
    "order_index": 452
  },
  {
    "id": "sp-453",
    "topic_id": "step-16",
    "problem_id": "prob-453",
    "sub_topic": "MCM DP | Partition DP",
    "order_index": 453
  },
  {
    "id": "sp-454",
    "topic_id": "step-16",
    "problem_id": "prob-454",
    "sub_topic": "MCM DP | Partition DP",
    "order_index": 454
  },
  {
    "id": "sp-455",
    "topic_id": "step-16",
    "problem_id": "prob-455",
    "sub_topic": "MCM DP | Partition DP",
    "order_index": 455
  },
  {
    "id": "sp-456",
    "topic_id": "step-16",
    "problem_id": "prob-456",
    "sub_topic": "MCM DP | Partition DP",
    "order_index": 456
  },
  {
    "id": "sp-457",
    "topic_id": "step-16",
    "problem_id": "prob-457",
    "sub_topic": "DP on Squares",
    "order_index": 457
  },
  {
    "id": "sp-458",
    "topic_id": "step-16",
    "problem_id": "prob-458",
    "sub_topic": "DP on Squares",
    "order_index": 458
  },
  {
    "id": "sp-459",
    "topic_id": "step-17",
    "problem_id": "prob-459",
    "sub_topic": "Theory",
    "order_index": 459
  },
  {
    "id": "sp-460",
    "topic_id": "step-17",
    "problem_id": "prob-460",
    "sub_topic": "Problems",
    "order_index": 460
  },
  {
    "id": "sp-461",
    "topic_id": "step-17",
    "problem_id": "prob-461",
    "sub_topic": "Problems",
    "order_index": 461
  },
  {
    "id": "sp-462",
    "topic_id": "step-17",
    "problem_id": "prob-462",
    "sub_topic": "Problems",
    "order_index": 462
  },
  {
    "id": "sp-463",
    "topic_id": "step-17",
    "problem_id": "prob-463",
    "sub_topic": "Problems",
    "order_index": 463
  },
  {
    "id": "sp-464",
    "topic_id": "step-17",
    "problem_id": "prob-464",
    "sub_topic": "Problems",
    "order_index": 464
  },
  {
    "id": "sp-465",
    "topic_id": "step-17",
    "problem_id": "prob-465",
    "sub_topic": "Problems",
    "order_index": 465
  },
  {
    "id": "sp-466",
    "topic_id": "step-5",
    "problem_id": "prob-466",
    "sub_topic": "Hard Problems",
    "order_index": 466
  },
  {
    "id": "sp-467",
    "topic_id": "step-5",
    "problem_id": "prob-467",
    "sub_topic": "Hard Problems",
    "order_index": 467
  },
  {
    "id": "sp-468",
    "topic_id": "step-5",
    "problem_id": "prob-468",
    "sub_topic": "Hard Problems",
    "order_index": 468
  },
  {
    "id": "sp-469",
    "topic_id": "step-5",
    "problem_id": "prob-469",
    "sub_topic": "Hard Problems",
    "order_index": 469
  },
  {
    "id": "sp-470",
    "topic_id": "step-5",
    "problem_id": "prob-470",
    "sub_topic": "Hard Problems",
    "order_index": 470
  },
  {
    "id": "sp-471",
    "topic_id": "step-5",
    "problem_id": "prob-471",
    "sub_topic": "Hard Problems",
    "order_index": 471
  },
  {
    "id": "sp-472",
    "topic_id": "step-5",
    "problem_id": "prob-472",
    "sub_topic": "Hard Problems",
    "order_index": 472
  },
  {
    "id": "sp-473",
    "topic_id": "step-5",
    "problem_id": "prob-473",
    "sub_topic": "Hard Problems",
    "order_index": 473
  },
  {
    "id": "sp-474",
    "topic_id": "step-5",
    "problem_id": "prob-474",
    "sub_topic": "Hard Problems",
    "order_index": 474
  }
];

async function chunkUpsert(tableName, data, batchSize = 100) {
  for (let i = 0; i < data.length; i += batchSize) {
    const batch = data.slice(i, i + batchSize);
    const { error } = await supabase.from(tableName).upsert(batch, { onConflict: 'id' });
    if (error) {
      console.error(`Error upserting batch ${i / batchSize + 1} into ${tableName}:`, error);
      throw error;
    }
  }
}

async function runSeed() {
  console.log('🚀 Starting Idempotent Supabase Database Seed (Day 0)...');
  console.log(`Connecting to: ${supabaseUrl}`);

  // 1. Seed 4 Players
  console.log('\n[1/5] Seeding 4 core players (DEV, PRITHI, SAGGY, SD)...');
  await chunkUpsert('players', SEED_PLAYERS);
  console.log('✓ 4 Players seeded.');

  // 2. Seed 18 Striver Topics
  console.log('\n[2/5] Seeding 18 Striver Topic Steps...');
  await chunkUpsert('striver_topics', SEED_TOPICS);
  console.log('✓ 18 Topics seeded.');

  // 3. Seed 474 Problems
  console.log('\n[3/5] Seeding 474 Problems/Lessons...');
  await chunkUpsert('problems', SEED_PROBLEMS);
  console.log('✓ 474 Problems seeded.');

  // 4. Seed 474 Striver Problems Junction Mappings
  console.log('\n[4/5] Seeding 474 Striver Problems mappings...');
  await chunkUpsert('striver_problems', SEED_STRIVER_PROBLEMS);
  console.log('✓ 474 Mappings seeded.');

  // 5. Seed App Settings
  console.log('\n[5/5] Seeding App Settings...');
  const { error: setErr } = await supabase.from('app_settings').upsert([
    { key: 'scoring_rules', value: { easyPoints: 1, mediumPoints: 3, hardPoints: 5, weekStartDay: 1 } },
    { key: 'season_info', value: { seasonName: 'Season 1', activeWeek: 34, status: 'active' } }
  ], { onConflict: 'key' });
  if (setErr) console.warn('Note on app_settings:', setErr.message);

  // Verification Counts
  console.log('\n============================================================');
  console.log('SUPABASE DATABASE SEED VERIFICATION');
  console.log('============================================================');
  
  const { count: pCount } = await supabase.from('players').select('*', { count: 'exact', head: true });
  const { count: tCount } = await supabase.from('striver_topics').select('*', { count: 'exact', head: true });
  const { count: prCount } = await supabase.from('problems').select('*', { count: 'exact', head: true });
  const { count: spCount } = await supabase.from('striver_problems').select('*', { count: 'exact', head: true });
  const { count: sCount } = await supabase.from('solves').select('*', { count: 'exact', head: true });
  const { count: aCount } = await supabase.from('activity').select('*', { count: 'exact', head: true });

  console.log(`Players Count:           ${pCount} (Expected: 4)`);
  console.log(`Striver Topics Count:    ${tCount} (Expected: 18)`);
  console.log(`Problems Count:          ${prCount} (Expected: 474)`);
  console.log(`Striver Mappings Count:  ${spCount} (Expected: 474)`);
  console.log(`Solves Count:            ${sCount} (Expected: 0)`);
  console.log(`Activity Count:          ${aCount} (Expected: 0)`);
  console.log('\n🎉 All tables seeded cleanly to DAY 0!');
}

runSeed().catch(console.error);
