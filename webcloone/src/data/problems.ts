export type Problem = {
  id: string;
  title: string;
  difficulty: "easy" | "medium" | "hard";
  tags: string[];
  statement: string;
};

export const problems: Problem[] = [
  { id: "two-sum", title: "Two Sum", difficulty: "easy", tags: ["array", "hashmap"], statement: "Given an array, return indices of the two numbers such that they add up to a target." },
  { id: "valid-parentheses", title: "Valid Parentheses", difficulty: "easy", tags: ["stack"], statement: "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid." },
  { id: "longest-substring", title: "Longest Substring Without Repeating", difficulty: "medium", tags: ["sliding-window"], statement: "Given a string s, find the length of the longest substring without repeating characters." },
  { id: "merge-k-lists", title: "Merge k Sorted Lists", difficulty: "hard", tags: ["heap", "linked-list"], statement: "You are given an array of k linked-lists, each linked-list is sorted in ascending order. Merge all the linked-lists into one sorted linked-list and return it." },
];


