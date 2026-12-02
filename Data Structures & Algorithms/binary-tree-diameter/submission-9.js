/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    diameterOfBinaryTree(root) {
  const count = 0;
  this.dfs(root, count);
  return count;
    }
 
dfs(root, count) {
  if (root === null) {
    return 0;
  }
  const left = this.dfs(root.left, count);
  const right = this.dfs(root.right, count);
  count = Math.max(count, left + right);
  return 1 + Math.max(left, right);
}
}
