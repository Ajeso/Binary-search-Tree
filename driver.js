import { Tree, prettyPrint } from "./bst.js";

// Random array of numbers < 100
const randomArray = Array.from({ length: 15 }, () =>
  Math.floor(Math.random() * 100),
);

const tree = new Tree(randomArray);

console.log("=== Initial Tree ===");
prettyPrint(tree.root);

console.log("\nIs balanced?", tree.isBalanced());

console.log("\nLevel order:");
const level = [];
tree.levelOrderForEach((v) => level.push(v));
console.log(level);

console.log("Pre order:");
const pre = [];
tree.preOrderForEach((v) => pre.push(v));
console.log(pre);

console.log("Post order:");
const post = [];
tree.postOrderForEach((v) => post.push(v));
console.log(post);

console.log("In order:");
const inOrd = [];
tree.inOrderForEach((v) => inOrd.push(v));
console.log(inOrd);

// Unbalance the tree
console.log("\n=== Unbalancing Tree ===");
[150, 200, 250, 300, 350].forEach((n) => tree.insert(n));
prettyPrint(tree.root);
console.log("\nIs balanced?", tree.isBalanced());

// Rebalance
console.log("\n=== Rebalancing Tree ===");
tree.rebalance();
prettyPrint(tree.root);
console.log("\nIs balanced?", tree.isBalanced());

console.log("\nLevel order:");
const level2 = [];
tree.levelOrderForEach((v) => level2.push(v));
console.log(level2);

console.log("Pre order:");
const pre2 = [];
tree.preOrderForEach((v) => pre2.push(v));
console.log(pre2);

console.log("Post order:");
const post2 = [];
tree.postOrderForEach((v) => post2.push(v));
console.log(post2);

console.log("In order:");
const inOrd2 = [];
tree.inOrderForEach((v) => inOrd2.push(v));
console.log(inOrd2);
