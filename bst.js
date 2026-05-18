class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

class Tree {
  constructor(array) {
    this.root = this.#buildTree(array);
  }

  // Private — sorts and removes duplicates before building
  #buildTree(array) {
    const sorted = [...new Set(array)].sort((a, b) => a - b);
    return this.#buildBalanced(sorted);
  }

  #buildBalanced(array) {
    if (array.length === 0) return null;

    const mid = Math.floor(array.length / 2);
    const node = new Node(array[mid]);

    node.left = this.#buildBalanced(array.slice(0, mid));
    node.right = this.#buildBalanced(array.slice(mid + 1));

    return node;
  }

  // Check if value exists
  includes(value) {
    let current = this.root;
    while (current) {
      if (value === current.data) return true;
      current = value < current.data ? current.left : current.right;
    }
    return false;
  }

  // Insert a value
  insert(value) {
    if (!this.root) {
      this.root = new Node(value);
      return;
    }

    let current = this.root;
    while (true) {
      if (value === current.data) return;
      if (value < current.data) {
        if (!current.left) {
          current.left = new Node(value);
          return;
        }
        current = current.left;
      } else {
        if (!current.right) {
          current.right = new Node(value);
          return;
        }
        current = current.right;
      }
    }
  }

  // Delete a value
  deleteItem(value) {
    this.root = this.#deleteNode(this.root, value);
  }

  #deleteNode(node, value) {
    if (!node) return null;

    if (value < node.data) {
      node.left = this.#deleteNode(node.left, value);
    } else if (value > node.data) {
      node.right = this.#deleteNode(node.right, value);
    } else {
      // Node found — handle 3 cases
      if (!node.left) return node.right;
      if (!node.right) return node.left;

      let successor = node.right;
      while (successor.left) successor = successor.left;
      node.data = successor.data;
      node.right = this.#deleteNode(node.right, successor.data);
    }
    return node;
  }

  // Level order (breadth-first) traversal
  levelOrderForEach(callback) {
    if (typeof callback !== "function")
      throw new Error("A callback is required");
    if (!this.root) return;

    const queue = [this.root];
    while (queue.length) {
      const node = queue.shift();
      callback(node.data);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
  }

  // In-order (left, root, right)
  inOrderForEach(callback) {
    if (typeof callback !== "function")
      throw new Error("A callback is required");
    this.#inOrder(this.root, callback);
  }

  #inOrder(node, callback) {
    if (!node) return;
    this.#inOrder(node.left, callback);
    callback(node.data);
    this.#inOrder(node.right, callback);
  }

  // Pre-order (root, left, right)
  preOrderForEach(callback) {
    if (typeof callback !== "function")
      throw new Error("A callback is required");
    this.#preOrder(this.root, callback);
  }

  #preOrder(node, callback) {
    if (!node) return;
    callback(node.data);
    this.#preOrder(node.left, callback);
    this.#preOrder(node.right, callback);
  }

  // Post-order (left, right, root)
  postOrderForEach(callback) {
    if (typeof callback !== "function")
      throw new Error("A callback is required");
    this.#postOrder(this.root, callback);
  }

  #postOrder(node, callback) {
    if (!node) return;
    this.#postOrder(node.left, callback);
    this.#postOrder(node.right, callback);
    callback(node.data);
  }

  // Height of node containing given value
  height(value) {
    const node = this.#findNode(this.root, value);
    if (!node) return undefined;
    return this.#heightOf(node);
  }

  #heightOf(node) {
    if (!node) return -1;
    return 1 + Math.max(this.#heightOf(node.left), this.#heightOf(node.right));
  }

  #findNode(node, value) {
    if (!node) return null;
    if (value === node.data) return node;
    return value < node.data
      ? this.#findNode(node.left, value)
      : this.#findNode(node.right, value);
  }

  // Depth of node containing given value
  depth(value) {
    let current = this.root;
    let depth = 0;
    while (current) {
      if (value === current.data) return depth;
      current = value < current.data ? current.left : current.right;
      depth++;
    }
    return undefined;
  }

  isBalanced() {
    return this.#checkBalanced(this.root) !== -1;
  }

  #checkBalanced(node) {
    if (!node) return 0;

    const left = this.#checkBalanced(node.left);
    if (left === -1) return -1;

    const right = this.#checkBalanced(node.right);
    if (right === -1) return -1;

    if (Math.abs(left - right) > 1) return -1;

    return 1 + Math.max(left, right);
  }

  rebalance() {
    const values = [];
    this.inOrderForEach((val) => values.push(val));
    this.root = this.#buildTree(values);
  }
}

const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (node === null || node === undefined) return;
  prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
  prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
};

export { Tree, prettyPrint };
